# Quitar fechas fijas y ejemplos del prototipo

- **Fecha:** 2026-12-05
- **Autor:** Esteban (`Psybre`)
- **Issue:** relacionado con #7 · **PR:** hacia `dev`

## Qué se hizo

- El inicio muestra «Fecha por confirmar» si el evento no tiene fecha de inicio o de cierre. Se quitaron las fechas fijas de diciembre.
- El Demo Day no tiene campo en `events`: siempre dice «Fecha por confirmar».
- `/proyecto`, `/proyectos` y `/proyectos/[id]` ya no usan ejemplos ni `?ejemplo=`: muestran un estado vacío.
- Se borraron el proveedor de datos de ejemplo, las pantallas sin uso, `src/mocks` y el selector «Rol de ejemplo».

## Archivos y rutas principales

- `src/app/page.tsx`, `src/app/proyecto/page.tsx`, `src/app/proyectos/`
- `src/lib/event.ts`, `src/lib/team.ts`, `docs/frontend/puntos-de-integracion.md`

## Decisiones tomadas

- Se conserva el diseño, el modo oscuro y el botón de tema.

## Pendiente o problemas conocidos

- Mi proyecto y la galería siguen vacíos hasta que exista la entrega (`projects`).

## Qué necesitan saber los demás

- Sin backend, usen un estado vacío y no datos de ejemplo.
