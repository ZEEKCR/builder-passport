# Tabla de invitaciones y script del primer admin

- **Fecha:** 2026-12-05
- **Autor:** Katheryn Méndez (`KaMendez04`)
- **Issue:** #29 · **PR:** #55

## Qué se hizo

- Tabla `invitations` con los campos del plan: rol `judge` o `admin`, token único y `expires_at` que vence a los 7 días (la base lo pone si no se manda).
- `src/lib/invitations/token.ts`: generar token, calcular vencimiento y saber si venció.
- `seed:admin` crea o promueve la cuenta de `SEED_ADMIN_EMAIL`, valida el correo y no promueve una cuenta que está en un equipo (sale con error pidiendo sacarla). Lógica en `scripts/admin.ts`, probada con PGlite.

## Archivos y rutas principales

- `src/lib/db/schema.ts`, `drizzle/0004_invitaciones.sql`, `scripts/admin.ts`, `scripts/seed-admin.ts`
- `tests/invitations/invitations.test.ts`, `tests/admin/seed-admin.test.ts`

## Pendiente o problemas conocidos

- En `pnpm dev`, las páginas no ven una sesión nueva hasta reiniciar el servidor (la API sí). Ya pasaba antes de este cambio.

## Qué necesitan saber los demás

- #32 debe crear invitaciones con `generateInvitationToken()` e `invitationExpiresAt()`.
- Producción: Diego aplica la migración `0004` en Neon al unir el PR.
