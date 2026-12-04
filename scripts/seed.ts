import { config } from "dotenv";
config({ path: [".env.local", ".env"] });

import { count, eq } from "drizzle-orm";
import { drizzle as drizzleNode } from "drizzle-orm/node-postgres";
import { drizzle, type PgliteDatabase } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { PGlite } from "@electric-sql/pglite";
import { Pool } from "pg";

import {
  eventSeedCloseAt,
  eventSeedName,
  eventSeedSlug,
  migrationsFolder,
} from "../src/lib/db/constants";
import * as schema from "../src/lib/db/schema";

/**
 * Crea el evento del challenge. Es idempotente: si ya existe el slug, no
 * duplica nada. Funciona con PGlite (local) y con `DATABASE_URL` (Neon).
 */
async function main() {
  const useNeon = Boolean(process.env.DATABASE_URL);
  const client = useNeon ? null : new PGlite(".data/pglite");
  const pool = useNeon
    ? new Pool({ connectionString: process.env.DATABASE_URL, max: 1 })
    : null;

  const database = useNeon
    ? drizzleNode(pool!, { schema })
    : drizzle(client!, { schema });

  if (!useNeon) {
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
