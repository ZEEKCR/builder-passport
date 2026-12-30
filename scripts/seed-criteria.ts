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
import { describeTarget, isRemote, requireRemoteUrl } from "./target";

const CRITERIA = [
  ["Problema", "Qué tan claro y real es el problema que resuelve."],
  ["Solución", "Qué tan bien la propuesta responde a ese problema."],
  ["Ejecución técnica", "Calidad, funcionamiento y solidez de lo construido."],
  ["Impacto", "Valor para las personas, la comunidad o el ecosistema."],
  ["Presentación", "Pitch, demo, video y diapositivas del proyecto."],
] as const;

async function main() {
  console.log(`Sembrando criterios en: ${describeTarget()}`);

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

  const [event] = await database
    .select()
    .from(schema.events)
    .where(eq(schema.events.slug, eventSeedSlug))
    .limit(1);
  if (!event) {
    throw new Error(`No existe el evento "${eventSeedSlug}".`);
  }

  const existing = await database
    .select({ name: schema.criteria.name })
    .from(schema.criteria)
    .where(eq(schema.criteria.eventId, event.id));
  const names = new Set(existing.map((row) => row.name));

  for (const [index, [name, description]] of CRITERIA.entries()) {
    if (names.has(name)) continue;
    await database.insert(schema.criteria).values({
      eventId: event.id,
      name,
      description,
      order: index + 1,
    });
    console.log(`Criterio creado: ${name}`);
  }

  const total = await database
    .select({ name: schema.criteria.name })
    .from(schema.criteria)
    .where(eq(schema.criteria.eventId, event.id));
  console.log(`Criterios del evento: ${total.length}.`);

  if (client) await client.close();
  if (pool) await pool.end();
}

main().catch((error) => {
  console.error("No se pudieron sembrar los criterios:", error);
  process.exit(1);
});
