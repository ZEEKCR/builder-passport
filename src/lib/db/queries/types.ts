import type { Database } from "@/lib/db";

/** La base o una transacción abierta: cada consulta sirve para las dos. */
export type DbExecutor =
  Database | Parameters<Parameters<Database["transaction"]>[0]>[0];
