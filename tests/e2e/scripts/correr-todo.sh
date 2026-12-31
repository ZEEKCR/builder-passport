#!/usr/bin/env bash
# Corre TODA la suite en local, en dos fases, desde cero.
#   Fase 1: evento abierto (sin fecha de cierre) -> specs 01 a 06, 08 y 09.
#   Fase 2: evento cerrado (fecha pasada)        -> spec 07 (BP_FASE_CIERRE=1).
# Uso desde la raíz del repo:
#   bash tests/e2e/scripts/correr-todo.sh          # compilación de producción (pnpm build && pnpm start) [por defecto]
#   MODO=dev bash tests/e2e/scripts/correr-todo.sh # servidor de desarrollo (pnpm dev, PGlite)
# Requisitos: pnpm install (raíz), npm install (e2e), npx playwright install chromium,
#             y para MODO=prod un Postgres local (paquete postgresql-17 de Debian/Ubuntu).
# Opciones para depurar: SPECS="specs/08-seguridad.spec.ts" NOBUILD=1 LIMPIAR=0 bash tests/e2e/scripts/correr-todo.sh
# Nada sale de la máquina: la base es LOCAL (PGlite o un Postgres en 127.0.0.1) y la app corre en localhost:3000.
set -uo pipefail
cd "$(dirname "$0")/../../.."
RAIZ="$PWD"
MODO="${MODO:-prod}"
EVID="$RAIZ/tests/e2e/resultados"
PGDIR="${PGDIR:-/tmp/bp-qa-pg}"; PGPORT=54329
PGBIN=/usr/lib/postgresql/17/bin

PIDF=/tmp/bp-qa-servidor.pid
# Se apaga SOLO el servidor que levantó este script (grupo de procesos guardado en PIDF).
apagar() { [ -f "$PIDF" ] && kill -- -"$(cat "$PIDF")" 2>/dev/null || true; rm -f "$PIDF"; sleep 4; }
parar_pg() { [ -d "$PGDIR" ] && "$PGBIN/pg_ctl" -D "$PGDIR" -m fast stop >/dev/null 2>&1 || true; }

preparar_base() {  # $1 = cierre|abierto
  if [ "$MODO" = "dev" ]; then
    bash tests/e2e/scripts/reset-db.sh
    pnpm db:seed:criteria
    [ "$1" = "cierre" ] && pnpm event:close-date 2026-12-01
    return
  fi
  parar_pg; rm -rf "$PGDIR"
  "$PGBIN/initdb" -D "$PGDIR" -U postgres --auth=trust >/dev/null
  "$PGBIN/pg_ctl" -D "$PGDIR" -o "-p $PGPORT -c listen_addresses=127.0.0.1 -k /tmp" -l "$EVID/postgres.log" -w start >/dev/null
  psql -h 127.0.0.1 -p $PGPORT -U postgres -qc "CREATE DATABASE bp_qa" 
  export DATABASE_URL="postgres://postgres@127.0.0.1:$PGPORT/bp_qa"
  pnpm db:migrate >/dev/null && pnpm db:seed:remote && pnpm db:seed:criteria:remote && pnpm exec tsx tests/e2e/test-data/seed-qa.ts --pg
  [ "$1" = "cierre" ] && pnpm event:close-date:remote 2026-12-01
  return 0
}

levantar() {  # $1 = sufijo del log
  if [ "$MODO" = "dev" ]; then setsid pnpm dev > "$EVID/servidor$1.log" 2>&1 & else NODE_ENV=production setsid pnpm start > "$EVID/servidor$1.log" 2>&1 & fi
  echo $! > "$PIDF"
  for _ in $(seq 1 120); do curl -s -o /dev/null http://localhost:3000/login && return 0; sleep 2; done
  echo "La app no levantó en 4 minutos. Ver $EVID/servidor$1.log" >&2; exit 1
}

if grep -q '^DATABASE_URL' .env.local 2>/dev/null; then echo "Quitá DATABASE_URL de .env.local antes de seguir." >&2; exit 1; fi
apagar
[ "${LIMPIAR:-1}" = "1" ] && rm -rf "$EVID/playwright-report"* "$EVID/test-results"* "$EVID/resultados"*.json "$EVID/acciones-capturadas.json" "$EVID/servidor"*.log
mkdir -p "$EVID"
# Variables SOLO para esta corrida local (valores ficticios; el secreto no sirve en ningún otro lado).
export APP_URL=http://localhost:3000
export BETTER_AUTH_SECRET="qa-local-secreto-ficticio-0123456789abcdef-no-usar"
echo "Modo: $MODO"
preparar_base abierto
if [ "$MODO" = "prod" ] && [ "${NOBUILD:-0}" != "1" ]; then
  echo "Compilando (pnpm build)…"
  NODE_ENV=production pnpm build > "$EVID/build.log" 2>&1 || { echo "Falló la compilación: ver $EVID/build.log" >&2; exit 1; }
fi
levantar ""
(cd tests/e2e && npx playwright test ${SPECS:-}) ; F1=$?
apagar
preparar_base cierre
levantar "-cierre"
(cd tests/e2e && BP_FASE_CIERRE=1 npx playwright test specs/07-cierre.spec.ts) ; F2=$?
apagar
parar_pg
echo "Fase 1 (abierto): salida $F1 · Fase 2 (cierre): salida $F2"
