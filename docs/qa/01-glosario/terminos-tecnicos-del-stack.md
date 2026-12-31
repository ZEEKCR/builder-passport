# Términos técnicos del stack

> Stack (conjunto de tecnologías del proyecto) del Builder Passport, **solo con lo que el repo usa de verdad**. El plan prohíbe cambiar el stack (PLAN L29). Cada término dice qué es, para qué le sirve a QA (Quality Assurance, aseguramiento de la calidad) y la documentación oficial.

> **Aclaración importante:** el proyecto **no usa Supabase**. La base es Postgres en Neon (producción) y PGlite (local); la autenticación es Better Auth. "Supabase" solo aparece en el código como una habilidad que una persona puede elegir para su perfil (`src/lib/profiles/stack.ts`).

**Versión revisada:** `package.json` del commit `07db48a` (4-dic-2026): Next.js 16.5.0, React 19.3.1, Tailwind 4.3.3, Drizzle 0.45, Better Auth 1.7, Vitest 5.1, pnpm 11.17, Node 22 a 24.

Volver al índice: [índice del glosario](README.md)

---

## Aplicación web

### Next.js

- **Qué es:** framework (marco de trabajo) de React para aplicaciones web con páginas que se generan en el servidor. El proyecto usa Next.js 16 con App Router.
- **Para QA:** las reglas del plan se validan en el servidor de Next.js; por eso los casos de nivel API (Application Programming Interface, interfaz de programación) existen.

> **Ejemplo:** `src/app/admin/layout.tsx` llama a `requireRole("admin")` antes de mostrar cualquier pantalla de `/admin`.

- **Fuente:** PLAN L77; README.md ("Rutas y roles"); https://nextjs.org/docs/app.
- **Relacionados:** [App Router](#app-router), [Server action](#server-action), [React](#react)

### App Router

- **Qué es:** forma de Next.js de organizar las rutas por carpetas dentro de `src/app/`. Cada carpeta es una ruta; `page.tsx` es la pantalla y `layout.tsx` la envoltura común.
- **Para QA:** la lista de carpetas de `src/app/` es un inventario rápido de las pantallas que existen, para compararlo con "Pantallas" del plan.

> **Ejemplo:** la carpeta `src/app/equipo/unirse/[codigo]/` es la ruta `/equipo/unirse/[código]`.

- **Fuente:** https://nextjs.org/docs/app; PLAN L171–193.
- **Relacionados:** [Ruta dinámica](#ruta-dinámica), [Layout](#layout)

### Ruta dinámica

- **Qué es:** ruta con una parte variable entre corchetes, por ejemplo `[username]`, `[id]`, `[token]` o `[codigo]`.
- **Para QA:** cada parte variable pide casos con valores válidos, inexistentes y de otra persona.

> **Ejemplo:** `/u/no-existe` (username inexistente) y `/proyectos/[id inventado]` son casos del borrador.

- **Fuente:** https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes; Borrador.
- **Relacionados:** [App Router](#app-router), [Partición de equivalencia](terminos-qa-y-pruebas.md#partición-de-equivalencia)

### Layout

- **Qué es:** archivo `layout.tsx` que envuelve todas las páginas de una carpeta. En este proyecto ahí se protege por rol.
- **Para QA:** si la protección está en el layout, todas las subrutas deben dar 404 al rol equivocado; un caso por subruta lo confirma.

> **Ejemplo:** `/admin/exportar` hereda la protección de `src/app/admin/layout.tsx`.

- **Fuente:** https://nextjs.org/docs/app/api-reference/file-conventions/layout; README.md.
- **Relacionados:** [Protección de rutas](#protección-de-rutas)

### Server action

- **Qué es:** función que corre en el servidor y que la pantalla llama al enviar un formulario (archivos con `"use server"`). En este proyecto, los cambios de datos (perfil, equipo, registro) pasan por server actions.
- **Para QA:** el README pide que **cada** server action vuelva a revisar sesión y rol; QA lo prueba llamando la acción sin pasar por la pantalla (prueba de API).

> **Ejemplo:** `src/app/equipo/actions.ts` tiene las acciones de equipo; una solicitud directa con la sesión de un juez para unirse a un equipo debe rechazarse.

- **Fuente:** README.md ("Rutas y roles", punto 3); https://nextjs.org/docs/app/getting-started/mutating-data; https://nextjs.org/docs/app/api-reference/directives/use-server.
- **Relacionados:** [Prueba de API](terminos-qa-y-pruebas.md#prueba-de-api), [Protección de rutas](#protección-de-rutas)

### Protección de rutas

- **Qué es:** revisión de sesión y rol en el servidor. `requireUser()` manda a `/login` si no hay sesión; `requireRole(...)` responde 404 si el rol no coincide ("para no revelar que la ruta existe").
- **Para QA:** es la base de la matriz de acceso y de los casos `CP-AU-015` a `CP-AU-019`.

> **Ejemplo:** Ana (participante) abre `/jueces` → `requireRole("judge")` → 404.

- **Fuente:** PLAN L127; README.md; `src/lib/auth/guards.ts`; https://nextjs.org/docs/app/api-reference/functions/not-found.
- **Relacionados:** [Matriz de acceso por ruta](roles-y-usuarios.md#matriz-de-acceso-por-ruta), [Código 404](#código-404)

### Código 404

- **Qué es:** código HTTP (HyperText Transfer Protocol, protocolo de transferencia de hipertexto) que significa "no encontrado".
- **Para QA:** el plan lo pide para un rol que entra a una ruta que no le toca. Para solicitudes directas rechazadas el código está pendiente de confirmar con Esteban (PM, gerente de proyecto).

> **Ejemplo:** el participante que abre `/admin` debe ver la página "no encontrado", no un error 500 ni el panel.

- **Fuente:** PLAN L127; https://developer.mozilla.org/es/docs/Web/HTTP/Status.
- **Relacionados:** [Protección de rutas](#protección-de-rutas)

### React

- **Qué es:** biblioteca para construir interfaces con componentes. Versión 19.
- **Para QA:** los componentes de la interfaz (botones, formularios) son lo que Playwright toca.

> **Ejemplo:** `src/components/passport-card.tsx` es el componente de la tarjeta del pasaporte.

- **Fuente:** PLAN L77; https://react.dev/.
- **Relacionados:** [Next.js](#nextjs)

### TypeScript

- **Qué es:** JavaScript con tipos. Lo usan la aplicación y, a futuro, las pruebas de Playwright.
- **Para QA:** `pnpm typecheck` revisa los tipos en el CI (Continuous Integration, integración continua); un PR (pull request, solicitud de cambios) con errores de tipos falla.

> **Ejemplo:** si un test de Playwright llama una función con un dato del tipo equivocado, el typecheck lo detecta antes de correrlo.

- **Fuente:** PLAN L77; README.md ("CI"); https://www.typescriptlang.org/docs/.
- **Relacionados:** [Integración continua](#integración-continua)

### Tailwind CSS

- **Qué es:** herramienta de estilos con clases utilitarias. Versión 4. Los colores son variables CSS (Cascading Style Sheets, hojas de estilo en cascada) en `src/app/globals.css`.
- **Para QA:** útil para revisar contraste y modo oscuro; los colores de la paleta ZEEK están en el plan.

> **Ejemplo:** el violeta `#6335ED` sobre blanco `#F7F7F7` se revisa con una herramienta de contraste para el nivel AA (de las pautas WCAG, Web Content Accessibility Guidelines).

- **Fuente:** PLAN L78, L212–213; README.md ("Diseño"); https://tailwindcss.com/docs.
- **Relacionados:** [Modo oscuro](terminos-proyecto-zeek.md#modo-oscuro)

### Zod

- **Qué es:** biblioteca para validar datos (formato, largo, tipo). Está en las dependencias y se usa en las acciones de autenticación y perfil.
- **Para QA:** las reglas de largo y formato que el plan no fija pueden estar ya escritas en Zod; QA las anota como pregunta, no como regla.

> **Ejemplo:** si Zod rechaza una URL (dirección web) sin `https`, QA pregunta a Esteban si eso es lo que quiere.

- **Fuente:** `package.json`; `src/app/actions/auth.ts`; https://zod.dev/.
- **Relacionados:** [Reglas que el código ya fijó y el plan no](terminos-por-confirmar.md#reglas-que-el-código-ya-fijó-y-el-plan-no)

### localStorage

- **Qué es:** espacio del navegador donde una página guarda datos pequeños. Aquí guarda la preferencia de tema con la clave `zeek-theme`.
- **Para QA:** para probar el modo oscuro hay que limpiar o fijar esa clave entre pruebas.

> **Ejemplo:** con `zeek-theme` = "dark", al recargar la página debe seguir en modo oscuro.

- **Fuente:** README.md ("Diseño").
- **Relacionados:** [Modo oscuro](terminos-proyecto-zeek.md#modo-oscuro)

---

## Datos

### Postgres

- **Qué es:** PostgreSQL, base de datos relacional (tablas con filas y columnas, unidas por llaves).
- **Para QA:** las reglas de unicidad (correo, `username`, código de invitación, un equipo por evento) pueden estar también en la base; las pruebas de concurrencia las ponen a prueba.

> **Ejemplo:** el índice único de `teams.invite_code` impide dos equipos con el mismo código.

- **Fuente:** PLAN L79; `src/lib/db/schema.ts`.
- **Relacionados:** [Neon](#neon), [PGlite](#pglite)

### Neon

- **Qué es:** servicio de Postgres en la nube. Es la base de **producción**.
- **Para QA:** nunca se prueba contra Neon de producción con datos reales; los scripts `:remote` son los únicos que la tocan desde una máquina local.

> **Ejemplo:** `pnpm db:seed:remote` crea el evento en Neon; QA no lo corre.

- **Fuente:** PLAN L79; README.md ("Migraciones"); docs/DEPLOY.md; https://neon.com/docs/introduction.
- **Relacionados:** [Variables de entorno](#variables-de-entorno), [Respaldo de la base](terminos-proyecto-zeek.md#respaldo-de-la-base)

### PGlite

- **Qué es:** Postgres embebido (corre dentro del mismo proceso, sin servidor aparte). En local siempre se usa PGlite en `.data/pglite`; las pruebas de Vitest crean una base PGlite en memoria con las migraciones reales.
- **Para QA:** permite levantar el proyecto en local sin tocar producción; para empezar de cero se borra `.data/`.

> **Ejemplo:** QA corre `pnpm db:seed` y `pnpm dev` en su computadora y prueba el registro sin riesgo.

- **Fuente:** PLAN L79; README.md ("Levantar en local", "Pruebas"); https://pglite.dev/docs/.
- **Relacionados:** [Vitest](#vitest), [Entorno de prueba](terminos-qa-y-pruebas.md#entorno-de-prueba)

### Drizzle ORM

- **Qué es:** ORM (Object-Relational Mapping, mapeo objeto-relacional): define las tablas en TypeScript (`src/lib/db/schema.ts`) y genera las consultas. `drizzle-kit` genera y aplica las migraciones.
- **Para QA:** `schema.ts` sirve para comparar nombres de tablas y campos con el plan.

> **Ejemplo:** comparando `schema.ts` con PLAN L101 se encontró que el código agregó `experience_level` y `dev_badge`).

- **Fuente:** PLAN L80; README.md ("Migraciones"); https://orm.drizzle.team/docs/overview.
- **Relacionados:** [Migración](#migración)

### Migración

- **Qué es:** archivo `.sql` en `drizzle/` que cambia la estructura de la base (crear tabla, agregar columna). Se genera con `pnpm db:generate` y se aplica con `pnpm db:migrate:local` (local) o `pnpm db:migrate` (Neon).
- **Para QA:** cada migración nueva es una pista de qué cambió en el modelo de datos.

> **Ejemplo:** `drizzle/0003_cierre-opcional.sql` hizo que `submissions_close_at` acepte vacío (PR #52).

- **Fuente:** README.md ("Migraciones"); https://orm.drizzle.team/docs/migrations; `docs/avances/2026-12-04-Psybre-cierre-configurable.md`.
- **Relacionados:** [Drizzle ORM](#drizzle-orm), [Cierre sin fecha en el código](terminos-por-confirmar.md#cierre-sin-fecha-en-el-código)

### timestamptz

- **Qué es:** tipo de dato de Postgres para fecha y hora con zona horaria. El plan pide guardar todo en UTC (Coordinated Universal Time, tiempo universal coordinado) y mostrarlo en hora de Costa Rica (`America/Costa_Rica`, UTC−6, sin horario de verano).
- **Para QA:** los casos de cierre deben comprobar la conversión.

> **Ejemplo:** cierre el 11-dic a las 23:59 de Costa Rica = `2026-12-12 05:59 UTC` en la base.

- **Fuente:** PLAN L92, L103; Borrador §5; https://www.iana.org/time-zones.
- **Relacionados:** [Cierre](terminos-proyecto-zeek.md#cierre), [Siglas técnicas y web](abreviaturas-y-siglas.md#siglas-técnicas-y-web)

### Script de seed

- **Qué es:** script que carga datos iniciales. `pnpm db:seed` crea el evento (idempotente); `pnpm seed:admin` crea o promueve el primer admin con `SEED_ADMIN_EMAIL`; `pnpm event:close-date` pone o quita la fecha de cierre. Las versiones `:remote` hacen lo mismo en Neon.
- **Para QA:** sirven para preparar datos de prueba en local y para los casos de idempotencia.

> **Ejemplo:** `pnpm event:close-date 2026-12-20` en local permite probar el cierre con una fecha concreta.

- **Fuente:** PLAN L123; README.md ("Scripts"); `package.json`; `.env.example`.
- **Relacionados:** [Idempotencia](terminos-qa-y-pruebas.md#idempotencia), [Primer admin](terminos-proyecto-zeek.md#primer-admin)

### Token

- **Qué es:** texto aleatorio y único que funciona como llave de un solo propósito.
- **Para QA:** hay tokens en `/restablecer/[token]` (recuperar contraseña) y en `/invitacion/[token]` (invitaciones, vencen a los 7 días). Probar vencido, usado, inexistente y de otra persona.

> **Ejemplo:** el código actual dice que el link de recuperación "vence en 1 hora y se puede usar una sola vez"; el plan no lo dice, así que sigue pendiente de confirmar con Esteban (PM, gerente de proyecto).

- **Fuente:** PLAN L107, L180–181; `src/lib/auth/config.ts`; Borrador.
- **Relacionados:** [Invitación](terminos-proyecto-zeek.md#invitación)

---

## Servicios

### Better Auth

- **Qué es:** biblioteca de autenticación: registro, login, logout, sesiones y recuperación de contraseña, con correo y contraseña. Crea sus propias tablas de sesión, cuentas y verificación. El handler está en `/api/auth/[...all]`.
- **Para QA:** define la contraseña mínima de 8 caracteres y el límite de intentos (rate limit).

> **Ejemplo:** CP-AU-010 falla la contraseña varias veces seguidas para ver el límite; el número exacto está pendiente de confirmar con Esteban.

- **Fuente:** PLAN L81, L100, L126; README.md ("Autenticación"); https://www.better-auth.com/docs/authentication/email-password.
- **Relacionados:** [Rate limit](#rate-limit), [Sesión](#sesión)

### Rate limit

- **Qué es:** límite de cuántas solicitudes se aceptan en un tiempo; protege contra adivinar contraseñas.
- **Para QA:** el plan solo dice "el que trae Better Auth"; el valor está pendiente de confirmar con Esteban (PM, Project Manager o gerente de proyecto). En las pruebas de Vitest se desactiva para no chocar entre casos.

> **Ejemplo:** después de muchos intentos fallidos seguidos, el login debe responder "demasiados intentos" en vez de seguir probando contraseñas.

- **Fuente:** PLAN L126; https://www.better-auth.com/docs/concepts/rate-limit; `src/lib/auth/config.ts`.
- **Relacionados:** [Better Auth](#better-auth)

### Sesión

- **Qué es:** el estado de "estar con la cuenta abierta", guardado en una cookie (archivo pequeño del navegador) y en las tablas de sesión de Better Auth.
- **Para QA:** cuánto dura y si se puede cerrar en todos los dispositivos está pendiente de confirmar con Esteban (PM, gerente de proyecto). Playwright puede guardar una sesión para no iniciar sesión en cada caso.

> **Ejemplo:** después de cerrar sesión, abrir `/perfil` debe mandar a `/login`.

- **Fuente:** https://www.better-auth.com/docs/concepts/session-management; Borrador.
- **Relacionados:** [Fixture](#fixture)

### Resend

- **Qué es:** servicio para enviar correos (plan gratis), cuando el dominio esté conectado. Sin `RESEND_API_KEY`, el correo se imprime en la consola del servidor.
- **Para QA:** mientras no haya dominio, los links se prueban con "Copiar link" o desde la consola en local.

> **Ejemplo:** en local, el link de recuperación aparece en la terminal donde corre `pnpm dev`.

- **Fuente:** PLAN L82, L128; README.md ("Autenticación"); https://resend.com/docs/introduction.
- **Relacionados:** [Dominio](terminos-proyecto-zeek.md#dominio), [Copiar link](terminos-proyecto-zeek.md#copiar-link)

### Vercel

- **Qué es:** servicio de hosting (donde vive la aplicación). `main` se publica en producción y `dev` en un despliegue de prueba.
- **Para QA:** el preview de `dev` es el entorno principal de pruebas.

> **Ejemplo:** al unirse un PR a `dev`, Vercel actualiza el despliegue de prueba y QA vuelve a correr la regresión.

- **Fuente:** PLAN L84, L270–271, L284; https://vercel.com/docs/deployments/environments.
- **Relacionados:** [Despliegue de prueba](#despliegue-de-prueba), [Producción](#producción)

### Despliegue de prueba

- **Qué es:** "preview" de Vercel: una copia publicada de la aplicación para revisar antes de producción. En este proyecto, la de la rama `dev`.
- **Para QA:** aquí van las pruebas destructivas, las fechas simuladas y la prueba de carga (#40). La "Definición de terminado" exige revisar cada tarea en el preview.

> **Ejemplo:** CP-AU-032 (150 personas con k6) se corre contra el preview, nunca contra producción.

- **Fuente:** PLAN L271, L305; #40; https://vercel.com/docs/deployments/environments.
- **Relacionados:** [Entorno de prueba](terminos-qa-y-pruebas.md#entorno-de-prueba), [Producción](#producción)

### Producción

- **Qué es:** la versión real que usan los participantes: la rama `main`, publicada por Vercel, con la base en Neon.
- **Para QA:** solo la prueba final (#41), con cuentas de prueba que luego se borran o marcan.

> **Ejemplo:** en #41 QA se registra con una cuenta de prueba, recorre todo y al final la marca para borrarla.

- **Fuente:** PLAN L270; #41.
- **Relacionados:** [Rama dev y rama main](#rama-dev-y-rama-main)

### Vercel Blob

- **Qué es:** almacenamiento de archivos de Vercel. Aquí **solo** para fotos de perfil (máx. 2 MB o megabytes; JPG, PNG o WebP, formatos de imagen). Necesita `BLOB_READ_WRITE_TOKEN`.
- **Para QA:** si falta el token, el perfil debe funcionar sin foto (caso de robustez).

> **Ejemplo:** en local sin token, `/perfil` carga y guarda la bio aunque no permita subir foto.

- **Fuente:** PLAN L83, L112; README.md; https://vercel.com/docs/vercel-blob.
- **Relacionados:** [Foto de perfil](terminos-proyecto-zeek.md#foto-de-perfil)

### Sentry

- **Qué es:** servicio que registra errores de la aplicación en producción (plan gratis). Usa `SENTRY_DSN`.
- **Para QA:** al reportar un defecto en producción, se puede pedir a Diego el error registrado en Sentry como evidencia.

> **Ejemplo:** un error 500 al exportar el CSV (archivo de valores separados por comas) debería aparecer en Sentry con la hora del fallo.

- **Fuente:** PLAN L85, L90; https://docs.sentry.io/platforms/javascript/guides/nextjs/.
- **Relacionados:** [Reporte de defecto](terminos-qa-y-pruebas.md#reporte-de-defecto)

---

## Pruebas y calidad de código

### Playwright

- **Qué es:** herramienta para automatizar pruebas de punta a punta en navegadores reales (Chromium, Firefox y WebKit). Es la herramienta oficial del plan para E2E (End to End, de punta a punta) y la responsabilidad de Jeshua.
- **Para QA:** #37 pide "Playwright configurado y corriendo en el CI". ⚠️ Al 4-dic-2026 **todavía no está instalado** en el repo (no aparece en `package.json` ni hay carpeta de pruebas E2E): configurarlo es parte de #37.

> **Ejemplo:** un test abre `/login`, llena correo y contraseña, presiona "Entrar" y comprueba que llega a `/perfil`.

- **Fuente:** PLAN L86, L239; #37; `package.json`; https://playwright.dev/docs/intro.
- **Relacionados:** [Locator](#locator), [Aserción](#aserción), [Fixture](#fixture), [Trace Viewer](#trace-viewer), [Prueba de punta a punta](terminos-qa-y-pruebas.md#prueba-de-punta-a-punta)

### Locator

- **Qué es:** en Playwright, la forma de encontrar un elemento de la página. La documentación recomienda buscar por rol y nombre visible (`getByRole`), por etiqueta (`getByLabel`) o por texto, antes que por clases CSS.
- **Para QA:** buscar por etiqueta también comprueba accesibilidad: si un campo no tiene etiqueta, el locator no lo encuentra.

> **Ejemplo:** `page.getByLabel("Correo")` encuentra el campo de correo de `/registro` solo si tiene su etiqueta.

- **Fuente:** https://playwright.dev/docs/locators.
- **Relacionados:** [Accesibilidad](terminos-qa-y-pruebas.md#accesibilidad)

### Aserción

- **Qué es:** comprobación automática del resultado esperado. En Playwright se escribe con `expect(...)`, que reintenta hasta que se cumple o se acaba el tiempo.
- **Para QA:** cada "Entonces" de un criterio de aceptación se vuelve una o más aserciones.

> **Ejemplo:** `await expect(page).toHaveURL(/\/perfil/)` traduce "Entonces llego a mi perfil".

- **Fuente:** https://playwright.dev/docs/test-assertions.
- **Relacionados:** [Resultado esperado](terminos-qa-y-pruebas.md#resultado-esperado)

### Fixture

- **Qué es:** en Playwright, algo que se prepara antes de cada prueba y se le entrega listo (una página, una sesión, datos).
- **Para QA:** útil para tener "una sesión de participante", "una de juez" y "una de admin" sin repetir el login.

> **Ejemplo:** una fixture `adminPage` entrega una página ya con sesión de admin para los casos `CP-AD`.

- **Fuente:** https://playwright.dev/docs/test-fixtures.
- **Relacionados:** [Sesión](#sesión), [Precondición](terminos-qa-y-pruebas.md#precondición)

### Trace Viewer

- **Qué es:** herramienta de Playwright que guarda un registro paso a paso de la prueba (capturas, red, consola) para revisarla después.
- **Para QA:** sirve como evidencia en un reporte de defecto.

> **Ejemplo:** se adjunta la traza de un caso que falló en el CI para que Diego vea exactamente en qué paso falló.

- **Fuente:** https://playwright.dev/docs/trace-viewer.
- **Relacionados:** [Reporte de defecto](terminos-qa-y-pruebas.md#reporte-de-defecto)

### Vitest

- **Qué es:** herramienta de pruebas unitarias y de base de datos (con PGlite). Se corre con `pnpm test`.
- **Para QA:** las escribe desarrollo; QA las lee para saber qué reglas ya tienen prueba.

> **Ejemplo:** `tests/teams/service.test.ts` cubre la restricción de un equipo por evento.

- **Fuente:** PLAN L86; README.md ("Pruebas"); https://vitest.dev/guide/.
- **Relacionados:** [Prueba unitaria](terminos-qa-y-pruebas.md#prueba-unitaria)

### k6

- **Qué es:** herramienta de Grafana para pruebas de carga y rendimiento; simula usuarios virtuales con scripts en JavaScript.
- **Para QA:** es la herramienta que pide #40. No está en el plan como parte del stack de la aplicación; solo la usa QA.

> **Ejemplo:** un script de k6 con 150 usuarios virtuales que abren `/` y se registran.

- **Fuente:** #40; https://grafana.com/docs/k6/latest/.
- **Relacionados:** [Prueba de carga](terminos-qa-y-pruebas.md#prueba-de-carga)

### Integración continua

- **Qué es:** CI (Continuous Integration): revisión automática en cada PR. Aquí es GitHub Actions (`.github/workflows/ci.yml`): instala con pnpm, corre lint, typecheck, tests y build, más gitleaks. Corre en PR y push hacia `dev` y `main`.
- **Para QA:** cuando Playwright esté configurado, sus pruebas también deben correr aquí (#37).

> **Ejemplo:** un PR con un error de lint queda en rojo y no se puede unir.

- **Fuente:** PLAN L87, L303, L327; README.md ("CI"); https://docs.github.com/es/actions/about-github-actions/understanding-github-actions.
- **Relacionados:** [Siglas que significan dos cosas](abreviaturas-y-siglas.md#siglas-que-significan-dos-cosas), [gitleaks](#gitleaks)

### ESLint y Prettier

- **Qué son:** ESLint revisa el código buscando errores y malas prácticas (`pnpm lint`); Prettier lo formatea igual para todos (`pnpm format`).

> **Ejemplo:** un test de Playwright con una variable sin usar hace fallar `pnpm lint`.

- **Fuente:** PLAN L87; README.md ("Scripts"); https://eslint.org/docs/latest/; https://prettier.io/docs/.
- **Relacionados:** [Integración continua](#integración-continua)

### Husky y commitlint

- **Qué son:** Husky corre revisiones antes de cada commit; commitlint exige el formato de commits convencionales (`feat: ...`, `fix: ...`, `chore: ...`, `docs: ...`).

> **Ejemplo:** un commit llamado "cambios" se rechaza; "test: agregar E2E de registro" pasa.

- **Fuente:** PLAN L87, L280; https://typicode.github.io/husky/; https://commitlint.js.org/; https://www.conventionalcommits.org/es/v1.0.0/.
- **Relacionados:** [Rama dev y rama main](#rama-dev-y-rama-main)

### gitleaks

- **Qué es:** herramienta que busca secretos (claves, contraseñas, tokens) en el código y en el historial de Git. Corre en el CI.
- **Para QA:** CP-AU-031 confirma que está activo.

> **Ejemplo:** si alguien sube un `BETTER_AUTH_SECRET` real, gitleaks pone el CI en rojo.

- **Fuente:** PLAN L87; README.md ("CI"); https://github.com/gitleaks/gitleaks.
- **Relacionados:** [Variables de entorno](#variables-de-entorno)

### pnpm

- **Qué es:** gestor de paquetes de Node (versión 11). Todos los comandos del proyecto empiezan con `pnpm`.

> **Ejemplo:** `pnpm install` instala; `pnpm dev` levanta en local; `pnpm test` corre Vitest.

- **Fuente:** PLAN L88; AGENTS.md ("Comandos"); https://pnpm.io/.
- **Relacionados:** [Script de seed](#script-de-seed)

---

## Repositorio y configuración

### Rama dev y rama main

- **Qué es:** `dev` es la rama por defecto y de pruebas; `main` es producción y solo recibe PR desde `dev`. Las ramas de trabajo salen de `dev` (por ejemplo `feature/12-perfil`). Nadie sube directo a ninguna de las dos.
- **Para QA:** Jeshua prueba el despliegue de `dev` antes de unir cada PR de `dev` hacia `main`.

> **Ejemplo:** el PR "Builder Passport V1.1.0" (#50) se unió a `dev`, no a `main`.

- **Fuente:** PLAN L268–274; AGENTS.md ("Ramas").
- **Relacionados:** [Pull request](#pull-request), [Despliegue de prueba](#despliegue-de-prueba)

### Pull request

- **Qué es:** PR: solicitud para unir los cambios de una rama a otra; se revisa y se aprueba antes de unirse. Lleva `Closes #12` para cerrar el issue y su entrada en `docs/avances/`.
- **Para QA:** el trabajo de QA de #36 a #41 también entra por PR. QR (Quality Robot, el asistente de QA de Jeshua) no abre PR reales: solo prepara borradores locales.

> **Ejemplo:** "PR #52" cambió el cierre para que pueda estar vacío.

- **Fuente:** PLAN L19, L279–285; AGENTS.md; https://docs.github.com/es/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests.
- **Relacionados:** [Siglas que significan dos cosas](abreviaturas-y-siglas.md#siglas-que-significan-dos-cosas), [Issue](#issue)

### Issue

- **Qué es:** tarea o reporte en GitHub, con número (#36), etiquetas y criterios de aceptación. Las etiquetas del repo incluyen `qa`, `bug`, `backend`, `frontend`, `devops`, `diseño`, `base-de-datos`, `comodín`, `accessibility`, `blocked` y `prioridad-alta`.
- **Para QA:** los issues de QA son #36 a #41; los defectos se abren como issues con la etiqueta `bug`.

> **Ejemplo:** #40 "Prueba de carga" tiene la etiqueta `qa` y depende de #8.

- **Fuente:** PLAN L239; issues #36–#41; etiquetas del repo (consultadas el 5-dic-2026).
- **Relacionados:** [Tablero del proyecto](terminos-proyecto-zeek.md#tablero-del-proyecto)

### Variables de entorno

- **Qué es:** valores de configuración que no se escriben en el código: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `APP_URL`, `RESEND_API_KEY`, `MAIL_FROM`, `BLOB_READ_WRITE_TOKEN`, `SENTRY_DSN`, `SEED_ADMIN_EMAIL` (plan) y, en el código, también `EVENT_CLOSE_AT`, `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET`. Se documentan en `.env.example`, sin valores reales.
- **Para QA:** nunca se ponen claves reales en reportes ni en pruebas; en local no se define `DATABASE_URL` (la app la ignora y usa PGlite).

> **Ejemplo:** CP-AU-031 revisa que `.env.example` tenga solo nombres de variables vacías.

- **Fuente:** PLAN L90–91; README.md ("Variables de entorno"); `.env.example`; AGENTS.md ("Reglas").
- **Relacionados:** [gitleaks](#gitleaks), [Login con Google](terminos-por-confirmar.md#login-con-google)
