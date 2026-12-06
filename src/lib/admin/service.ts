import { and, asc, count, eq, isNull, sql, type SQL } from "drizzle-orm";

import type { Auth } from "@/lib/auth/config";
import { db } from "@/lib/db";
import { isUniqueViolation } from "@/lib/db/errors";
import { consents, profiles, teamMembers, teams, users } from "@/lib/db/schema";
import { env } from "@/lib/env";
import { normalizeUsername } from "@/lib/profiles/validation";
import type { ParticipantBasics } from "./validation";

/**
 * Panel de admin (#30): totales, lista de participantes, edición de datos
 * básicos y links de recuperación de contraseña. Cada action vuelve a revisar
 * el rol `admin` antes de llamar a estas funciones.
 */

export class AdminError extends Error {
  constructor(
    public code: "not_found" | "email_taken" | "username_taken",
    message: string,
    public field?: keyof ParticipantBasics,
  ) {
    super(message);
    this.name = "AdminError";
  }
}

export type AdminTotals = {
  participants: number;
  teams: number;
  /** `null` mientras no exista la tabla `projects` (#22). */
  submittedProjects: number | null;
  judges: number;
};

async function countUsersWithRole(role: "participant" | "judge") {
  const [row] = await db
    .select({ value: count() })
    .from(users)
    .where(eq(users.role, role));
  return Number(row.value);
}

async function projectsTableExists(): Promise<boolean> {
  const result = await db.execute(
    sql`select to_regclass('public.projects') as regclass`,
  );
  const row = (result as unknown as { rows?: { regclass: string | null }[] })
    .rows?.[0];
  return Boolean(row?.regclass);
}

export async function getAdminTotals(
  eventId: string | null,
): Promise<AdminTotals> {
  const [participants, judges] = await Promise.all([
    countUsersWithRole("participant"),
    countUsersWithRole("judge"),
  ]);

  let teamCount = 0;
  let submittedProjects: number | null = null;

  if (eventId) {
    const [row] = await db
      .select({ value: count() })
      .from(teams)
      .where(and(eq(teams.eventId, eventId), isNull(teams.archivedAt)));
    teamCount = Number(row.value);

    if (await projectsTableExists()) {
      const result = await db.execute(
        sql`select count(*)::int as value from projects
            where event_id = ${eventId} and status = 'submitted'`,
      );
      const value = (result as unknown as { rows?: { value: number }[] })
        .rows?.[0]?.value;
      submittedProjects = Number(value ?? 0);
    }
  }

  return { participants, teams: teamCount, submittedProjects, judges };
}

export type ConsentFilter = "todos" | "si" | "no";

export type ParticipantRow = {
  id: string;
  name: string;
  email: string;
  username: string | null;
  teamName: string | null;
  consent: boolean;
};

/** Máximo de filas por página. El evento espera entre 100 y 150 personas. */
export const PARTICIPANTS_LIMIT = 500;

/** Equipo activo de cada persona en el evento, o nada si no tiene. */
function teamJoin(eventId: string | null) {
  return eventId
    ? and(
        eq(teams.id, teamMembers.teamId),
        eq(teams.eventId, eventId),
        isNull(teams.archivedAt),
      )
    : sql`false`;
}

export async function listParticipants(
  eventId: string | null,
  filters: { query?: string; consent?: ConsentFilter } = {},
): Promise<ParticipantRow[]> {
  const conditions: SQL[] = [eq(users.role, "participant")];

  const query = filters.query?.trim().toLowerCase().slice(0, 100);
  if (query) {
    const like = `%${query.replace(/[\\%_]/g, (char) => `\\${char}`)}%`;
    conditions.push(
      sql`(lower(${users.name}) like ${like}
        or lower(${users.email}) like ${like}
        or lower(coalesce(${profiles.username}, '')) like ${like}
        or lower(coalesce(${teams.name}, '')) like ${like})`,
    );
  }

  if (filters.consent === "si") {
    conditions.push(sql`coalesce(${consents.accepted}, false) = true`);
  } else if (filters.consent === "no") {
    conditions.push(sql`coalesce(${consents.accepted}, false) = false`);
  }

  const rows = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      username: profiles.username,
      teamName: teams.name,
      consent: consents.accepted,
    })
    .from(users)
    .leftJoin(profiles, eq(profiles.userId, users.id))
    .leftJoin(
      consents,
      and(
        eq(consents.userId, users.id),
        eq(consents.type, "share_with_sponsors"),
      ),
    )
    .leftJoin(teamMembers, eq(teamMembers.userId, users.id))
    .leftJoin(teams, teamJoin(eventId))
    .where(and(...conditions))
    .orderBy(asc(sql`lower(${users.name})`), asc(users.email))
    .limit(PARTICIPANTS_LIMIT * 2);

  // Una persona puede tener filas de equipos de otros eventos: se deja una
  // sola por persona, preferiendo la del equipo del evento actual.
  const byId = new Map<string, ParticipantRow>();
  for (const row of rows) {
    const current = byId.get(row.id);
    if (current?.teamName) continue;
    byId.set(row.id, { ...row, consent: row.consent ?? false });
  }
  return [...byId.values()].slice(0, PARTICIPANTS_LIMIT);
}

export type ParticipantDetail = ParticipantRow & {
  city: string | null;
  organization: string | null;
  createdAt: Date;
};

/** Solo participantes: jueces y admins no se editan desde esta pantalla. */
export async function getParticipant(
  eventId: string | null,
  userId: string,
): Promise<ParticipantDetail | null> {
  const rows = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      createdAt: users.createdAt,
      username: profiles.username,
      city: profiles.city,
      organization: profiles.organization,
      teamName: teams.name,
      consent: consents.accepted,
    })
    .from(users)
    .leftJoin(profiles, eq(profiles.userId, users.id))
    .leftJoin(
      consents,
      and(
        eq(consents.userId, users.id),
        eq(consents.type, "share_with_sponsors"),
      ),
    )
    .leftJoin(teamMembers, eq(teamMembers.userId, users.id))
    .leftJoin(teams, teamJoin(eventId))
    .where(and(eq(users.id, userId), eq(users.role, "participant")));

  if (rows.length === 0) return null;
  const row = rows.find((candidate) => candidate.teamName) ?? rows[0];
  return { ...row, consent: row.consent ?? false };
}

async function requireParticipant(userId: string): Promise<void> {
  const [row] = await db
    .select({ id: users.id })
    .from(users)
    .where(and(eq(users.id, userId), eq(users.role, "participant")))
    .limit(1);
  if (!row) {
    throw new AdminError("not_found", "No encontramos a esa persona.");
  }
}

/**
 * Edita nombre, correo, username, ciudad y organización. El consentimiento no
 * se toca: es decisión de cada participante.
 */
export async function updateParticipantBasics(
  userId: string,
  input: ParticipantBasics,
): Promise<void> {
  await requireParticipant(userId);

  const email = input.email.trim().toLowerCase();
  const username = normalizeUsername(input.username);

  const [emailOwner] = await db
    .select({ id: users.id })
    .from(users)
    .where(sql`lower(${users.email}) = ${email}`)
    .limit(1);
  if (emailOwner && emailOwner.id !== userId) {
    throw new AdminError(
      "email_taken",
      "Ese correo ya lo usa otra cuenta.",
      "email",
    );
  }

  const [usernameOwner] = await db
    .select({ userId: profiles.userId })
    .from(profiles)
    .where(sql`lower(${profiles.username}) = ${username}`)
    .limit(1);
  if (usernameOwner && usernameOwner.userId !== userId) {
    throw new AdminError(
      "username_taken",
      "Ese nombre de usuario ya está en uso.",
      "username",
    );
  }

  try {
    await db.transaction(async (tx) => {
      await tx
        .update(users)
        .set({ name: input.name.trim(), email, updatedAt: new Date() })
        .where(eq(users.id, userId));

      const profile = {
        username,
        city: input.city.trim() || null,
        organization: input.organization.trim() || null,
      };
      await tx
        .insert(profiles)
        .values({ userId, ...profile })
        .onConflictDoUpdate({ target: profiles.userId, set: profile });
    });
  } catch (error) {
    // Dos admins editando a la vez: el índice único es la última defensa.
    if (isUniqueViolation(error, "users_email_unique")) {
      throw new AdminError(
        "email_taken",
        "Ese correo ya lo usa otra cuenta.",
        "email",
      );
    }
    if (isUniqueViolation(error, "profiles_username_unique")) {
      throw new AdminError(
        "username_taken",
        "Ese nombre de usuario ya está en uso.",
        "username",
      );
    }
    throw error;
  }
}

/** Igual que el link que manda Better Auth por correo: vence en 1 hora. */
export const RESET_LINK_TTL_SECONDS = 60 * 60;

const TOKEN_ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

/** 24 caracteres alfanuméricos, como los tokens de Better Auth. */
export function generateResetToken(length = 24): string {
  let token = "";
  while (token.length < length) {
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);
    for (const byte of bytes) {
      // 256 no es múltiplo de 62: se descartan los bytes que sesgarían el reparto.
      if (byte < 248 && token.length < length) {
        token += TOKEN_ALPHABET[byte % 62];
      }
    }
  }
  return token;
}

/**
 * Crea un link de `/restablecer/[token]` para pasarlo a mano por WhatsApp
 * mientras el dominio no esté conectado. Usa el mismo registro que crea Better
 * Auth en "Olvidé mi contraseña", así que `/restablecer` lo acepta igual, se
 * usa una sola vez y vence en 1 hora.
 */
export async function createPasswordResetLink(
  authInstance: Auth,
  userId: string,
): Promise<{ url: string; expiresAt: Date }> {
  await requireParticipant(userId);

  const context = await authInstance.$context;
  const token = generateResetToken();
  const expiresAt = new Date(Date.now() + RESET_LINK_TTL_SECONDS * 1000);

  await context.internalAdapter.createVerificationValue({
    identifier: `reset-password:${token}`,
    value: userId,
    expiresAt,
  });

  return { url: `${env.APP_URL}/restablecer/${token}`, expiresAt };
}
