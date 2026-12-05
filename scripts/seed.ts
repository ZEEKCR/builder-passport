import { config } from "dotenv";
config({ path: [".env.local", ".env"] });

import { PGlite } from "@electric-sql/pglite";
import { count, eq } from "drizzle-orm";
import { drizzle as drizzleNode } from "drizzle-orm/node-postgres";
import { drizzle, type PgliteDatabase } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { mkdirSync } from "node:fs";
import { Pool } from "pg";

import {
  eventSeedCloseAt,
  eventSeedName,
  eventSeedSlug,
  migrationsFolder,
} from "../src/lib/db/constants";
import * as schema from "../src/lib/db/schema";
import { describeTarget, isRemote, requireRemoteUrl } from "./target";

/**
 * Crea el evento del challenge. Es idempotente: si ya existe el slug, no
 * duplica nada.
 *
 * - `pnpm db:seed` → PGlite local.
 * - `pnpm db:seed:remote` → Neon/Postgres con `DATABASE_URL`.
 */
async function main() {
  console.log(`Sembrando evento en: ${describeTarget()}`);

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
    .select({ id: schema.events.id })
    .from(schema.events)
    .where(eq(schema.events.slug, eventSeedSlug))
    .limit(1);

  if (existing[0]) {
    console.log(`El evento "${eventSeedName}" ya existe.`);
  } else {
    await database.insert(schema.events).values({
      name: eventSeedName,
      slug: eventSeedSlug,
      startsAt: null,
      submissionsCloseAt: eventSeedCloseAt,
      status: "open",
    });
    console.log(`Evento "${eventSeedName}" creado.`);
  }

  const [total] = await database.select({ value: count() }).from(schema.events);
  console.log(
    `Eventos en la base: ${total.value}. Cierre: ${eventSeedCloseAt.toISOString()}`,
  );

  if (client) await client.close();
  if (pool) await pool.end();
}

main().catch((error) => {
  console.error("No se pudo sembrar el evento:", error);
  process.exit(1);
});
