import { config } from "dotenv";
config({ path: [".env.local", ".env"] });

import { PGlite } from "@electric-sql/pglite";
import { hashPassword } from "better-auth/crypto";
import { eq } from "drizzle-orm";
import { drizzle as drizzleNode } from "drizzle-orm/node-postgres";
import { drizzle, type PgliteDatabase } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { mkdirSync } from "node:fs";
import { Pool } from "pg";

import { migrationsFolder } from "../src/lib/db/constants";
import * as schema from "../src/lib/db/schema";
import { describeTarget, isRemote, requireRemoteUrl } from "./target";

/**
 * Crea el primer admin (docs/PLAN.md: `pnpm seed:admin` con SEED_ADMIN_EMAIL).
 * Si el usuario ya existe, solo le asigna el rol `admin`.
 *
 * - `pnpm seed:admin` → PGlite local.
 * - `pnpm seed:admin:remote` → Neon/Postgres con `DATABASE_URL`.
 *
 * La contraseña se genera al azar y se imprime una sola vez: guardala y
 * cambiala desde el perfil después de entrar.
 */
const PASSWORD_ALPHABET =
  "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%";

function generatePassword(length = 16): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(
    bytes,
    (byte) => PASSWORD_ALPHABET[byte % PASSWORD_ALPHABET.length],
  ).join("");
}

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  if (!email) {
    throw new Error("Definí SEED_ADMIN_EMAIL en .env.local o en el entorno.");
  }

  console.log(`Creando admin en: ${describeTarget()}`);

  if (!isRemote) mkdirSync(".data", { recursive: true });

  const client = isRemote ? null : new PGlite(".data/pglite");
  const pool = isRemote
    ? new Pool({ connectionString: requireRemoteUrl(), max: 1 })
    : null;
  const database = isRemote
    ? drizzleNode(pool!, { schema })
    : drizzle(client!, { schema });

  if (!isRemote) {
    await migrate(database as PgliteDatabase<typeof schema>, {
      migrationsFolder,
    });
  }

  const existing = await database
    .select({ id: schema.users.id, role: schema.users.role })
    .from(schema.users)
    .where(eq(schema.users.email, email))
    .limit(1);

  if (existing[0]) {
    if (existing[0].role !== "admin") {
      await database
        .update(schema.users)
        .set({ role: "admin", updatedAt: new Date() })
        .where(eq(schema.users.id, existing[0].id));
    }
    console.log(`${email} ya existe. Rol: admin.`);
    return;
  }

  const password = generatePassword();
  const userId = crypto.randomUUID();
  const baseUsername =
    email
      .split("@")[0]
      .replace(/[^a-z0-9]/g, "")
      .slice(0, 24) || "admin";
  let username = baseUsername;

  for (let attempt = 0; attempt < 20; attempt += 1) {
    const taken = await database
      .select({ userId: schema.profiles.userId })
      .from(schema.profiles)
      .where(eq(schema.profiles.username, username))
      .limit(1);
    if (!taken[0]) break;
    username = `${baseUsername.slice(0, 25)}${Math.floor(Math.random() * 900 + 100)}`;
  }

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
      password: await hashPassword(password),
    });

    await tx.insert(schema.profiles).values({ userId, username });
  });

  console.log("");
  console.log("Admin creado:");
  console.log(`  Correo:     ${email}`);
  console.log(`  Usuario:    ${username}`);
  console.log(`  Contraseña: ${password}`);
  console.log("");
  console.log("Guardá la contraseña y cambiala después de entrar.");

  if (client) await client.close();
  if (pool) await pool.end();
}

main().catch((error) => {
  console.error("No se pudo crear el admin:", error);
  process.exit(1);
});
