import { and, asc, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import {
  criteria,
  judgeAssignments,
  scores,
  type Criterion,
  type Score,
} from "@/lib/db/schema";
import type { DbExecutor } from "./types";

/** Criterios del evento en el orden en que se muestran. */
export async function listCriteria(
  eventId: string,
  executor: DbExecutor = db,
): Promise<Criterion[]> {
  return executor
    .select()
    .from(criteria)
    .where(eq(criteria.eventId, eventId))
    .orderBy(asc(criteria.order));
}

/** Notas de un juez en un proyecto. Nunca devuelve notas de otros jueces. */
export async function listJudgeScores(
  projectId: string,
  judgeId: string,
  executor: DbExecutor = db,
): Promise<Score[]> {
  return executor
    .select()
    .from(scores)
    .where(and(eq(scores.projectId, projectId), eq(scores.judgeId, judgeId)));
}

/** ¿La persona está asignada como juez a este evento? */
export async function isJudgeAssignedToEvent(
  userId: string,
  eventId: string,
  executor: DbExecutor = db,
): Promise<boolean> {
  const [row] = await executor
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
