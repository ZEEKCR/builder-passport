# Ajustes en la exportación CSV de proyectos y notas

- **Fecha:** 2026-12-21
- **Autor:** Cursor Agent (`cursoragent`)
- **Issue:** #35 · **PR:** por abrir

## Qué se hizo

- El CSV de proyectos muestra la fecha de envío en hora de Costa Rica.
- Ese mismo archivo trae una columna por criterio, en el orden del evento.
- El CSV de notas se descarga como `notas-AAAA-MM-DD.csv`.

## Archivos y rutas principales

- `src/lib/admin/export.ts`
- `tests/admin/export.test.ts`

## Decisiones tomadas

- La hora usa `America/Costa_Rica` con formato `AAAA-MM-DD HH:mm`.
- Si un criterio no tiene notas, la celda queda vacía.
- Sin criterios cargados se conserva la columna `Notas`.
- El sufijo de consentimiento no aplica al archivo de notas.

## Pendiente o problemas conocidos

- Pedir revisión de las exportaciones CSV.

## Qué necesitan saber los demás

- Marcar "Solo con consentimiento" ya no cambia el nombre del CSV de notas.
