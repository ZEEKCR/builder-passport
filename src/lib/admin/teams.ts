import { and, asc, count, eq, isNull, sql } from "drizzle-orm";

import { db } from "@/lib/db";
import { events, profiles, teamMembers, teams, users } from "@/lib/db/schema";
import { eventIsOpen } from "@/lib/events/service";
import {
  syncProjectStatusAfterMembershipChange,
  TEAM_MAX_MEMBERS,
  TeamError,
} from "@/lib/teams/service";

/**
 * Panel de admin (#31): equipos con integrantes y asignación. Reusa las reglas
 * de equipos de #12 (cupo, un equipo por evento, solo participantes, nada
 * después del cierre, cambio de lead y archivo). Cada action revisa el rol.
 */

export type ProjectStatus = "draft" | "submitted" | "none";

export type AdminTeamMember = {
  userId: string;
  name: string;
  email: string;
  role: "lead" | "member";
};

export type AdminTeam = {
  id: string;
  name: string;
  members: AdminTeamMember[];
  /** `null` mientras no exista la tabla `projects` (#22). */
  projectStatus: ProjectStatus | null;
};

async function projectStatusByTeam(
  eventId: string,
): Promise<Map<string, ProjectStatus> | null> {
  const check = await db.execute(
    sql`select to_regclass('public.projects') as regclass`,
  );
  const exists = (check as unknown as { rows?: { regclass: string | null }[] })
    .rows?.[0]?.regclass;
  if (!exists) return null;

  const result = await db.execute(
    sql`select team_id, status from projects where event_id = ${eventId}`,
  );
  const rows =
    (result as unknown as { rows?: { team_id: string; status: string }[] })
      .rows ?? [];
  return new Map(
    rows.map((row) => [
      row.team_id,
      row.status === "submitted" ? "submitted" : "draft",
    ]),
  );
}

/** Equipos activos del evento, con integrantes (lead primero). */
export async function listTeamsWithMembers(
  eventId: string,
): Promise<AdminTeam[]> {
  const rows = await db
    .select({
      teamId: teams.id,
      teamName: teams.name,
      userId: users.id,
      name: users.name,
      email: users.email,
      role: teamMembers.role,
    })
    .from(teams)
    .innerJoin(teamMembers, eq(teamMembers.teamId, teams.id))
    .innerJoin(users, eq(users.id, teamMembers.userId))
    .where(and(eq(teams.eventId, eventId), isNull(teams.archivedAt)))
    .orderBy(
      asc(sql`lower(${teams.name})`),
      asc(teams.id),
      sql`case when ${teamMembers.role} = 'lead' then 0 else 1 end`,
      asc(teamMembers.joinedAt),
    );

  const statuses = await projectStatusByTeam(eventId);
  const byTeam = new Map<string, AdminTeam>();
  for (const row of rows) {
    let team = byTeam.get(row.teamId);
    if (!team) {
      team = {
        id: row.teamId,
        name: row.teamName,
        members: [],
        projectStatus: statuses ? (statuses.get(row.teamId) ?? "none") : null,
      };
      byTeam.set(row.teamId, team);
    }
    team.members.push({
      userId: row.userId,
      name: row.name,
      email: row.email,
      role: row.role,
    });
  }
  return [...byTeam.values()];
}

/**
 * Mete a un participante en otro equipo del mismo evento. Si ya estaba en uno,
 * sale de ese: si era lead, el rol pasa al miembro más antiguo; si no queda
 * nadie, el equipo se archiva. Sirve para mover y para asignar a quien busca.
 */
export async function assignToTeam(
  userId: string,
  targetTeamId: string,
): Promise<{ fromTeamId: string | null }> {
  const [person] = await db
    .select({ role: users.role })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);
  if (!person)
    throw new TeamError("not_found", "No encontramos a esa persona.");
  if (person.role !== "participant") {
    throw new TeamError(
      "forbidden",
      "Solo los participantes pueden estar en equipos.",
    );
  }

  const [target] = await db
    .select({ team: teams, event: events })
    .from(teams)
    .innerJoin(events, eq(events.id, teams.eventId))
    .where(eq(teams.id, targetTeamId))
    .limit(1);
  if (!target) throw new TeamError("not_found", "No encontramos ese equipo.");
  if (target.team.archivedAt) {
    throw new TeamError("archived", "Ese equipo ya no está activo.");
  }
  if (!eventIsOpen(target.event)) {
    throw new TeamError(
      "closed",
      "Las entregas ya cerraron: nadie puede entrar ni salir de un equipo.",
    );
  }

  const fromTeamId = await db.transaction(async (tx) => {
    // Bloquea el equipo destino para no pasarse del cupo con dos cambios a la vez.
    await tx
      .select({ id: teams.id })
      .from(teams)
      .where(eq(teams.id, targetTeamId))
      .for("update");

    const [current] = await tx
      .select({ teamId: teamMembers.teamId, role: teamMembers.role })
      .from(teamMembers)
      .innerJoin(teams, eq(teams.id, teamMembers.teamId))
      .where(
        and(
          eq(teamMembers.userId, userId),
          eq(teams.eventId, target.team.eventId),
        ),
      )
      .limit(1);

    if (current?.teamId === targetTeamId) {
      throw new TeamError(
        "already_in_team",
        "Esa persona ya está en ese equipo.",
      );
    }

    const [members] = await tx
      .select({ value: count() })
      .from(teamMembers)
      .where(eq(teamMembers.teamId, targetTeamId));
    if (Number(members.value) >= TEAM_MAX_MEMBERS) {
      throw new TeamError(
        "team_full",
        `El equipo ya tiene ${TEAM_MAX_MEMBERS} miembros.`,
      );
    }

    if (current) {
      await tx
        .delete(teamMembers)
        .where(
          and(
            eq(teamMembers.teamId, current.teamId),
            eq(teamMembers.userId, userId),
          ),
        );

      const remaining = await tx
        .select({ userId: teamMembers.userId })
        .from(teamMembers)
        .where(eq(teamMembers.teamId, current.teamId))
        .orderBy(asc(teamMembers.joinedAt), asc(teamMembers.userId));

      if (remaining.length === 0) {
        await tx
          .update(teams)
          .set({ archivedAt: new Date() })
          .where(eq(teams.id, current.teamId));
      } else if (current.role === "lead") {
        await tx
          .update(teamMembers)
          .set({ role: "lead" })
          .where(
            and(
              eq(teamMembers.teamId, current.teamId),
              eq(teamMembers.userId, remaining[0].userId),
            ),
          );
      }
    }

    await tx
      .insert(teamMembers)
      .values({ teamId: targetTeamId, userId, role: "member" });

    return current?.teamId ?? null;
  });

  if (fromTeamId) await syncProjectStatusAfterMembershipChange(fromTeamId);
  await syncProjectStatusAfterMembershipChange(targetTeamId);
  return { fromTeamId };
}

/** Quienes buscan equipo y todavía no tienen uno en el evento. */
export async function listWithoutTeamLookingForTeam(eventId: string) {
  return db
    .select({
      userId: users.id,
      name: users.name,
      email: users.email,
      skills: profiles.skills,
    })
    .from(profiles)
    .innerJoin(users, eq(users.id, profiles.userId))
    .where(
      and(
        eq(profiles.lookingForTeam, true),
        eq(users.role, "participant"),
        sql`not exists (
          select 1 from ${teamMembers}
          inner join ${teams} on ${teams.id} = ${teamMembers.teamId}
          where ${teamMembers.userId} = ${users.id}
            and ${teams.eventId} = ${eventId}
        )`,
      ),
    )
    .orderBy(asc(sql`lower(${users.name})`));
}
