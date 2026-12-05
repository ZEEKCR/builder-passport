import { config } from "dotenv";
config({ path: [".env.local", ".env"] });

import { PGlite } from "@electric-sql/pglite";
import { eq } from "drizzle-orm";
import { drizzle as drizzleNode } from "drizzle-orm/node-postgres";
import { drizzle, type PgliteDatabase } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { mkdirSync } from "node:fs";
import { Pool } from "pg";

import { eventSeedSlug, migrationsFolder } from "../src/lib/db/constants";
import * as schema from "../src/lib/db/schema";
import { describeCloseAt, parseCloseAt } from "./close-date";
import { describeTarget, isRemote, requireRemoteUrl } from "./target";

/**
 * Define o quita la fecha de cierre de entregas del evento.
 *
 * - `pnpm event:close-date 2026-12-20` → PGlite local.
 * - `pnpm event:close-date:remote 2026-12-20` → Neon/Postgres con `DATABASE_URL`.
 * - `pnpm event:close-date ninguna` → quita la fecha (sin cierre).
 */
async function main() {
  const value = process.argv.slice(2).find((arg) => !arg.startsWith("--"));
  if (value === undefined) {
    throw new Error(
      "Falta la fecha. Ejemplo: pnpm event:close-date 2026-12-20 (o `ninguna` para quitarla).",
    );
  }
  const closeAt = parseCloseAt(value);

  console.log(`Actualizando cierre en: ${describeTarget()}`);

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
    .select({ id: schema.events.id, name: schema.events.name })
    .from(schema.events)
    .where(eq(schema.events.slug, eventSeedSlug))
    .limit(1);

  try {
    if (!existing[0]) {
      throw new Error(
        `No existe el evento "${eventSeedSlug}". Corré primero el seed (pnpm db:seed).`,
      );
    }

    await database
      .update(schema.events)
      .set({ submissionsCloseAt: closeAt })
      .where(eq(schema.events.id, existing[0].id));
    console.log(`Cierre de "${existing[0].name}": ${describeCloseAt(closeAt)}`);
  } finally {
    if (client) await client.close();
    if (pool) await pool.end();
  }
}

main().catch((error) => {
  console.error("No se pudo actualizar el cierre:", error);
  process.exit(1);
});
