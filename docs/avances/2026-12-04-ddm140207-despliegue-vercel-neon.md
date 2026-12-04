# Despliegue en Vercel y Neon

- **Fecha:** 2026-12-04
- **Autor:** Diego Díaz (`ddm140207`)
- **Issue:** #8 · **PR:** #48

## Qué se hizo

- Guía de Neon (connection string pooled, migraciones y seed).
- Guía de Vercel (rama `main` a producción, `dev` a preview, variables).
- Sentry por `SENTRY_DSN` en `src/instrumentation.ts`.
- Checklist de verificación posterior al deploy.

## Archivos y rutas principales

- `docs/DEPLOY.md`
- `src/instrumentation.ts`
- `.env.example`

## Estado

- Neon quedó configurado: migraciones aplicadas, evento sembrado y admin creado.
- El proyecto de Vercel ya existe y el PR genera preview, pero el build falla
  porque faltan variables de entorno en el proyecto.
- Falta un token de Vercel para cargar `DATABASE_URL`, `BETTER_AUTH_SECRET`,
  `APP_URL` y `SENTRY_DSN`, y redeployar.
- `BLOB_READ_WRITE_TOKEN` sigue pendiente (sin token el perfil funciona igual).

## Qué necesitan saber los demás

- Al menos dos personas deben poder desplegar; la guía está en `docs/DEPLOY.md`.
