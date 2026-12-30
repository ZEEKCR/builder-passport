import { config } from "dotenv";
config({ path: [".env.local", ".env"] });

import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    // Solo se usa en `db:migrate` y `db:studio`. `db:generate` no se conecta.
    url:
      process.env.DATABASE_URL ??
      "postgres://builder_passport:builder_passport@localhost:5432/builder_passport",
  },
  verbose: true,
  strict: true,
});
