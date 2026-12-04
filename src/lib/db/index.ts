import { PGlite } from "@electric-sql/pglite";
import { drizzle as drizzleNode } from "drizzle-orm/node-postgres";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { Pool } from "pg";

import { env } from "@/lib/env";
import { localDataDir } from "./constants";
import * as schema from "./schema";

/**
 * Tipo común de la base. PGlite implementa la misma API que el driver de
 * Postgres, así que los servicios no necesitan saber cuál se está usando.
 */
export type Database = NodePgDatabase<typeof schema>;

export { localDataDir, migrationsFolder } from "./constants";

let instance: Database | undefined;
let pool: Pool | undefined;

/**
 * Local (`development` y `test`) SIEMPRE usa PGlite en `.data/pglite`.
 * `DATABASE_URL` solo se usa en producción: así es imposible tocar Neon por
 * accidente desde la máquina de un desarrollador.
 */
export function getDb(): Database {
  if (instance) return instance;

  if (env.NODE_ENV !== "production") {
    if (env.DATABASE_URL) {
      console.warn(
        "[db] DATABASE_URL está definida pero se ignora en local. " +
          "Se usa PGlite en .data/pglite. Para Neon usá los scripts con --remote.",
      );
    }

    mkdirSync(dirname(localDataDir), { recursive: true });
    const client = new PGlite(localDataDir);
    instance = drizzlePglite(client, { schema }) as unknown as Database;
    return instance;
  }

  if (!env.DATABASE_URL) {
    throw new Error("DATABASE_URL es obligatoria en producción");
  }

  pool = new Pool({
    connectionString: env.DATABASE_URL,
    max: 1,
    // Neon y la mayoría de poolers no aceptan prepared statements.
    application_name: "builder-passport",
  });
  instance = drizzleNode(pool, { schema }) as unknown as Database;
  return instance;
}

/**
 * Proxy perezoso: permite importar `db` durante el build sin abrir conexiones.
 */
export const db: Database = new Proxy({} as Database, {
  get(_target, property) {
    const real = getDb() as unknown as Record<string | symbol, unknown>;
    const value = real[property];
    return typeof value === "function" ? value.bind(real) : value;
  },
});

export async function closeDb(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = undefined;
  }
  instance = undefined;
}

/**
 * Solo para pruebas: permite inyectar una base PGlite en memoria.
 */
export function setDbForTests(database: Database | undefined): void {
  instance = database;
}

export { schema };
