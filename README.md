# Builder Passport

Plataforma de registro, perfiles, equipos y proyectos para el Builder Challenge
de ZEEK.

- **Plan y reglas del proyecto:** [`docs/PLAN.md`](docs/PLAN.md). Es la fuente de
  verdad.
- **Instrucciones para asistentes de IA:** [`AGENTS.md`](AGENTS.md).
- **Despliegue:** [`docs/DEPLOY.md`](docs/DEPLOY.md).
- **Respaldo de la base:** [`docs/RESPALDO.md`](docs/RESPALDO.md).
- **Checklist de lanzamiento:** [`docs/LANZAMIENTO.md`](docs/LANZAMIENTO.md).
- **SEO y GEO:** [`docs/SEO.md`](docs/SEO.md).

`dev` es la rama por defecto y de pruebas. `main` es producción y solo recibe
PRs desde `dev`.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Drizzle ORM ·
PGlite en local · Postgres en Neon · Better Auth · Vercel · Sentry · Vitest.

## Diseño

El sistema visual vive en `src/app/globals.css` (tokens del plan y del brandbook)
y sigue el prototipo de `design/prototipo-ui/`. Ese prototipo es solo referencia:
no se importa desde la app. Incluye modo oscuro con la preferencia en
`localStorage` (`zeek-theme`), fuentes locales en `public/fonts/` y logos en
`public/brand/`.

## Requisitos

- Node **22** (el CI usa 22; el proyecto acepta 22, 23 y 24).
- pnpm **11** (`corepack enable` o `npm i -g pnpm`).
- Git.

## Levantar en local

```bash
git clone https://github.com/ZEEKCR/builder-passport.git
cd builder-passport
pnpm install
cp .env.example .env.local   # en Windows: Copy-Item .env.example .env.local
pnpm db:seed                 # crea el evento del challenge
pnpm dev
```

`pnpm dev` aplica las migraciones pendientes en `.data/pglite` antes de
arrancar. La app queda en <http://localhost:3000>.

**En local siempre se usa PGlite** (Postgres embebido) en `.data/pglite`.
`DATABASE_URL` se ignora fuera de producción: aunque la tengas definida, la app
no se conecta a Neon. Para empezar de cero, borrá la carpeta `.data/`.

### Variables de entorno

Todas están en [`.env.example`](.env.example). Nunca se suben valores reales.
En local alcanza con `APP_URL` y, si querés probar el correo, `RESEND_API_KEY`.
Si falta `BLOB_READ_WRITE_TOKEN`, el perfil funciona sin foto.

**No pongas `DATABASE_URL` en `.env.local`.** Esa variable es solo para
producción (Vercel) y para los comandos remotos explícitos. Si la definís en
local, la app la ignora y muestra un aviso en consola.

## Scripts

| Comando                                  | Qué hace                                                   |
| ---------------------------------------- | ---------------------------------------------------------- |
| `pnpm dev`                               | Levanta la app y aplica migraciones locales.               |
| `pnpm build` / `pnpm start`              | Build y servidor de producción.                            |
| `pnpm lint` / `pnpm lint:fix`            | ESLint.                                                    |
| `pnpm typecheck`                         | Genera tipos de rutas y corre `tsc`.                       |
| `pnpm test`                              | Vitest (unitarias y de base con PGlite).                   |
| `pnpm format`                            | Prettier.                                                  |
| `pnpm db:generate`                       | Genera una migración desde `src/lib/db/schema.ts`.         |
| `pnpm db:migrate:local`                  | Aplica migraciones en PGlite.                              |
| `pnpm db:migrate`                        | Aplica migraciones en `DATABASE_URL` (Neon).               |
| `pnpm db:seed`                           | Crea el evento en PGlite local (idempotente).              |
| `pnpm db:seed:remote`                    | Crea el evento en Neon (`DATABASE_URL`).                   |
| `pnpm db:seed:criteria`                  | Crea los criterios de calificación en PGlite.              |
| `pnpm event:close-date <fecha\|ninguna>` | Cambia `submissions_close_at`. Correlo con la app apagada. |
| `pnpm seed:admin`                        | Crea o promueve el admin de `SEED_ADMIN_EMAIL`.            |
| `pnpm seed:admin:remote`                 | Lo mismo en Neon (`DATABASE_URL`).                         |
| `pnpm db:studio`                         | Drizzle Studio.                                            |

### Migraciones

1. Cambiá `src/lib/db/schema.ts`.
2. `pnpm db:generate` (queda un `.sql` en `drizzle/`).
3. `pnpm db:migrate:local`.
4. Commiteá el `.sql` y `drizzle/meta/` en el mismo PR.

Las migraciones de producción se aplican a mano, apuntando `DATABASE_URL` a
Neon, antes de desplegar el código que las necesita:

```bash
DATABASE_URL="…" pnpm db:migrate
DATABASE_URL="…" pnpm db:seed:remote
DATABASE_URL="…" pnpm seed:admin:remote
```

Los scripts `:remote` son los únicos que tocan Neon desde una máquina local.
Sin `--remote` (o sin el script `:remote`) usan PGlite.

## Rutas y roles

| Ruta                                                                               | Quién entra                                | Regla                                                           |
| ---------------------------------------------------------------------------------- | ------------------------------------------ | --------------------------------------------------------------- |
| `/`                                                                                | Todos                                      | Info del evento.                                                |
| `/registro`, `/login`, `/recuperar`, `/restablecer/[token]`                        | Visitantes                                 | Si ya hay sesión, `/registro` y `/login` redirigen a `/perfil`. |
| `/perfil`, `/u/[username]`, `/equipo`, `/equipo/unirse/[codigo]`, `/buscar-equipo` | Participante (y admin en `/buscar-equipo`) | Sin sesión redirige a `/login`.                                 |
| `/jueces/*`                                                                        | Juez                                       | Cualquier otro rol ve **404**.                                  |
| `/admin/*`                                                                         | Admin                                      | Cualquier otro rol ve **404**.                                  |

La protección vive en el servidor, no en la interfaz:

```ts
// src/app/admin/layout.tsx
import { requireRole } from "@/lib/auth/guards";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  await requireRole("admin"); // redirige a /login o responde 404
  return children;
}
```

Para proteger una ruta nueva:

1. Si es de participante, llamá `await requireUser()` en el `page.tsx` o
   `layout.tsx`.
2. Si es por rol, usá `await requireRole("admin", "judge", ...)`.
3. En cada **server action** que modifique datos, volvé a llamar
   `requireUser()`/`requireRole()`: nunca confíes en que la página ya lo hizo.
4. Toda regla de negocio se valida de nuevo en el servidor (ver
   `src/lib/teams/service.ts` y `src/lib/profiles/service.ts`).

## Autenticación

Better Auth maneja registro, login, logout, sesiones y recuperación de
contraseña (mínimo 8 caracteres y rate limit). El handler está en
`/api/auth/[...all]` y las acciones de servidor en
`src/app/actions/auth.ts`.

- Al registrarse se crea `users` (rol `participant`), `profiles` con un
  `username` único y `consents` con `share_with_sponsors`.
- Mientras no haya dominio, el correo de recuperación se imprime en la consola
  del servidor (`sendMail` sin `RESEND_API_KEY`), para copiar el link a mano.
- Jueces y admins no pueden estar en equipos; lo valida el servicio de equipos.

## Primer admin e invitaciones

Nadie se registra como admin ni como juez. El **primer admin** se crea con un
script; los demás admins y los jueces se invitan desde el panel (tabla
`invitations`).

### `pnpm seed:admin`

1. Poné el correo en `.env.local`: `SEED_ADMIN_EMAIL="tu-correo@ejemplo.com"`.
2. Corré `pnpm seed:admin` con el servidor apagado (PGlite no acepta dos
   procesos sobre la misma base).
3. Según el caso:
   - **No existe una cuenta con ese correo:** la crea con rol `admin`, su perfil
     y una contraseña aleatoria que se imprime **una sola vez**. Guardala y
     cambiala después de entrar.
   - **Ya existe (por ejemplo, se registró como participante):** solo le cambia
     el rol a `admin` y no toca la contraseña.
   - **Ya existe y está en un equipo:** no cambia nada y sale con error, porque
     los admins no pueden estar en equipos. Sacala del equipo y volvé a correrlo.
   - **Ya era admin:** no cambia nada. Se puede correr varias veces.
4. Entrá en `/login` y después en `/admin`.

En producción: `DATABASE_URL="…" SEED_ADMIN_EMAIL="…" pnpm seed:admin:remote`.
La lógica vive en `scripts/admin.ts` y está probada en
`tests/admin/seed-admin.test.ts`.

### Tabla `invitations`

Campos del plan: `id`, `email`, `role` (`judge` o `admin`), `token` (único),
`expires_at`, `accepted_at` y `created_by` (el admin que invitó).

- El token sale de `generateInvitationToken()` (`src/lib/invitations/token.ts`):
  32 bytes aleatorios en base64url, listos para el link `/invitacion/[token]`.
- **Vence a los 7 días.** Usá `invitationExpiresAt()` al crearla; si no se manda
  `expires_at`, la base pone `now() + 7 días` igual.
- `isInvitationExpired()` dice si ya venció, con la hora del servidor.
- `accepted_at` queda en `null` hasta que la persona acepta.

La pantalla para invitar y aceptar invitaciones es el issue #32.

## Base de datos en el código

- **Consultas:** van en `src/lib/db/queries/` (`types.ts`, `teams.ts`, `projects.ts`, `judging.ts`). Usan Drizzle, sin `sql` escrito a mano, y reciben `executor: DbExecutor = db` como último parámetro.
- **Transacciones:** dentro de `db.transaction(async (tx) => …)` cada consulta recibe `tx`, nunca `db`. Con PGlite, usar `db` adentro cuelga el proceso.

  ```ts
  return db.transaction(async (tx) => {
    await lockTeam(membership.teamId, tx);
    const existing = await getProjectForTeam(membership.teamId, tx);
    // …
  });
  ```

- **Cierre del evento:** `isEventClosed(event)` (en `src/lib/events/service.ts`) es la regla única: cerrado si el estado es `closed` o si ya pasó `submissions_close_at`. `eventIsOpen()` la usa. No se compara la fecha a mano en otro lado.

## Pruebas

```bash
pnpm test
```

Cada archivo crea una base PGlite en memoria y aplica las migraciones reales de
`drizzle/`. Cubren las reglas de perfiles, equipos, autenticación, la
restricción de un equipo por evento, la tabla `invitations` y `seed:admin`.

## CI

`.github/workflows/ci.yml` corre en cada PR hacia `dev` y `main`: instala con
pnpm (con caché), lint, typecheck, tests, build y gitleaks. Un PR con errores de
lint o de tipos falla.

## Despliegue

La app se despliega en Vercel; la base es Neon. El paso a paso, las variables y
la verificación están en [`docs/DEPLOY.md`](docs/DEPLOY.md).
