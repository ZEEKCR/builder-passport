# Despliegue en Vercel y Neon

- **Fecha:** 2026-12-04
- **Autor:** Diego Díaz (`ddm140207`)
- **Issue:** #8 · **PR:** por abrir

## Qué se hizo

- Guía de Neon (connection string pooled, migraciones y seed).
- Guía de Vercel (rama `main` a producción, `dev` a preview, variables).
- Sentry por `SENTRY_DSN` en `src/instrumentation.ts`.
- Checklist de verificación posterior al deploy.

## Archivos y rutas principales

- `docs/DEPLOY.md`
- `src/instrumentation.ts`
- `.env.example`

## Decisiones tomadas

- No se suben source maps a Sentry: alcanza con reportes de errores.
- `APP_URL` se actualiza después del primer deploy con la URL de Vercel.
- Las migraciones se corren a mano contra Neon antes de desplegar.

## Pendiente o problemas conocidos

- **Bloqueado por credenciales:** falta el token de Vercel y la API key/URL de
  Neon para crear el proyecto, cargar variables y desplegar.
- `BLOB_READ_WRITE_TOKEN` y `SENTRY_DSN` dependen de esas cuentas.

## Qué necesitan saber los demás

- Al menos dos personas deben poder desplegar; la guía está en `docs/DEPLOY.md`.
