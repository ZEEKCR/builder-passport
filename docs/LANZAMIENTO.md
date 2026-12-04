# Checklist de lanzamiento (#13)

Marcar todo antes de dar por lanzada la plataforma (meta 15 de diciembre de
2026; límite antes del 1 de enero de 2027).

## Variables y servicios

- [ ] `DATABASE_URL` (Neon, pooled) cargada en Production y Preview.
- [ ] `BETTER_AUTH_SECRET` de 32+ caracteres en Production y Preview.
- [ ] `APP_URL` con la URL real (Vercel o dominio), sin `/` final.
- [ ] `BLOB_READ_WRITE_TOKEN` configurado (fotos de perfil).
- [ ] `SENTRY_DSN` configurado y recibiendo errores.
- [ ] `RESEND_API_KEY` y `MAIL_FROM` si el dominio ya está conectado.

## Base de datos

- [ ] Migraciones aplicadas con `pnpm db:migrate`.
- [ ] Seed del evento con `pnpm db:seed`
      (`Builder Challenge IID 2026`, cierre `2026-12-12T05:59:59Z`).
- [ ] `submissions_close_at` confirmado con ZEEK.
- [ ] Respaldo hecho antes del challenge y antes del cierre
      (ver [RESPALDO.md](RESPALDO.md)).
- [ ] Restauración probada en una rama de Neon.

## Accesos

- [ ] Primer admin creado con `pnpm seed:admin`.
- [ ] Ángeles/admin de respaldo con cuenta propia (nunca contraseñas
      compartidas).
- [ ] Jueces invitados con sus propios correos (cuando aplica el issue #32).
- [ ] `/admin` y `/jueces` devuelven 404 para participantes.

## Producto

- [ ] Registro, login y recuperación de contraseña probados en producción.
- [ ] Perfil público sin correo ni datos privados.
- [ ] Equipos: crear, unirse con código, salir, regenerar código y cupo de 6.
- [ ] Cierre: después de `submissions_close_at` no se entra ni sale de equipos.
- [ ] Galería y exportaciones verificadas (issues #26 y #33–#35).
- [ ] Probado en celular y en computadora.

## Operación

- [ ] CI en verde en `dev` y `main`.
- [ ] Despliegue de `dev` (preview) revisado por QA.
- [ ] Al menos dos personas saben desplegar y restaurar la base.
- [ ] Dominio conectado a Vercel (si ZEEK ya dio acceso).
- [ ] Monitoreo revisado el día del lanzamiento (Sentry + logs de Vercel).
