# Cierre de entregas sin fecha fija en el código

- **Fecha:** 2026-12-04
- **Autor:** Esteban (`Psybre`)
- **Issue:** relacionado con #7 · **PR:** pendiente

## Qué se hizo

- `events.submissions_close_at` ahora acepta null. Null significa sin cierre (por confirmar con ZEEK).
- Se quitó la fecha escrita en `src/lib/db/constants.ts`.
- El seed lee `EVENT_CLOSE_AT` (opcional). Sin esa variable deja el cierre vacío.
- Nuevo script `pnpm event:close-date` para poner o quitar la fecha después.
- La landing, `/admin`, `llms.txt` y el JSON-LD muestran "Fecha por confirmar" cuando no hay fecha.

## Archivos y rutas principales

- `drizzle/0003_cierre-opcional.sql`, `src/lib/db/schema.ts`, `src/lib/events/service.ts`
- `scripts/seed.ts`, `scripts/set-close-date.ts`, `scripts/close-date.ts`
- `tests/events/service.test.ts`

## Decisiones tomadas

- Una fecha sola (`2026-12-20`) se guarda a las 23:59:59 de Costa Rica, como dice el plan.

## Pendiente o problemas conocidos

- La base de Neon ya tiene la fecha del primer seed. Hay que correr `pnpm event:close-date:remote ninguna` (o la fecha real) para quitarla.
- No hay campo en `/admin` para cambiarla; es tarea del panel de admin.

## Qué necesitan saber los demás

- Mientras el cierre sea null, `eventIsOpen()` solo depende del estado `open`.
