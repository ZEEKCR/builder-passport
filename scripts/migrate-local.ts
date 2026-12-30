import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { mkdirSync } from "node:fs";

import { localDataDir, migrationsFolder } from "../src/lib/db/constants";
import * as schema from "../src/lib/db/schema";

/**
 * Aplica las migraciones a la base local de PGlite.
 * Se ejecuta solo (`predev`) y también con `pnpm db:migrate:local`.
 */
async function main() {
  mkdirSync(".data", { recursive: true });
  const client = new PGlite(localDataDir);
  const database = drizzle(client, { schema });

  await migrate(database, { migrationsFolder });
  await client.close();

  console.log(`Migraciones aplicadas en ${localDataDir}`);
}

main().catch((error) => {
  console.error("No se pudieron aplicar las migraciones locales:", error);
  process.exit(1);
});
