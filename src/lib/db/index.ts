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

type DbState = {
  instance?: Database;
  pool?: Pool;
  client?: PGlite;
};

/**
 * Turbopack puede cargar el route handler de Better Auth y las páginas como
 * módulos separados. Guardar la instancia en `globalThis` asegura una sola
 * conexión PGlite por proceso: si no, cada módulo abre la misma carpeta y la
 * base se corrompe al cerrar el servidor.
 */
const globalForDb = globalThis as unknown as {
  __builderPassportDb?: DbState;
};
const state: DbState = (globalForDb.__builderPassportDb ??= {});

/**
 * Local (`development` y `test`) SIEMPRE usa PGlite en `.data/pglite`.
 * `DATABASE_URL` solo se usa en producción: así es imposible tocar Neon por
 * accidente desde la máquina de un desarrollador.
 */
export function getDb(): Database {
  if (state.instance) return state.instance;

  if (env.NODE_ENV !== "production") {
    if (env.DATABASE_URL) {
      console.warn(
        "[db] DATABASE_URL está definida pero se ignora en local. " +
          "Se usa PGlite en .data/pglite. Para Neon usá los scripts con --remote.",
      );
    }

    mkdirSync(dirname(localDataDir), { recursive: true });
    state.client = new PGlite(localDataDir);
    state.instance = drizzlePglite(state.client, {
      schema,
    }) as unknown as Database;
    return state.instance;
  }

  if (!env.DATABASE_URL) {
    throw new Error("DATABASE_URL es obligatoria en producción");
  }

  state.pool = new Pool({
    connectionString: env.DATABASE_URL,
    max: 1,
    // Neon y la mayoría de poolers no aceptan prepared statements.
    application_name: "builder-passport",
  });
  state.instance = drizzleNode(state.pool, { schema }) as unknown as Database;
  return state.instance;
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
  if (state.pool) {
    await state.pool.end();
    state.pool = undefined;
  }
  if (state.client) {
    await state.client.close();
    state.client = undefined;
  }
  state.instance = undefined;
}

/**
 * Solo para pruebas: permite inyectar una base PGlite en memoria.
 */
export function setDbForTests(database: Database | undefined): void {
  state.instance = database;
  state.pool = undefined;
  state.client = undefined;
}

export { schema };
