# Respaldo y checklist de lanzamiento

- **Fecha:** 2026-12-04
- **Autor:** Diego Díaz (`ddm140207`)
- **Issue:** #13 · **PR:** por abrir

## Qué se hizo

- Procedimiento de respaldo con `pg_dump` y restauración con `pg_restore`.
- Uso de ramas/restore de Neon para recuperar sin tocar producción.
- Checklist de lanzamiento: variables, migraciones, seed, Sentry, admin,
  dominio y verificación en producción.

## Archivos y rutas principales

- `docs/RESPALDO.md`
- `docs/LANZAMIENTO.md`
- `docs/DEPLOY.md`

## Decisiones tomadas

- Los dumps nunca van al repo; se guardan cifrados fuera de Git.
- Un respaldo cuenta como válido solo si se probó la restauración.
- El respaldo previo al cierre se hace el 11 de diciembre de 2026.

## Pendiente o problemas conocidos

- **Bloqueado por credenciales:** sin acceso a Neon no se puede ejecutar el
  primer respaldo ni probar la restauración.
- El respaldo “antes del 2 de diciembre” ya pasó; se hace de inmediato.

## Qué necesitan saber los demás

- Al menos dos personas deben conocer el procedimiento.
