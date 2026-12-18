import { and, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { projects, type Project } from "@/lib/db/schema";
import type { DbExecutor } from "./types";

export type ProjectValues = typeof projects.$inferInsert;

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
