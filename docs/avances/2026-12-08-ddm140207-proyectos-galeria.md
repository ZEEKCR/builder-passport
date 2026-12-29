# Proyectos, galería y cierre automático

- **Fecha:** 2026-12-08
- **Autor:** Diego Díaz (`ddm140207`)
- **Issue:** #22, #23, #24, #25, #26 — **PR:** por abrir (rama `Builder-PassportV1.2.0`)

## Qué se hizo

- Tablas `projects`, `judge_assignments`, `criteria` y `scores` con sus restricciones.
- Migración `0005_proyectos-jueces`, que también agrega `events.scoring_closed_at`.
- Script `pnpm db:seed:criteria` con los cinco criterios oficiales.
- Lógica de borrador, envío, reenvío y cierre automático en `src/lib/projects/service.ts`.
- Pantallas `/proyecto`, `/proyectos` y `/proyectos/[id]`, con cuenta regresiva del cierre.
- Reglas de visibilidad de la galería antes y después del cierre.

## Decisiones tomadas

- Un proyecto por equipo mediante índice único en `team_id`.
- El borrador acepta campos vacíos; el envío exige nombre, problema, solución, repo válido y equipo de 3 a 6.
- El cierre se calcula con la hora del servidor (`isPastClose`), nunca con la del navegador.

## Pendiente o problemas conocidos

- Coordinar revisión con José Julián (`josejulian1604`), dueño de `projects`, `criteria`, `scores` y `judge_assignments`.
- La pantalla de Derling puede ajustar estilos, pero los nombres de acciones ya están definidos.

## Qué necesitan saber los demás

- Para cargar criterios en Neon: `DATABASE_URL="…" pnpm db:seed:criteria:remote`.
- Las pruebas nuevas están en `tests/projects/service.test.ts`.
