import { and, count, desc, eq, inArray, sql } from "drizzle-orm";

import { db } from "@/lib/db";
import {
  countTeamMembers,
  getMembershipInEvent,
  lockTeam,
} from "@/lib/db/queries/teams";
import {
  getProjectForTeam,
  insertProject,
  revertSubmittedProject,
  updateProject,
} from "@/lib/db/queries/projects";
import type { DbExecutor } from "@/lib/db/queries/types";
import {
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
  getEventById,
  isPastClose,
} from "@/lib/events/service";
import { TEAM_MIN_TO_SUBMIT } from "@/lib/teams/constants";
import {
  requiredFieldErrors,
  submitErrors,
  validateProjectInput,
  type ProjectInput,
} from "./validation";

export { getProjectForTeam };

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

export async function getProjectForUser(userId: string): Promise<{
  project: Project | null;
  teamId: string;
  teamName: string;
  event: Event;
  memberCount: number;
} | null> {
  const event = await getCurrentEvent();
  if (!event) return null;

  const membership = await getMembershipInEvent(userId, event.id);
  if (!membership) return null;

  return {
    project: await getProjectForTeam(membership.teamId),
    teamId: membership.teamId,
    teamName: membership.teamName,
    event,
    memberCount: await countTeamMembers(membership.teamId),
  };
}

/** Campos del formulario listos para escribir en `projects`. */
function projectValues(data: ProjectInput) {
  return {
    name: data.name,
    problem: data.problem,
    solution: data.solution,
    repoUrl: data.repoUrl,
    demoUrl: data.demoUrl || null,
    videoUrl: data.videoUrl || null,
    slidesUrl: data.slidesUrl || null,
    updatedAt: new Date(),
  };
}

/**
 * Guarda o actualiza el proyecto sin cambiar su estado. Un equipo tiene un solo
 * proyecto; si todavía no existe, se crea en `draft`. Un `draft` acepta campos
 * vacíos, pero un `submitted` tiene que seguir cumpliendo los requisitos.
 */
export async function saveProject(
  actorId: string,
  eventId: string,
  input: ProjectInput,
): Promise<Project> {
  const membership = await getMembershipInEvent(actorId, eventId);
  if (!membership) {
    throw new ProjectError(
      "not_member",
      "Para editar un proyecto tenés que estar en un equipo.",
    );
  }

  const event = await getEventById(eventId);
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

  const values = projectValues(validation.data);
  return db.transaction(async (tx) => {
    // Bloquea el equipo para que nadie envíe mientras se lee y se escribe el borrador.
    await lockTeam(membership.teamId, tx);
    const existing = await getProjectForTeam(membership.teamId, tx);
    if (existing?.status === "submitted") {
      // El tamaño del equipo no se revisa aquí: lo maneja la regla 12 del plan.
      const errors = requiredFieldErrors(validation.data);
      if (Object.keys(errors).length > 0) {
        throw new ProjectError(
          "invalid_input",
          "Tu proyecto ya está enviado: completá los campos marcados para guardar los cambios.",
          errors,
        );
      }
    }

    if (existing) return updateProject(existing.id, values, tx);
    return insertProject(
      { ...values, teamId: membership.teamId, eventId, status: "draft" },
      tx,
    );
  });
}

/**
 * Guarda los datos del formulario y envía el proyecto en un solo paso. Valida
 * todo antes de escribir: si algo falla, la base queda igual. Si el equipo
 * todavía no tenía proyecto, se crea ya enviado.
 */
export async function submitProject(
  actorId: string,
  eventId: string,
  input: ProjectInput,
): Promise<Project> {
  const membership = await getMembershipInEvent(actorId, eventId);
  if (!membership) {
    throw new ProjectError(
      "not_member",
      "Para enviar un proyecto tenés que estar en un equipo.",
    );
  }

  const event = await getEventById(eventId);
  if (!event) throw new ProjectError("not_found", "No encontramos el evento.");
  if (!eventIsOpen(event)) {
    throw new ProjectError(
      "closed",
      "Las entregas ya cerraron: no se puede enviar.",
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

  return db.transaction(async (tx) => {
    // Contar dentro de la transacción: si alguien sale justo ahora, no se envía con 2.
    await lockTeam(membership.teamId, tx);
    const memberCount = await countTeamMembers(membership.teamId, tx);
    const errors = submitErrors({ ...validation.data, memberCount });
    if (Object.keys(errors).length > 0) {
      throw new ProjectError(
        "invalid_input",
        "Faltan requisitos para enviar.",
        errors,
      );
    }

    const values = {
      ...projectValues(validation.data),
      status: "submitted" as const,
      submittedAt: new Date(),
    };
    const existing = await getProjectForTeam(membership.teamId, tx);
    if (existing) return updateProject(existing.id, values, tx);
    return insertProject({ ...values, teamId: membership.teamId, eventId }, tx);
  });
}

/**
 * Regla 12 de docs/PLAN.md: si el equipo queda con menos de TEAM_MIN_TO_SUBMIT
 * integrantes, su proyecto enviado vuelve a `draft`. Llamala dentro de la misma
 * transacción que cambia los integrantes, pasando `tx`: así, si algo falla, no se
 * saca a nadie ni el proyecto cambia. Devuelve true si el proyecto volvió a borrador.
 */
export async function revertProjectToDraftIfTeamTooSmall(
  teamId: string,
  executor: DbExecutor = db,
): Promise<boolean> {
  await lockTeam(teamId, executor);
  const memberCount = await countTeamMembers(teamId, executor);
  if (memberCount >= TEAM_MIN_TO_SUBMIT) return false;
  return revertSubmittedProject(teamId, executor);
}

/** Un `draft` con `submitted_at` ya se había enviado: volvió a borrador por la regla 12. */
export function projectReturnedToDraft(
  project: Pick<Project, "status" | "submittedAt"> | null,
): boolean {
  return project?.status === "draft" && project.submittedAt !== null;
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

  const membership = await getMembershipInEvent(viewer.userId, event.id);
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

  const event = await getEventById(found.project.eventId);
  if (!event) return null;
  if (!(await canViewProject(viewer, found.project, event))) return null;

  return {
    ...found.project,
    teamName: found.teamName,
    memberCount: await countTeamMembers(found.project.teamId),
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
    const membership = await getMembershipInEvent(viewer.userId, event.id);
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
