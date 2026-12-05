/**
 * Los scripts de base apuntan a PGlite local por defecto.
 * Solo tocan Neon/Postgres remoto si se pasan `--remote` y `DATABASE_URL`.
 */
export const isRemote = process.argv.includes("--remote");

export function requireRemoteUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "Para usar --remote definí DATABASE_URL (por ejemplo con el connection string de Neon).",
    );
  }
  return url;
}

export function describeTarget(): string {
  return isRemote
    ? "Neon/Postgres remoto (DATABASE_URL)"
    : "PGlite local (.data/pglite)";
}
