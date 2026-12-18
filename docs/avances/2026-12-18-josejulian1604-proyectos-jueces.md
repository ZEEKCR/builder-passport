# Proyectos, galería y jueces

- **Fecha:** 2026-12-18
- **Autor:** José Julián Gutiérrez (`josejulian1604`)
- **Issue:** #22, #23, #25, #27, #28 · **PR:** por abrir (rama `feature/proyectos-jueces`, reemplaza al PR #62)

## Qué se hizo

- #23: envío en un solo paso; un proyecto enviado no se guarda con campos obligatorios vacíos y vuelve a borrador si el equipo queda bajo el mínimo (regla 12). El aviso usa el nuevo `Alert tone="warning"` y el estado Borrador usa `badge-pending`.
- #25: `isEventClosed()` y reglas de la galería por rol.
- #28: links de video y diapositivas para el juez, y promedios con Drizzle.
- #27: `ProjectListItem`, `EmptyState` y `ScoringStatusBadge` en `/jueces`.

## Decisiones tomadas

- Consultas en `src/lib/db/queries/`; `lockTeam()` evita cruces sobre el mismo equipo. El admin abre el detalle de borradores (opción A).

## Pendiente o problemas conocidos

- Riesgo de bloqueo cruzado en `assignToTeam` si dos admins mueven gente en sentidos opuestos. Documentado, no se arregla.
- "Rendering..." que no termina en `pnpm dev` (p. ej. al salir del equipo): investigado, sin causa clara ni reproducción; la escritura sí se guarda. Hipótesis: transición del router de Next en dev que no se cierra; producción no usa PGlite.

## Qué necesitan saber los demás

- El botón dice "Guardar cambios" si el proyecto ya está enviado. `<ProjectLinks>` y `ProjectListItem` se pueden reutilizar en `/proyectos`.
