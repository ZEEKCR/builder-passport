# Respaldo y checklist de lanzamiento

- **Fecha:** 2026-12-04
- **Autor:** Diego Díaz (`ddm140207`)
- **Issue:** #13 · **PR:** #48

## Qué se hizo

- Procedimiento de respaldo con `pg_dump` (Docker con Postgres 18) y
  restauración con `pg_restore`.
- Uso de ramas/restore de Neon para recuperar sin tocar producción.
- Checklist de lanzamiento: variables, migraciones, seed, Sentry, admin,
  dominio y verificación en producción.
- Respaldo del 4 de diciembre generado y **restauración probada** en un
  Postgres 18 temporal.

## Archivos y rutas principales

- `docs/RESPALDO.md`
- `docs/LANZAMIENTO.md`
- `backups/builder-passport-2026-12-04.dump` (local, ignorado por Git)

## Decisiones tomadas

- Los dumps nunca van al repo; se guardan cifrados fuera de Git.
- Un respaldo cuenta como válido solo si se probó la restauración.
- El respaldo previo al cierre se hace el 11 de diciembre de 2026.

## Pendiente

- Hacer el respaldo antes del cierre de entregas.
- Confirmar con ZEEK la fecha de `submissions_close_at`.
