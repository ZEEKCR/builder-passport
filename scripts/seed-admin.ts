import { config } from "dotenv";
config({ path: [".env.local", ".env"] });

import { PGlite } from "@electric-sql/pglite";
import { drizzle as drizzleNode } from "drizzle-orm/node-postgres";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { mkdirSync } from "node:fs";
import { Pool } from "pg";

import { localDataDir, migrationsFolder } from "../src/lib/db/constants";
import * as schema from "../src/lib/db/schema";
import { parseAdminEmail, seedAdmin } from "./admin";
import { describeTarget, isRemote, requireRemoteUrl } from "./target";

/**
 * Crea o promueve el primer admin (docs/PLAN.md: `pnpm seed:admin` con
 * SEED_ADMIN_EMAIL). La lógica está en `scripts/admin.ts`.
 *
 * - `pnpm seed:admin` → PGlite local.
 * - `pnpm seed:admin:remote` → Neon/Postgres con `DATABASE_URL`.
 *
 * Si la cuenta se crea, la contraseña se genera al azar y se imprime una sola
 * vez: guardala y cambiala después de entrar.
 */
async function main() {
  // Se valida antes de abrir la base para fallar rápido.
  const email = parseAdminEmail(process.env.SEED_ADMIN_EMAIL);

  console.log(`Creando admin en: ${describeTarget()}`);

  let client: PGlite | undefined;
  let pool: Pool | undefined;

  try {
    let result;
    if (isRemote) {
      pool = new Pool({ connectionString: requireRemoteUrl(), max: 1 });
      result = await seedAdmin(drizzleNode(pool, { schema }), email);
    } else {
      mkdirSync(".data", { recursive: true });
      client = new PGlite(localDataDir);
      const database = drizzle(client, { schema });
      await migrate(database, { migrationsFolder });
      result = await seedAdmin(database, email);
    }

    if (result.status === "already_admin") {
      console.log(`${result.email} ya era admin. No se cambió nada.`);
    } else if (result.status === "promoted") {
      console.log(
        `${result.email} ya existía como ${result.previousRole}. Rol: admin.`,
      );
      if (result.inTeam) {
        console.warn(
          "Aviso: esta cuenta está en un equipo y los admins no pueden estar en equipos. Sacala del equipo.",
        );
      }
    } else {
      console.log("");
      console.log("Admin creado:");
      console.log(`  Correo:     ${result.email}`);
      console.log(`  Usuario:    ${result.username}`);
      console.log(`  Contraseña: ${result.password}`);
      console.log("");
      console.log("Guardá la contraseña y cambiala después de entrar.");
    }
  } finally {
    if (client) await client.close();
    if (pool) await pool.end();
  }
}

main().catch((error) => {
  console.error(
    "No se pudo crear el admin:",
    error instanceof Error ? error.message : error,
  );
  process.exit(1);
});
