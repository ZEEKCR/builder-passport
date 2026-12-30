import { hashPassword } from "better-auth/crypto";
import { eq, sql } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import type { PgliteDatabase } from "drizzle-orm/pglite";
import { z } from "zod";

import * as schema from "../src/lib/db/schema";

/**
 * Lógica de `pnpm seed:admin` (docs/PLAN.md), separada del script para poder
 * probarla con PGlite en memoria.
 *
 * - Si no existe una cuenta con ese correo, la crea con rol `admin`, su perfil
 *   y una contraseña aleatoria.
 * - Si ya existe, solo le asigna el rol `admin`.
 * - Si ya existe y está en un equipo, no la cambia y falla: los admins no
 *   pueden estar en equipos, así que primero hay que sacarla.
 */
type AnyDatabase =
  NodePgDatabase<typeof schema> | PgliteDatabase<typeof schema>;

export type SeedAdminResult =
  | { status: "created"; email: string; username: string; password: string }
  | { status: "promoted"; email: string; previousRole: schema.UserRole }
  | { status: "already_admin"; email: string };

/** La cuenta está en un equipo: no se puede subir a admin hasta sacarla. */
export class AdminInTeamError extends Error {
  constructor(
    public email: string,
    public teamName: string,
  ) {
    super(
      `${email} está en el equipo "${teamName}". Los admins no pueden estar en equipos: sacala del equipo y volvé a correr el script.`,
    );
    this.name = "AdminInTeamError";
  }
}

const PASSWORD_ALPHABET =
  "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%";

export function generatePassword(length = 16): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(
    bytes,
    (byte) => PASSWORD_ALPHABET[byte % PASSWORD_ALPHABET.length],
  ).join("");
}

/** Valida y normaliza `SEED_ADMIN_EMAIL`. Lanza un error claro si falta o no sirve. */
export function parseAdminEmail(value: string | undefined): string {
  const email = value?.trim().toLowerCase() ?? "";
  if (!email) {
    throw new Error("Definí SEED_ADMIN_EMAIL en .env.local o en el entorno.");
  }
  if (!z.email().safeParse(email).success) {
    throw new Error(`SEED_ADMIN_EMAIL no es un correo válido: "${email}".`);
  }
  return email;
}

function usernameBase(email: string): string {
  return (
    email
      .split("@")[0]
      .replace(/[^a-z0-9]/g, "")
      .slice(0, 24) || "admin"
  );
}

export async function seedAdmin(
  anyDatabase: AnyDatabase,
  rawEmail: string | undefined,
): Promise<SeedAdminResult> {
  const email = parseAdminEmail(rawEmail);
  // Las dos bases exponen la misma API de Drizzle.
  const database = anyDatabase as NodePgDatabase<typeof schema>;

  const [existing] = await database
    .select({ id: schema.users.id, role: schema.users.role })
    .from(schema.users)
    .where(sql`lower(${schema.users.email}) = ${email}`)
    .limit(1);

  if (existing) {
    if (existing.role === "admin") return { status: "already_admin", email };

    // Los admins no pueden estar en equipos: se revisa antes de cambiar nada.
    const [membership] = await database
      .select({ teamName: schema.teams.name })
      .from(schema.teamMembers)
      .innerJoin(schema.teams, eq(schema.teams.id, schema.teamMembers.teamId))
      .where(eq(schema.teamMembers.userId, existing.id))
      .limit(1);
    if (membership) throw new AdminInTeamError(email, membership.teamName);

    await database
      .update(schema.users)
      .set({ role: "admin", updatedAt: new Date() })
      .where(eq(schema.users.id, existing.id));

    return { status: "promoted", email, previousRole: existing.role };
  }

  const password = generatePassword();
  const userId = crypto.randomUUID();
  const base = usernameBase(email);
  let username = base;

  for (let attempt = 0; attempt < 20; attempt += 1) {
    const [taken] = await database
      .select({ userId: schema.profiles.userId })
      .from(schema.profiles)
      .where(sql`lower(${schema.profiles.username}) = ${username}`)
      .limit(1);
    if (!taken) break;
    username = `${base.slice(0, 25)}${Math.floor(Math.random() * 900 + 100)}`;
  }

  const passwordHash = await hashPassword(password);

  await database.transaction(async (tx) => {
    await tx.insert(schema.users).values({
      id: userId,
      name: "Admin Builder Passport",
      email,
      emailVerified: true,
      role: "admin",
    });

    await tx.insert(schema.accounts).values({
      id: crypto.randomUUID(),
      accountId: userId,
      providerId: "credential",
      userId,
      password: passwordHash,
    });

    await tx.insert(schema.profiles).values({ userId, username });
  });

  return { status: "created", email, username, password };
}
