import { and, count, desc, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { projects, teamMembers, teams, type Project } from "@/lib/db/schema";
import type { DbExecutor } from "./types";

export type ProjectValues = typeof projects.$inferInsert;

export type ProjectWithTeamName = { project: Project; teamName: string };

/** Proyectos del evento con el nombre del equipo, los últimos enviados primero. */
export async function listProjectsWithTeam(
  filter: { eventId: string; status?: Project["status"]; teamId?: string },
  executor: DbExecutor = db,
): Promise<ProjectWithTeamName[]> {
  return executor
    .select({ project: projects, teamName: teams.name })
    .from(projects)
    .innerJoin(teams, eq(teams.id, projects.teamId))
    .where(
      and(
        eq(projects.eventId, filter.eventId),
        filter.status !== undefined
          ? eq(projects.status, filter.status)
          : undefined,
        filter.teamId !== undefined
          ? eq(projects.teamId, filter.teamId)
          : undefined,
      ),
    )
    .orderBy(desc(projects.submittedAt), desc(projects.updatedAt));
}

export async function getProjectWithTeam(
  projectId: string,
  executor: DbExecutor = db,
): Promise<ProjectWithTeamName | null> {
  const rows = await executor
    .select({ project: projects, teamName: teams.name })
    .from(projects)
    .innerJoin(teams, eq(teams.id, projects.teamId))
    .where(eq(projects.id, projectId))
    .limit(1);
  return rows[0] ?? null;
}

export async function getProjectForTeam(
  teamId: string,
  executor: DbExecutor = db,
): Promise<Project | null> {
  const rows = await executor
    .select()
    .from(projects)
    .where(eq(projects.teamId, teamId))
    .limit(1);
  return rows[0] ?? null;
}

export async function insertProject(
  values: ProjectValues,
  executor: DbExecutor = db,
): Promise<Project> {
  const [created] = await executor.insert(projects).values(values).returning();
  return created;
}

export async function updateProject(
  projectId: string,
  values: Partial<ProjectValues>,
  executor: DbExecutor = db,
): Promise<Project> {
  const [updated] = await executor
    .update(projects)
    .set(values)
    .where(eq(projects.id, projectId))
    .returning();
  return updated;
}

/**
 * Devuelve a `draft` el proyecto enviado del equipo. No toca `submitted_at`: así
 * /proyecto sabe que ya se había enviado.
 */
export async function revertSubmittedProject(
  teamId: string,
  executor: DbExecutor = db,
): Promise<boolean> {
  const rows = await executor
    .update(projects)
    .set({ status: "draft", updatedAt: new Date() })
    .where(and(eq(projects.teamId, teamId), eq(projects.status, "submitted")))
    .returning({ id: projects.id });
  return rows.length > 0;
}

export type AdminProjectRow = {
  project: Project;
  teamName: string;
  memberCount: number;
};

/** Proyectos de administración con el nombre del equipo y cuántos integrantes tiene. */
export async function listAdminProjectsQuery(
  eventId: string,
  executor: DbExecutor = db,
): Promise<AdminProjectRow[]> {
  const rows = await executor
    .select({
      project: projects,
      teamName: teams.name,
      memberCount: count(teamMembers.userId),
    })
    .from(projects)
    .innerJoin(teams, eq(teams.id, projects.teamId))
    .leftJoin(teamMembers, eq(teamMembers.teamId, projects.teamId))
    .where(eq(projects.eventId, eventId))
    .groupBy(projects.id, teams.name)
    .orderBy(desc(projects.submittedAt), desc(projects.updatedAt));

  return rows.map((row) => ({
    ...row,
    memberCount: Number(row.memberCount),
  }));
}
