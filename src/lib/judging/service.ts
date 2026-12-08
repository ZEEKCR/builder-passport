import { and, asc, count, countDistinct, eq, sql } from "drizzle-orm";

import { db } from "@/lib/db";
import {
  criteria,
  events,
  judgeAssignments,
  projects,
  scores,
  teams,
  users,
  type Criterion,
  type Project,
  type Score,
} from "@/lib/db/schema";
import { getCurrentEvent } from "@/lib/events/service";

export class JudgingError extends Error {
  constructor(
    public code:
      | "not_assigned"
      | "not_found"
      | "closed"
      | "invalid_score"
      | "not_submitted",
    message: string,
  ) {
    super(message);
    this.name = "JudgingError";
  }
}

export type JudgeProject = {
  project: Project;
  teamName: string;
  criteriaCount: number;
  scoredCount: number;
};

async function assignmentExists(judgeId: string, eventId: string) {
  const [row] = await db
    .select({ userId: judgeAssignments.userId })
    .from(judgeAssignments)
    .where(
      and(
        eq(judgeAssignments.userId, judgeId),
        eq(judgeAssignments.eventId, eventId),
      ),
    )
    .limit(1);
  return Boolean(row);
}

export async function getJudgeProjects(judgeId: string) {
  const event = await getCurrentEvent();
  if (!event || !(await assignmentExists(judgeId, event.id))) return [];

  const rows = await db
    .select({ project: projects, teamName: teams.name })
    .from(projects)
    .innerJoin(teams, eq(teams.id, projects.teamId))
    .where(
      and(eq(projects.eventId, event.id), eq(projects.status, "submitted")),
    )
    .orderBy(asc(teams.name));

  const [criteriaRow] = await db
    .select({ value: count() })
    .from(criteria)
    .where(eq(criteria.eventId, event.id));
  const criteriaCount = Number(criteriaRow.value);

  const scored = await db
    .select({ projectId: scores.projectId, value: count() })
    .from(scores)
    .where(eq(scores.judgeId, judgeId))
    .groupBy(scores.projectId);
  const scoredByProject = new Map(
    scored.map((row) => [row.projectId, Number(row.value)]),
  );

  return rows.map((row) => ({
    ...row,
    criteriaCount,
    scoredCount: scoredByProject.get(row.project.id) ?? 0,
  })) satisfies JudgeProject[];
}

export async function getCriteria(eventId: string): Promise<Criterion[]> {
  return db
    .select()
    .from(criteria)
    .where(eq(criteria.eventId, eventId))
    .orderBy(asc(criteria.order));
}

export type ScoringProject = {
  project: Project;
  teamName: string;
  event: typeof events.$inferSelect;
  criteria: Criterion[];
  scores: Score[];
};

export async function getScoringProject(
  judgeId: string,
  projectId: string,
): Promise<ScoringProject | null> {
  const rows = await db
    .select({ project: projects, teamName: teams.name })
    .from(projects)
    .innerJoin(teams, eq(teams.id, projects.teamId))
    .where(eq(projects.id, projectId))
    .limit(1);
  const found = rows[0];
  if (!found || found.project.status !== "submitted") return null;

  const eventRows = await db
    .select()
    .from(events)
    .where(eq(events.id, found.project.eventId))
    .limit(1);
  const event = eventRows[0];
  if (!event || !(await assignmentExists(judgeId, event.id))) return null;

  return {
    project: found.project,
    teamName: found.teamName,
    event,
    criteria: await getCriteria(event.id),
    scores: await db
      .select()
      .from(scores)
      .where(and(eq(scores.projectId, projectId), eq(scores.judgeId, judgeId))),
  };
}

export function scoringIsOpen(event: {
  scoringClosedAt: Date | null;
}): boolean {
  return !event.scoringClosedAt || event.scoringClosedAt.getTime() > Date.now();
}

export async function saveScores(
  judgeId: string,
  projectId: string,
  input: Array<{ criterionId: string; value: number; comment: string }>,
): Promise<void> {
  const data = await getScoringProject(judgeId, projectId);
  if (!data) {
    throw new JudgingError(
      "not_assigned",
      "No estás asignado a este proyecto o el proyecto no está enviado.",
    );
  }
  if (!scoringIsOpen(data.event)) {
    throw new JudgingError("closed", "La calificación ya cerró.");
  }

  const allowed = new Set(data.criteria.map((criterion) => criterion.id));
  for (const item of input) {
    if (!allowed.has(item.criterionId)) {
      throw new JudgingError("not_found", "Ese criterio no es del evento.");
    }
    if (!Number.isInteger(item.value) || item.value < 1 || item.value > 5) {
      throw new JudgingError(
        "invalid_score",
        "Las notas tienen que ser números enteros del 1 al 5.",
      );
    }
  }

  await db.transaction(async (tx) => {
    for (const item of input) {
      await tx
        .insert(scores)
        .values({
          projectId,
          judgeId,
          criterionId: item.criterionId,
          value: item.value,
          comment: item.comment.trim() || null,
          updatedAt: new Date(),
        })
        .onConflictDoUpdate({
          target: [scores.projectId, scores.judgeId, scores.criterionId],
          set: {
            value: item.value,
            comment: item.comment.trim() || null,
            updatedAt: new Date(),
          },
        });
    }
  });
}

export type ProjectAverage = {
  projectId: string;
  name: string;
  teamName: string;
  average: number | null;
  judges: number;
};

export async function getProjectAverages(
  eventId: string,
): Promise<ProjectAverage[]> {
  const rows = await db
    .select({
      projectId: projects.id,
      name: projects.name,
      teamName: teams.name,
      average: sql<number | null>`avg(${scores.value})`,
      judges: countDistinct(scores.judgeId),
    })
    .from(projects)
    .innerJoin(teams, eq(teams.id, projects.teamId))
    .leftJoin(scores, eq(scores.projectId, projects.id))
    .where(and(eq(projects.eventId, eventId), eq(projects.status, "submitted")))
    .groupBy(projects.id, projects.name, teams.name)
    .orderBy(asc(teams.name));

  return rows.map((row) => ({
    ...row,
    average: row.average === null ? null : Number(row.average),
    judges: Number(row.judges),
  }));
}

export type CriterionAverage = {
  projectId: string;
  projectName: string;
  teamName: string;
  criterionId: string;
  criterionName: string;
  average: number | null;
  judges: number;
};

/** Promedio de cada criterio por proyecto, para el panel de admin (#34). */
export async function getProjectCriteriaAverages(
  eventId: string,
): Promise<CriterionAverage[]> {
  const rows = await db
    .select({
      projectId: projects.id,
      projectName: projects.name,
      teamName: teams.name,
      criterionId: criteria.id,
      criterionName: criteria.name,
      average: sql<number | null>`avg(${scores.value})`,
      judges: countDistinct(scores.judgeId),
    })
    .from(projects)
    .innerJoin(teams, eq(teams.id, projects.teamId))
    .innerJoin(criteria, eq(criteria.eventId, projects.eventId))
    .leftJoin(
      scores,
      and(
        eq(scores.projectId, projects.id),
        eq(scores.criterionId, criteria.id),
      ),
    )
    .where(and(eq(projects.eventId, eventId), eq(projects.status, "submitted")))
    .groupBy(
      projects.id,
      projects.name,
      teams.name,
      criteria.id,
      criteria.name,
      criteria.order,
    )
    .orderBy(asc(teams.name), asc(criteria.order));

  return rows.map((row) => ({
    ...row,
    average: row.average === null ? null : Number(row.average),
    judges: Number(row.judges),
  }));
}

async function requireAdminUser(adminId: string) {
  const [row] = await db
    .select({ role: users.role })
    .from(users)
    .where(eq(users.id, adminId))
    .limit(1);
  if (row?.role !== "admin") {
    throw new JudgingError("not_assigned", "Solo un admin puede hacer eso.");
  }
}

export async function assignJudge(
  adminId: string,
  eventId: string,
  userId: string,
): Promise<void> {
  await requireAdminUser(adminId);
  const [person] = await db
    .select({ role: users.role })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);
  if (person?.role !== "judge") {
    throw new JudgingError("not_assigned", "Esa persona no es juez.");
  }
  await db
    .insert(judgeAssignments)
    .values({ eventId, userId })
    .onConflictDoNothing();
}

export async function closeScoring(eventId: string, adminId: string) {
  await requireAdminUser(adminId);
  await db
    .update(events)
    .set({ scoringClosedAt: new Date() })
    .where(eq(events.id, eventId));
}

export async function listJudgesForEvent(eventId: string) {
  return db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      assigned: sql<boolean>`${judgeAssignments.userId} is not null`,
    })
    .from(users)
    .leftJoin(
      judgeAssignments,
      and(
        eq(judgeAssignments.userId, users.id),
        eq(judgeAssignments.eventId, eventId),
      ),
    )
    .where(eq(users.role, "judge"))
    .orderBy(asc(users.name));
}
