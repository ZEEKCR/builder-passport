import { and, count, eq, inArray, isNull } from "drizzle-orm";

import { db } from "@/lib/db";
import { teamMembers, teams } from "@/lib/db/schema";
import type { DbExecutor } from "./types";

/** Membresía activa de la persona en el evento (los equipos archivados no cuentan). */
export async function getMembershipInEvent(
  userId: string,
  eventId: string,
  executor: DbExecutor = db,
) {
  const rows = await executor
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

export async function countTeamMembers(
  teamId: string,
  executor: DbExecutor = db,
): Promise<number> {
  const [row] = await executor
    .select({ value: count() })
    .from(teamMembers)
    .where(eq(teamMembers.teamId, teamId));
  return Number(row.value);
}

/** Integrantes por equipo. Los equipos sin integrantes no aparecen en el mapa. */
export async function countMembersByTeam(
  teamIds: string[],
  executor: DbExecutor = db,
): Promise<Map<string, number>> {
  if (teamIds.length === 0) return new Map();

  const rows = await executor
    .select({ teamId: teamMembers.teamId, value: count() })
    .from(teamMembers)
    .where(inArray(teamMembers.teamId, teamIds))
    .groupBy(teamMembers.teamId);
  return new Map(rows.map((row) => [row.teamId, Number(row.value)]));
}

/**
 * Bloquea la fila del equipo hasta que termine la transacción; solo tiene efecto
 * dentro de una. Por eso el ejecutor es obligatorio.
 */
export async function lockTeam(
  teamId: string,
  executor: DbExecutor,
): Promise<void> {
  await executor
    .select({ id: teams.id })
    .from(teams)
    .where(eq(teams.id, teamId))
    .for("update");
}
