import { and, count, desc, eq, inArray, isNull, sql } from "drizzle-orm";

import { db } from "@/lib/db";
import {
  events,
  judgeAssignments,
  projects,
  teamMembers,
  teams,
  users,
  type Event,
  type Project,
} from "@/lib/db/schema";
import {
  eventIsOpen,
  getCurrentEvent,
  isPastClose,
} from "@/lib/events/service";
import { submitErrors, validateProjectInput } from "./validation";

export type ProjectErrorCode =
  | "not_member"
  | "not_found"
  | "closed"
  | "already_submitted"
  | "not_submitted"
  | "invalid_input"
  | "team_size"
  | "forbidden";

export class ProjectError extends Error {
  constructor(
    public code: ProjectErrorCode,
    message: string,
    public fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.name = "ProjectError";
  }
}

export type ProjectWithTeam = Project & {
  teamName: string;
  memberCount: number;
};

async function membershipInEvent(userId: string, eventId: string) {
  const rows = await db
    .select({
      teamId: teams.id,
      teamName: teams.name,
      eventId: teams.eventId,
      role: teamMembers.role,
    })
    .from(teamMembers)
    .innerJoin(teams, eq(teams.id, teamMembers.teamId))
    .where(
      and(
        eq(teamMembers.userId, userId),
        eq(teams.eventId, eventId),
        isNull(teams.archivedAt),
      ),
    )
    .limit(1);
  return rows[0] ?? null;
}

export async function getTeamMemberCount(teamId: string): Promise<number> {
  const [row] = await db
    .select({ value: count() })
    .from(teamMembers)
    .where(eq(teamMembers.teamId, teamId));
  return Number(row.value);
}

export async function getProjectForTeam(
  teamId: string,
): Promise<Project | null> {
  const rows = await db
    .select()
    .from(projects)
    .where(eq(projects.teamId, teamId))
    .limit(1);
  return rows[0] ?? null;
}

export async function getProjectForUser(userId: string): Promise<{
  project: Project | null;
  teamId: string;
  teamName: string;
  event: Event;
} | null> {
  const event = await getCurrentEvent();
  if (!event) return null;

  const membership = await membershipInEvent(userId, event.id);
  if (!membership) return null;

  return {
    project: await getProjectForTeam(membership.teamId),
    teamId: membership.teamId,
    teamName: membership.teamName,
    event,
  };
}

/**
 * Guarda o actualiza el borrador. Un equipo tiene un solo proyecto; si todavía
 * no existe, se crea en `draft`.
 */
export async function saveProject(
  actorId: string,
  eventId: string,
  input: Parameters<typeof validateProjectInput>[0],
): Promise<Project> {
  const membership = await membershipInEvent(actorId, eventId);
  if (!membership) {
    throw new ProjectError(
      "not_member",
      "Para editar un proyecto tenés que estar en un equipo.",
    );
  }

  const event = (
    await db.select().from(events).where(eq(events.id, eventId)).limit(1)
  )[0];
  if (!event) throw new ProjectError("not_found", "No encontramos el evento.");
  if (!eventIsOpen(event)) {
    throw new ProjectError(
      "closed",
      "Las entregas ya cerraron: el proyecto no se puede editar.",
    );
  }

  const validation = validateProjectInput(input);
  if (!validation.ok) {
    throw new ProjectError(
      "invalid_input",
      "Revisá los campos marcados.",
      validation.fieldErrors,
    );
  }

  const existing = await getProjectForTeam(membership.teamId);
  if (existing?.status === "submitted" && !eventIsOpen(event)) {
    throw new ProjectError("closed", "Las entregas ya cerraron.");
  }

  const values = {
    name: validation.data.name,
    problem: validation.data.problem,
    solution: validation.data.solution,
    repoUrl: validation.data.repoUrl,
    demoUrl: validation.data.demoUrl || null,
    videoUrl: validation.data.videoUrl || null,
    slidesUrl: validation.data.slidesUrl || null,
    updatedAt: new Date(),
  };

  if (existing) {
    const [updated] = await db
      .update(projects)
      .set(values)
      .where(eq(projects.id, existing.id))
      .returning();
    return updated;
  }

  const [created] = await db
    .insert(projects)
    .values({
      ...values,
      teamId: membership.teamId,
      eventId,
      status: "draft",
    })
    .returning();
  return created;
}

export async function submitProject(
  actorId: string,
  eventId: string,
): Promise<Project> {
  const membership = await membershipInEvent(actorId, eventId);
  if (!membership) {
    throw new ProjectError(
      "not_member",
      "Para enviar un proyecto tenés que estar en un equipo.",
    );
  }

  const event = (
    await db.select().from(events).where(eq(events.id, eventId)).limit(1)
  )[0];
  if (!event) throw new ProjectError("not_found", "No encontramos el evento.");
  if (!eventIsOpen(event)) {
    throw new ProjectError(
      "closed",
      "Las entregas ya cerraron: no se puede enviar.",
    );
  }

  const project = await getProjectForTeam(membership.teamId);
  if (!project) {
    throw new ProjectError(
      "not_found",
      "Todavía no guardaste un borrador del proyecto.",
    );
  }

  const memberCount = await getTeamMemberCount(membership.teamId);
  const errors = submitErrors({
    name: project.name,
    problem: project.problem,
    solution: project.solution,
    repoUrl: project.repoUrl,
    memberCount,
  });
  if (Object.keys(errors).length > 0) {
    throw new ProjectError(
      "invalid_input",
      "Faltan requisitos para enviar.",
      errors,
    );
  }

  const [updated] = await db
    .update(projects)
    .set({
      status: "submitted",
      submittedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(eq(projects.id, project.id))
    .returning();
  return updated;
}

async function isJudgeAssigned(userId: string, eventId: string) {
  const [row] = await db
    .select({ userId: judgeAssignments.userId })
    .from(judgeAssignments)
    .where(
      and(
        eq(judgeAssignments.userId, userId),
        eq(judgeAssignments.eventId, eventId),
      ),
    )
    .limit(1);
  return Boolean(row);
}

export type Viewer = {
  userId: string;
  role: "participant" | "judge" | "admin";
};

/** Reglas de visibilidad de la galería y el detalle (docs/PLAN.md). */
export async function canViewProject(
  viewer: Viewer,
  project: Project,
  event: Event,
): Promise<boolean> {
  if (viewer.role === "admin") return true;

  if (viewer.role === "judge") {
    return (
      project.status === "submitted" &&
      (await isJudgeAssigned(viewer.userId, event.id))
    );
  }

  if (isPastClose(event)) {
    return project.status === "submitted";
  }

  const membership = await membershipInEvent(viewer.userId, event.id);
  return membership?.teamId === project.teamId;
}

export async function getVisibleProject(
  viewer: Viewer,
  projectId: string,
): Promise<ProjectWithTeam | null> {
  const rows = await db
    .select({
      project: projects,
      teamName: teams.name,
    })
    .from(projects)
    .innerJoin(teams, eq(teams.id, projects.teamId))
    .where(eq(projects.id, projectId))
    .limit(1);
  const found = rows[0];
  if (!found) return null;

  const eventRows = await db
    .select()
    .from(events)
    .where(eq(events.id, found.project.eventId))
    .limit(1);
  const event = eventRows[0];
  if (!event) return null;
  if (!(await canViewProject(viewer, found.project, event))) return null;

  return {
    ...found.project,
    teamName: found.teamName,
    memberCount: await getTeamMemberCount(found.project.teamId),
  };
}

export async function listVisibleProjects(
  viewer: Viewer,
): Promise<ProjectWithTeam[]> {
  const event = await getCurrentEvent();
  if (!event) return [];

  const base = db
    .select({ project: projects, teamName: teams.name })
    .from(projects)
    .innerJoin(teams, eq(teams.id, projects.teamId));

  let rows: { project: Project; teamName: string }[] = [];

  if (viewer.role === "admin") {
    rows = await base
      .where(eq(projects.eventId, event.id))
      .orderBy(desc(projects.submittedAt), desc(projects.updatedAt));
  } else if (viewer.role === "judge") {
    if (await isJudgeAssigned(viewer.userId, event.id)) {
      rows = await base
        .where(
          and(eq(projects.eventId, event.id), eq(projects.status, "submitted")),
        )
        .orderBy(desc(projects.submittedAt), desc(projects.updatedAt));
    }
  } else if (isPastClose(event)) {
    rows = await base
      .where(
        and(eq(projects.eventId, event.id), eq(projects.status, "submitted")),
      )
      .orderBy(desc(projects.submittedAt), desc(projects.updatedAt));
  } else {
    const membership = await membershipInEvent(viewer.userId, event.id);
    if (membership) {
      rows = await base.where(eq(projects.teamId, membership.teamId)).limit(1);
    }
  }

  const memberCounts = rows.length
    ? await db
        .select({ teamId: teamMembers.teamId, value: count() })
        .from(teamMembers)
        .where(
          inArray(
            teamMembers.teamId,
            rows.map((row) => row.project.teamId),
          ),
        )
        .groupBy(teamMembers.teamId)
    : [];
  const counts = new Map(
    memberCounts.map((row) => [row.teamId, Number(row.value)]),
  );

  return rows.map((row) => ({
    ...row.project,
    teamName: row.teamName,
    memberCount: counts.get(row.project.teamId) ?? 0,
  }));
}

export async function listAdminProjects(eventId: string) {
  return db
    .select({
      project: projects,
      teamName: teams.name,
      memberCount: sql<number>`(
        select count(*)::int from ${teamMembers}
        where ${teamMembers.teamId} = ${projects.teamId}
      )`,
    })
    .from(projects)
    .innerJoin(teams, eq(teams.id, projects.teamId))
    .where(eq(projects.eventId, eventId))
    .orderBy(desc(projects.submittedAt), desc(projects.updatedAt));
}

export async function listParticipantEmailsForProject(teamId: string) {
  return db
    .select({
      userId: teamMembers.userId,
      email: users.email,
      name: users.name,
    })
    .from(teamMembers)
    .innerJoin(users, eq(users.id, teamMembers.userId))
    .where(eq(teamMembers.teamId, teamId));
}
