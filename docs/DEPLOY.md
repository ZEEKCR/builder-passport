# Despliegue en Vercel y Neon (#8)

Pasos para publicar Builder Passport con la URL gratis de Vercel mientras el
dominio no esté conectado.

## 1. Base de datos en Neon

1. Crear un proyecto en [Neon](https://console.neon.tech) llamado
   `builder-passport` con la región más cercana (us-east-1 o us-west-2).
2. Copiar la **connection string pooled** (con `-pooler` en el host) y guardarla
   como `DATABASE_URL`. Debe incluir `?sslmode=require`.
3. Aplicar las migraciones desde una máquina con acceso:

   ```bash
   DATABASE_URL="postgres://…-pooler…/neondb?sslmode=require" pnpm db:migrate
   DATABASE_URL="postgres://…-pooler…/neondb?sslmode=require" pnpm db:seed:remote
   ```

4. Crear el primer admin:

   ```bash
   DATABASE_URL="…" SEED_ADMIN_EMAIL="admin@zeek.cr" pnpm seed:admin:remote
   ```

   El script imprime una contraseña temporal. Guardarla y cambiarla al entrar.

> En PowerShell: `$env:DATABASE_URL="…"; pnpm db:migrate`.
> En local no definas `DATABASE_URL`: la app usa PGlite y los scripts sin
> `:remote` también.

## 2. Proyecto en Vercel

1. Importar `ZEEKCR/builder-passport` en Vercel.
2. Framework: **Next.js**. Node: **22.x**. Build: `pnpm build`. Install:
   `pnpm install --frozen-lockfile`.
3. Producción: rama **`main`**. Preview: **`dev`** y las ramas de trabajo.
4. Cargar las variables en **Production** y **Preview** (y Development si se
   usa):

   | Variable                                    | Obligatoria         | Nota                                                                                 |
   | ------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------ |
   | `DATABASE_URL`                              | Sí                  | Connection string pooled de Neon.                                                    |
   | `BETTER_AUTH_SECRET`                        | Sí                  | 32+ caracteres: `openssl rand -base64 32`.                                           |
   | `APP_URL`                                   | Sí                  | URL de producción de Vercel, sin `/` final.                                          |
   | `RESEND_API_KEY`                            | Cuando haya dominio | Sin ella el correo se imprime en consola.                                            |
   | `MAIL_FROM`                                 | Con Resend          | Ej. `Builder Passport <no-reply@tabletapcr.com>`.                                    |
   | `BLOB_READ_WRITE_TOKEN`                     | Recomendada         | Vercel → Storage → Blob. Sin token no hay fotos.                                     |
   | `SENTRY_DSN`                                | Recomendada         | Project DSN de Sentry.                                                               |
   | `SEED_ADMIN_EMAIL`                          | Solo para el script | No hace falta en Vercel.                                                             |
   | `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Opcional            | Habilita “Continuar con Google”. Redirect URI: `<APP_URL>/api/auth/callback/google`. |

5. Deploy. La primera URL será algo como
   `https://builder-passport-xxxx.vercel.app`; copiarla en `APP_URL` y
   redeployar.

## 3. Verificación

- [ ] `https://<url>/` muestra el evento y la fecha de cierre.
- [ ] `/registro` crea la cuenta y lleva a `/perfil`.
- [ ] Con una cuenta de participante, `/admin` responde **404**.
- [ ] `pnpm seed:admin` creó el admin y puede entrar a `/admin`.
- [ ] `/login` y la recuperación de contraseña funcionan (el link se ve en los
      logs de Vercel si no hay Resend).
- [ ] Sentry recibe un error de prueba (`Sentry.captureException`).
- [ ] El despliegue de `dev` (preview) está actualizado.

## 4. Dominio (cuando ZEEK lo confirme)

1. Agregar el dominio en Vercel → Settings → Domains y seguir los registros DNS.
2. Actualizar `APP_URL` al dominio final y redeployar.
3. Configurar Resend con el dominio y verificar el remitente de `MAIL_FROM`.

Ver también [RESPALDO.md](RESPALDO.md) y [LANZAMIENTO.md](LANZAMIENTO.md).
