# Panel de admin: base y participantes

- **Fecha:** 2026-12-05
- **Autor:** Katheryn Méndez (`KaMendez04`)
- **Issue:** #30 · **PR:** por abrir

## Qué se hizo

- `/admin` con totales: participantes, equipos activos del evento, proyectos enviados y jueces.
- `/admin/participantes`: búsqueda por nombre, correo, usuario o equipo, y filtro de consentimiento (por URL, sirve sin JavaScript).
- `/admin/participantes/[id]`: editar nombre, correo, usuario, ciudad y organización, y generar un link de recuperación con "Copiar link" (vence en 1 hora, sirve una vez).

## Archivos y rutas principales

- `src/lib/admin/service.ts`, `src/lib/admin/validation.ts`, `src/app/admin/participantes/`
- `tests/admin/service.test.ts`; estilos `.stat-grid` y `.reset-link` en `globals.css`

## Decisiones tomadas

- El link usa el mismo registro de Better Auth que "Olvidé mi contraseña", así que `/restablecer/[token]` lo acepta sin cambios.
- "Proyectos enviados" muestra "—" hasta que exista la tabla `projects` (#22). El consentimiento no se edita: es decisión de cada participante.

## Qué necesitan saber los demás

- Cada action vuelve a llamar `requireRole("admin")`; jueces y admins no aparecen ni se editan aquí. En `pnpm dev`, matar el servidor puede dañar `.data/pglite` (dos instancias de PGlite). Si no arranca, borrá `.data/` y corré `pnpm db:seed`.
