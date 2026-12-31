# Pruebas E2E del Builder Passport (Playwright)

Pruebas de punta a punta (E2E: se abre el navegador y se usa la app como una persona real) de las áreas que ya existen en `dev`: registro, login, permisos, perfil, equipos, panel de admin, exportación y cierre.

- Los **casos de prueba** (lo que se espera) están en [`docs/qa/04-casos-de-prueba`](../../docs/qa/04-casos-de-prueba/README.md).
- Los **resultados** de la última corrida están en [`docs/qa/08-reportes-y-evaluaciones`](../../docs/qa/08-reportes-y-evaluaciones/README.md).

Es un paquete aparte (`tests/e2e/package.json`), para no tocar el `package.json` ni el lockfile del repo.

## Reglas

- Solo corre en **local** (`http://localhost:3000`). Si `BP_BASE_URL` apunta a otro lado, la configuración se detiene. Nunca crea cuentas en el preview ni en producción.
- La base es **local** y con **datos ficticios fijos**: un Postgres en `127.0.0.1:54329` con la compilación de producción (`MODO=prod`, por defecto), o PGlite (`.data/`) con `MODO=dev`. `seed-qa.ts --pg` rechaza cualquier `DATABASE_URL` que no sea localhost.
- **Independencia:** las pruebas que cambian datos crean sus propias personas y equipos (`fixtures/test.ts` → `nueva()`, `fixtures/flows.ts`) con correos únicos por corrida (`unico()`). Las personas de la semilla solo se leen.
- Cada contexto del navegador usa una IP ficticia distinta (`X-Forwarded-For`), porque Better Auth limita 5 intentos por minuto por IP; así los casos no se bloquean entre sí.

## Datos fijos

Archivo: [`test-data/datos-qa.json`](test-data/datos-qa.json). Todos los datos son ficticios y usan el dominio `@zeek-qa.test` (reservado, nunca entrega correo).

- **23 personas:** 1 admin, 1 juez y 21 participantes. La contraseña de prueba común está en el mismo archivo.
- **2 equipos:**

| Equipo          | Código     | Integrantes |
| --------------- | ---------- | ----------- |
| Equipo Lleno QA | `QAFULL66` | 6           |
| Equipo Cinco QA | `QACNCX55` | 5           |

## Preparar la base (semilla y reinicio)

- `test-data/seed-qa.ts` carga los datos fijos. Lo llaman los scripts; no hace falta correrlo a mano.
- `scripts/reset-db.sh` deja la base **PGlite** en el estado fijo (borra `.data/`, migra y siembra). Uso, con el servidor apagado: `bash tests/e2e/scripts/reset-db.sh`.
- `scripts/correr-todo.sh` crea desde cero un **Postgres local** en `127.0.0.1:54329`, migra y siembra antes de cada fase.
- Antes de correr, `.env.local` **no** debe tener `DATABASE_URL` (los scripts se detienen si la encuentran).

## Entorno

| Elemento      | Valor                                                       |
| ------------- | ----------------------------------------------------------- |
| Node.js       | 22 a 24 (según `engines` del repo)                          |
| pnpm          | 11.17.0 (repo) · npm para este paquete                      |
| Playwright    | 1.57 con Chromium (`Desktop Chrome`, 1280 × 720)            |
| Base          | Postgres 17 local (`MODO=prod`) o PGlite (`MODO=dev`)       |
| Idioma y zona | `es-CR`, `America/Costa_Rica`                               |
| Ejecución     | 1 worker, sin reintentos; trazas y capturas siempre activas |

## Cómo correrlas

Desde la **raíz del repo**:

```bash
pnpm install                                     # dependencias del repo
cp .env.example .env.local                       # sin DATABASE_URL
cd tests/e2e && npm install && npx playwright install chromium && cd ../..
# Postgres 17 local: paquete postgresql-17 (Debian/Ubuntu)

bash tests/e2e/scripts/correr-todo.sh            # suite completa: build de producción + Postgres local, fase 1 y fase 2
MODO=dev bash tests/e2e/scripts/correr-todo.sh   # con pnpm dev y PGlite
```

**Suite completa:** `correr-todo.sh` corre la **fase 1** (evento abierto: specs 01 a 06 y 08 a 11), cambia la fecha de cierre a una fecha pasada y corre la **fase 2**.

**Suite de cierre sola** (con la app ya levantada y el evento cerrado):

```bash
cd tests/e2e && BP_FASE_CIERRE=1 npx playwright test specs/07-cierre.spec.ts
```

Para depurar una spec: `SPECS="specs/08-seguridad.spec.ts" NOBUILD=1 LIMPIAR=0 bash tests/e2e/scripts/correr-todo.sh`.

Los resultados quedan en `tests/e2e/resultados/` (no se sube al repo; está en `.gitignore`). Reporte HTML: `cd tests/e2e && npm run report`.

## Specs, áreas y entorno

| Spec                                                                                 | Área                                              | Rol o sesión                           | Fase             |
| ------------------------------------------------------------------------------------ | ------------------------------------------------- | -------------------------------------- | ---------------- |
| [`01-permisos.spec.ts`](specs/01-permisos.spec.ts)                                   | AU, PF, EQ, AD · permisos y rutas                 | Sin sesión, participante, juez y admin | 1 (abierto)      |
| [`02-registro-login.spec.ts`](specs/02-registro-login.spec.ts)                       | AU · registro, login, recuperación                | Sin sesión y participante nuevo        | 1                |
| [`03-perfil.spec.ts`](specs/03-perfil.spec.ts)                                       | PF · perfil, consentimiento, «busco equipo»       | Participante                           | 1                |
| [`04-equipos.spec.ts`](specs/04-equipos.spec.ts)                                     | EQ · crear, unirse, salir, lead, código           | Participante y juez                    | 1                |
| [`05-admin.spec.ts`](specs/05-admin.spec.ts)                                         | AD · panel, participantes, equipos, CSV           | Admin                                  | 1                |
| [`06-exploratorio.spec.ts`](specs/06-exploratorio.spec.ts)                           | Exploratorio · consola, 404, modo oscuro, 360 px  | Sin sesión y participante              | 1                |
| [`07-cierre.spec.ts`](specs/07-cierre.spec.ts)                                       | CI · cierre de envíos                             | Participante (equipo lleno y con cupo) | 2 (cerrado)      |
| [`08-seguridad.spec.ts`](specs/08-seguridad.spec.ts)                                 | AU, PF, EQ, AD · solicitudes directas al servidor | Sin sesión, participante y admin       | 1                |
| [`09-limites-intentos.spec.ts`](specs/09-limites-intentos.spec.ts)                   | AU · límite de intentos en formularios (D1)       | Sin sesión                             | 1                |
| [`10-proyectos-galeria.spec.ts`](specs/10-proyectos-galeria.spec.ts)                 | PR, GA, CI · proyectos y galería                  | Participante, juez                     | 1; cierre aparte |
| [`11-invitaciones-jueces-admin.spec.ts`](specs/11-invitaciones-jueces-admin.spec.ts) | AU, JZ, AD · invitaciones, jueces y admin         | Admin, juez y participante             | 1; cierre aparte |

## Estructura

| Carpeta o archivo                            | Qué tiene                                                                              |
| -------------------------------------------- | -------------------------------------------------------------------------------------- |
| `playwright.config.ts`                       | Configuración (1 worker, trazas y capturas siempre, salida en `resultados/`).          |
| `fixtures/datos.ts`                          | Datos fijos y `unico()` (correos nuevos por corrida).                                  |
| `fixtures/test.ts`                           | `sesionComo(usuario)` (semilla, solo lectura), `nueva()` (persona nueva), `anonimo()`. |
| `fixtures/flows.ts` y `fixtures/acciones.ts` | Armar equipos; capturar y repetir solicitudes directas al servidor.                    |
| `pages/`                                     | Page objects: login, registro, perfil y equipo.                                        |
| `specs/01` a `specs/11`                      | Las pruebas. El título empieza con el ID del caso.                                     |
| `test-data/`                                 | Datos ficticios fijos y el script que los siembra.                                     |
| `scripts/`                                   | `reset-db.sh` y `correr-todo.sh`.                                                      |
