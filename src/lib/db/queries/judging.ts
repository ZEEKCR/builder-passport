import { and, eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { judgeAssignments } from "@/lib/db/schema";
import type { DbExecutor } from "./types";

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
