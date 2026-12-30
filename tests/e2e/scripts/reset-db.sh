#!/usr/bin/env bash
# Deja la base LOCAL (PGlite en .data/) en el estado fijo de QA.
# Uso desde la raíz del repo, con el servidor apagado:  bash tests/e2e/scripts/reset-db.sh
# Nunca toca Neon: los scripts usados aquí son los locales (sin :remote).
set -euo pipefail
cd "$(dirname "$0")/../../.."
if grep -q '^DATABASE_URL' .env.local 2>/dev/null; then
  echo "Quitá DATABASE_URL de .env.local antes de seguir." >&2; exit 1
fi
rm -rf .data
pnpm db:migrate:local
pnpm db:seed
pnpm exec tsx tests/e2e/test-data/seed-qa.ts
