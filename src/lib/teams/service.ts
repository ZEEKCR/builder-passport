import {
  and,
  asc,
  count,
  eq,
  inArray,
  isNull,
  notInArray,
  sql,
} from "drizzle-orm";

import { db } from "@/lib/db";
import { isUniqueViolation } from "@/lib/db/errors";
import {
  events,
  profiles,
  teamMembers,
  teams,
  users,
  type Event,
  type Team,
} from "@/lib/db/schema";
import { eventIsOpen, getCurrentEvent } from "@/lib/events/service";
import { normalizeUsername } from "@/lib/profiles/validation";

export const TEAM_MAX_MEMBERS = 6;
export const TEAM_MIN_TO_SUBMIT = 3;
export const INVITE_CODE_LENGTH = 8;

const INVITE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export type TeamErrorCode =
  | "not_found"
  | "forbidden"
  | "closed"
  | "already_in_team"
  | "not_member"
  | "team_full"
  | "archived"
  | "invalid_code"
  | "invalid_input";

export class TeamError extends Error {
  constructor(
    public code: TeamErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "TeamError";
  }
}

export type TeamMemberView = {
  userId: string;
  name: string;
  username: string | null;
  photoUrl: string | null;
  role: "lead" | "member";
  joinedAt: Date;
};

export type TeamOverview = {
  team: Team;
  event: Event;
  members: TeamMemberView[];
  isLead: boolean;
  isOpen: boolean;
};

export function generateInviteCode(): string {
  const bytes = new Uint8Array(INVITE_CODE_LENGTH);
  crypto.getRandomValues(bytes);
  return Array.from(
    bytes,
    (byte) => INVITE_ALPHABET[byte % INVITE_ALPHABET.length],
  ).join("");
}

export function normalizeInviteCode(code: string): string {
  return code.trim().toUpperCase();
}

async function inviteCodeIsAvailable(code: string): Promise<boolean> {
  const rows = await db
    .select({ id: teams.id })
    .from(teams)
    .where(eq(teams.inviteCode, code))
    .limit(1);
  return !rows[0];
}

async function generateUniqueInviteCode(): Promise<string> {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const code = generateInviteCode();
    if (await inviteCodeIsAvailable(code)) return code;
  }
  throw new TeamError(
    "invalid_input",
    "No pudimos generar un código de invitación. Intentá de nuevo.",
  );
}

async function getUserRole(userId: string) {
  const rows = await db
    .select({ role: users.role })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);
  return rows[0]?.role ?? null;
}

async function getMembershipInEvent(userId: string, eventId: string) {
  const rows = await db
    .select({ teamId: teamMembers.teamId, role: teamMembers.role })
    .from(teamMembers)
    .innerJoin(teams, eq(teams.id, teamMembers.teamId))
    .where(and(eq(teamMembers.userId, userId), eq(teams.eventId, eventId)))
    .limit(1);
  return rows[0] ?? null;
}

async function getEvent(eventId: string): Promise<Event | null> {
  const rows = await db
    .select()
    .from(events)
    .where(eq(events.id, eventId))
    .limit(1);
  return rows[0] ?? null;
}

/** Regla 13: jueces y admins no pueden pertenecer a equipos. */
async function assertCanJoinTeams(userId: string, event: Event) {
  const role = await getUserRole(userId);
  if (!role) throw new TeamError("not_found", "No encontramos tu cuenta.");
  if (role !== "participant") {
    throw new TeamError(
      "forbidden",
      "Solo los participantes pueden estar en equipos.",
    );
  }
  if (!eventIsOpen(event)) {
    throw new TeamError(
      "closed",
      "Las entregas ya cerraron: nadie puede entrar ni salir de un equipo.",
    );
  }
}

async function getMembershipWithTeam(userId: string) {
  const rows = await db
    .select({
      team: teams,
      role: teamMembers.role,
      joinedAt: teamMembers.joinedAt,
    })
    .from(teamMembers)
    .innerJoin(teams, eq(teams.id, teamMembers.teamId))
    .where(eq(teamMembers.userId, userId))
    .limit(1);
  return rows[0] ?? null;
}

export async function createTeam(
  actorId: string,
  input: { name: string; description: string },
): Promise<Team> {
  const name = input.name.trim();
  if (name.length < 3 || name.length > 60) {
    throw new TeamError(
      "invalid_input",
      "El nombre del equipo debe tener entre 3 y 60 caracteres.",
    );
  }

  const event = await getCurrentEvent();
  if (!event) throw new TeamError("not_found", "No hay un evento activo.");
  await assertCanJoinTeams(actorId, event);

  if (await getMembershipInEvent(actorId, event.id)) {
    throw new TeamError(
      "already_in_team",
      "Ya estás en un equipo de este evento.",
    );
  }

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const inviteCode = await generateUniqueInviteCode();
    try {
      return await db.transaction(async (tx) => {
        const [team] = await tx
          .insert(teams)
          .values({
            eventId: event.id,
            name,
            description: input.description.trim() || null,
            inviteCode,
            createdBy: actorId,
          })
          .returning();

        await tx.insert(teamMembers).values({
          teamId: team.id,
          userId: actorId,
          role: "lead",
        });

        return team;
      });
    } catch (error) {
      if (isUniqueViolation(error, "teams_invite_code_unique")) continue;
      if (isUniqueViolation(error)) {
        throw new TeamError(
          "already_in_team",
          "Ya estás en un equipo de este evento.",
        );
      }
      throw error;
    }
  }

  throw new TeamError(
    "invalid_input",
    "No pudimos crear el equipo. Intentá de nuevo.",
  );
}

export async function joinTeam(actorId: string, code: string): Promise<Team> {
  const inviteCode = normalizeInviteCode(code);
  if (inviteCode.length !== INVITE_CODE_LENGTH) {
    throw new TeamError(
      "invalid_code",
      "El código de invitación no es válido.",
    );
  }

  const rows = await db
    .select()
    .from(teams)
    .where(eq(teams.inviteCode, inviteCode))
    .limit(1);
  const team = rows[0];
  if (!team) {
    throw new TeamError(
      "invalid_code",
      "El código de invitación no es válido.",
    );
  }

  const event = await getEvent(team.eventId);
  if (!event) throw new TeamError("not_found", "No encontramos el evento.");

  await assertCanJoinTeams(actorId, event);

  if (team.archivedAt) {
    throw new TeamError("archived", "Ese equipo ya no está activo.");
  }

  if (await getMembershipInEvent(actorId, event.id)) {
    throw new TeamError(
      "already_in_team",
      "Ya estás en un equipo de este evento.",
    );
  }

  await db.transaction(async (tx) => {
    // Bloquea el equipo para que dos personas no llenen el último cupo a la vez.
    const locked = await tx
      .select({ id: teams.id })
      .from(teams)
      .where(eq(teams.id, team.id))
      .for("update")
      .limit(1);
    if (!locked[0])
      throw new TeamError("not_found", "Ese equipo ya no existe.");

    const [memberCount] = await tx
      .select({ value: count() })
      .from(teamMembers)
      .where(eq(teamMembers.teamId, team.id));

    if (Number(memberCount.value) >= TEAM_MAX_MEMBERS) {
      throw new TeamError(
        "team_full",
        `El equipo ya tiene ${TEAM_MAX_MEMBERS} miembros.`,
      );
    }

    await tx.insert(teamMembers).values({
      teamId: team.id,
      userId: actorId,
      role: "member",
    });
  });

  await syncProjectStatusAfterMembershipChange(team.id);
  return team;
}

/** Cualquier miembro puede salir. */
export async function leaveTeam(actorId: string): Promise<void> {
  const membership = await getMembershipWithTeam(actorId);
  if (!membership) {
    throw new TeamError("not_member", "No estás en un equipo.");
  }

  const event = await getEvent(membership.team.eventId);
  if (!event) throw new TeamError("not_found", "No encontramos el evento.");
  if (!eventIsOpen(event)) {
    throw new TeamError(
      "closed",
      "Las entregas ya cerraron: nadie puede entrar ni salir de un equipo.",
    );
  }

  await db.transaction(async (tx) => {
    await tx
      .delete(teamMembers)
      .where(
        and(
          eq(teamMembers.teamId, membership.team.id),
          eq(teamMembers.userId, actorId),
        ),
      );

    const remaining = await tx
      .select({ userId: teamMembers.userId, role: teamMembers.role })
      .from(teamMembers)
      .where(eq(teamMembers.teamId, membership.team.id))
      .orderBy(asc(teamMembers.joinedAt), asc(teamMembers.userId));

    if (remaining.length === 0) {
      await tx
        .update(teams)
        .set({ archivedAt: new Date() })
        .where(eq(teams.id, membership.team.id));
      return;
    }

    if (membership.role === "lead") {
      const nextLead = remaining[0];
      await tx
        .update(teamMembers)
        .set({ role: "lead" })
        .where(
          and(
            eq(teamMembers.teamId, membership.team.id),
            eq(teamMembers.userId, nextLead.userId),
          ),
        );
    }
  });

  await syncProjectStatusAfterMembershipChange(membership.team.id);
}

/** Solo el lead puede sacar miembros y regenerar el código. */
async function requireLead(actorId: string) {
  const membership = await getMembershipWithTeam(actorId);
  if (!membership) throw new TeamError("not_member", "No estás en un equipo.");
  if (membership.role !== "lead") {
    throw new TeamError("forbidden", "Solo el lead puede hacer eso.");
  }
  return membership;
}

export async function removeMember(
  actorId: string,
  targetUserId: string,
): Promise<void> {
  const membership = await requireLead(actorId);
  if (actorId === targetUserId) {
    throw new TeamError(
      "invalid_input",
      "Para salir del equipo usá el botón Salir.",
    );
  }

  const event = await getEvent(membership.team.eventId);
  if (!event) throw new TeamError("not_found", "No encontramos el evento.");
  if (!eventIsOpen(event)) {
    throw new TeamError(
      "closed",
      "Las entregas ya cerraron: nadie puede entrar ni salir de un equipo.",
    );
  }

  const target = await db
    .select({ userId: teamMembers.userId })
    .from(teamMembers)
    .where(
      and(
        eq(teamMembers.teamId, membership.team.id),
        eq(teamMembers.userId, targetUserId),
      ),
    )
    .limit(1);

  if (!target[0]) {
    throw new TeamError("not_member", "Esa persona no está en tu equipo.");
  }

  await db
    .delete(teamMembers)
    .where(
      and(
        eq(teamMembers.teamId, membership.team.id),
        eq(teamMembers.userId, targetUserId),
      ),
    );

  await syncProjectStatusAfterMembershipChange(membership.team.id);
}

export async function regenerateInviteCode(actorId: string): Promise<string> {
  const membership = await requireLead(actorId);

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const inviteCode = await generateUniqueInviteCode();
    try {
      await db
        .update(teams)
        .set({ inviteCode })
        .where(eq(teams.id, membership.team.id));
      return inviteCode;
    } catch (error) {
      if (isUniqueViolation(error, "teams_invite_code_unique")) continue;
      throw error;
    }
  }

  throw new TeamError(
    "invalid_input",
    "No pudimos regenerar el código. Intentá de nuevo.",
  );
}

export async function getTeamOverview(
  userId: string,
): Promise<TeamOverview | null> {
  const membership = await getMembershipWithTeam(userId);
  if (!membership) return null;

  const event = await getEvent(membership.team.eventId);
  if (!event) return null;

  const memberRows = await db
    .select({
      userId: teamMembers.userId,
      name: users.name,
      username: profiles.username,
      photoUrl: profiles.photoUrl,
      role: teamMembers.role,
      joinedAt: teamMembers.joinedAt,
    })
    .from(teamMembers)
    .innerJoin(users, eq(users.id, teamMembers.userId))
    .leftJoin(profiles, eq(profiles.userId, teamMembers.userId))
    .where(eq(teamMembers.teamId, membership.team.id))
    .orderBy(asc(teamMembers.joinedAt), asc(teamMembers.userId));

  return {
    team: membership.team,
    event,
    members: memberRows,
    isLead: membership.role === "lead",
    isOpen: eventIsOpen(event),
  };
}

export async function getTeamByInviteCode(
  code: string,
): Promise<{ team: Team; event: Event; leadName: string | null } | null> {
  const rows = await db
    .select()
    .from(teams)
    .where(eq(teams.inviteCode, normalizeInviteCode(code)))
    .limit(1);
  const team = rows[0];
  if (!team) return null;

  const event = await getEvent(team.eventId);
  if (!event) return null;

  const leadRows = await db
    .select({ name: users.name })
    .from(teamMembers)
    .innerJoin(users, eq(users.id, teamMembers.userId))
    .where(and(eq(teamMembers.teamId, team.id), eq(teamMembers.role, "lead")))
    .limit(1);

  return { team, event, leadName: leadRows[0]?.name ?? null };
}

export type LookingForTeamPerson = {
  userId: string;
  name: string;
  username: string;
  photoUrl: string | null;
  city: string | null;
  organization: string | null;
  skills: string[];
};

/** Lista para /buscar-equipo: participantes sin equipo en el evento abierto. */
export async function listLookingForTeam(
  eventId: string,
): Promise<LookingForTeamPerson[]> {
  const membershipRows = await db
    .select({ userId: teamMembers.userId })
    .from(teamMembers)
    .innerJoin(teams, eq(teams.id, teamMembers.teamId))
    .where(eq(teams.eventId, eventId));
  const memberIds = membershipRows.map((row) => row.userId);

  const filters = [
    eq(profiles.lookingForTeam, true),
    eq(users.role, "participant"),
  ];
  if (memberIds.length > 0) {
    filters.push(notInArray(profiles.userId, memberIds));
  }

  return db
    .select({
      userId: profiles.userId,
      name: users.name,
      username: profiles.username,
      photoUrl: profiles.photoUrl,
      city: profiles.city,
      organization: profiles.organization,
      skills: profiles.skills,
    })
    .from(profiles)
    .innerJoin(users, eq(users.id, profiles.userId))
    .where(and(...filters))
    .orderBy(asc(profiles.username));
}

/**
 * Regla 12: si un equipo con proyecto enviado baja de 3 miembros, el proyecto
 * vuelve a `draft`. La tabla `projects` es de José Julián (#22); hasta que
 * exista, esta sincronización no hace nada.
 */
export async function syncProjectStatusAfterMembershipChange(
  teamId: string,
): Promise<void> {
  try {
    const [memberCount] = await db
      .select({ value: count() })
      .from(teamMembers)
      .where(eq(teamMembers.teamId, teamId));

    if (Number(memberCount.value) >= TEAM_MIN_TO_SUBMIT) return;

    const tableCheck = await db.execute(
      sql`select to_regclass('public.projects') as regclass`,
    );
    const row = (
      tableCheck as unknown as { rows?: { regclass: string | null }[] }
    ).rows?.[0];
    if (!row?.regclass) return;

    await db.execute(
      sql`update projects
          set status = 'draft', updated_at = now()
          where team_id = ${teamId} and status = 'submitted'`,
    );
  } catch (error) {
    // Nunca se bloquea una operación de equipos por un problema de sincronización.
    console.error("No se pudo sincronizar el estado del proyecto:", error);
  }
}

export async function countTeamMembers(teamId: string): Promise<number> {
  const [row] = await db
    .select({ value: count() })
    .from(teamMembers)
    .where(eq(teamMembers.teamId, teamId));
  return Number(row.value);
}

export async function getTeamMembers(teamId: string) {
  return db
    .select({ userId: teamMembers.userId, role: teamMembers.role })
    .from(teamMembers)
    .where(eq(teamMembers.teamId, teamId))
    .orderBy(asc(teamMembers.joinedAt), asc(teamMembers.userId));
}

/** Utilidad para pruebas y panel de admin. */
export async function getTeamsForEvent(eventId: string) {
  return db
    .select()
    .from(teams)
    .where(and(eq(teams.eventId, eventId), isNull(teams.archivedAt)))
    .orderBy(asc(teams.name));
}

export async function getTeamOverviewByUsername(username: string) {
  const rows = await db
    .select({ userId: profiles.userId })
    .from(profiles)
    .where(sql`lower(${profiles.username}) = ${normalizeUsername(username)}`)
    .limit(1);
  const userId = rows[0]?.userId;
  if (!userId) return null;
  return getTeamOverview(userId);
}

export async function getUsersByIds(userIds: string[]) {
  if (userIds.length === 0) return [];
  return db
    .select({ id: users.id, name: users.name, email: users.email })
    .from(users)
    .where(inArray(users.id, userIds));
}
