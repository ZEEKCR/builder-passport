# Estándares QA, glosario y mejoras del área de QA

- **Fecha:** 2026-12-30
- **Autor:** Jeshua Venegas (`Jeshua130`)
- **Issue:** — · **PR:** por asignar

## Qué se hizo

- `docs/qa/07-documentos/` pasa a `docs/qa/07-estandares-qa/` y recibe el plan de pruebas oficial, versión 1.0.
- En `docs/qa/08-reportes-y-evaluaciones/` se actualizó el registro de bugs y se agregó `REGISTRO-EJECUCION-PRUEBAS-2026-12-25-al-26.md`. Se conserva `DOCUMENTO-EJECUCION-PRUEBAS-2026-12-26.md`.
- `docs/qa/06-posibles-mejoras/` pasa a `docs/qa/06-mejoras/`, con «Por revisar» e «Implementadas». M14 quedó implementada por el PR #86.
- `docs/qa/01-glosario/` pasa a 6 archivos: se completaron los 4 existentes y se agregaron `terminos-tecnicos-del-stack.md` y `terminos-por-confirmar.md`.

## Revisión del PR #90

Revisión de solo lectura del PR (pull request, solicitud de cambio) #90, «fix: correcciones del QA local y rate limit compartido», de Diego Díaz (`Ddm140207`), de `fix/qa-local-seguimiento` hacia `dev`. Commit revisado: `80b4a1c`. No se corrieron pruebas, no se comentó en GitHub y no se aprobó. Esa revisión fue solo de lectura; después se corrieron las pruebas de confirmación y regresión, que se resumen más abajo.

- **Estado:** abierto, sin fusionar, sin revisiones registradas. GitHub lo marca fusionable (`mergeable: true`) pero bloqueado (`blocked`), porque falta la aprobación de un revisor. Revisores pedidos: `Psybre` y `KaMendez04`. La base es `dev` en `d9935b0`, y una fusión de prueba local con `git merge-tree` no muestra conflictos.
- **CI (integración continua):** el workflow CI terminó en `success`. El despliegue de Vercel también terminó bien. Los resultados locales que declara la descripción (90/90 en fase abierta, 5/5 en fase de cierre, 261 pruebas de Vitest) no se volvieron a correr aquí.
- **Qué cambia:** 7 archivos, +127/−2.
  - `src/lib/auth/config.ts`: el contador del límite de intentos pasa a un almacenamiento en `globalThis`, compartido dentro del mismo proceso, y se conecta como `customStorage` de Better Auth. Los límites no cambian: 5 por minuto en inicio de sesión y registro, 3 por minuto en recuperación, 20 por minuto en general.
  - `src/app/actions/auth.ts`: si el correo ya existe, el aviso de arriba pasa a ser «Revisá los campos marcados.» y el mensaje específico queda solo junto al campo Correo.
  - `src/components/forms/auth-forms.tsx`: en el login, el error anterior se oculta mientras el envío está pendiente.
  - `tests/auth/http-rate-limit.test.ts`: agrega una prueba de que dos instancias de auth comparten el límite y la segunda recibe 429.
  - `.prettierignore` y `eslint.config.mjs`: ignoran `tests/e2e/resultados`.
  - `docs/avances/2026-12-29-Ddm140207-qa-local-fixes.md`: avance nuevo, que cita los issues #69, #70 y #74.
- **Lo que no cambia:** `src/proxy.ts` es igual en `dev` y en el PR #90. El PR no toca los códigos 307/404 de las rutas protegidas (D5, #74), aunque su avance cite #74.
- **Coherencia con la descripción:** el diff coincide con lo descrito: límite compartido en `globalThis`, correo duplicado y mensaje viejo del login. La descripción dice que, al fusionar este PR, el PR #89 hacia `main` incluye estos cambios automáticamente. Eso es coherente con que #89 sale de `dev`, pero no se verificó el contenido de #89.
- **Coherencia con el registro de bugs:** el registro dice que D1 (#69) se corrigió dentro del #64 y que el #90 le da seguimiento. El #90 no cambia los valores del límite; hace que el contador sea uno solo entre las server actions y `/api/auth/*`. El registro mantiene los bugs como abiertos hasta que QA (control de calidad) repita los casos en el despliegue de `dev`, así que este PR no cierra D1 por sí solo.
- **Riesgos y observaciones:**
  - 🔮 Supuesto: el contador en `globalThis` vive en la memoria de un proceso. Si producción corre en varias instancias, cada una tendría su propio contador, y un reinicio lo borra.
  - Mientras el login está pendiente se oculta el mensaje, pero el campo sigue marcado con `aria-invalid` del error anterior.
  - La prueba nueva usa dos instancias creadas en el mismo proceso; no demuestra por sí sola que en el despliegue los bundles separados compartan el contador. ❓ Pregunta abierta: confirmarlo con la repetición de QA de `EXT-D1-REC` y de los demás casos de D1.
- **Historial:** el PR #79, respaldo de QA, se cerró sin fusionar porque su contenido quedó en el #64.

## Confirmación y regresión sobre el PR #90

Detalle en el [registro de pruebas de confirmación y regresión del 30 de diciembre de 2026](../qa/08-reportes-y-evaluaciones/REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). Se probó el commit `80b4a1c` del PR (pull request, solicitud de cambio) #90, en local, con compilación de producción (`pnpm build` + `pnpm start`), Postgres 17 local y Chromium de Playwright. No se usó el preview de Vercel ni Neon.

- **Confirmación de los 11 bugs:** 10 ya no se reproducen (N1, N2, D1, D2, D4, D5, D6, D8, D10 y D11). D7 quedó corregido en parte: la tarjeta del pasaporte de `/perfil` ya parte la bio sin espacios, pero el perfil público `/u/[username]` todavía desborda. Esa parte se separó como bug nuevo **N4** (severidad Baja, prioridad P4), con issue en GitHub pendiente de crear.
- **Regresión:** 127 pruebas pasaron, 0 fallaron y 24 se omitieron porque solo aplican a la otra fase (se corrieron en su fase). Incluye los specs 10 y 11, tomados de la rama local `qa/local-e2e-update-2026-12-25` (commit `d8b840d`).
- **Otras verificaciones:** `pnpm lint` pasó, `pnpm typecheck` pasó, Vitest 261/261 y `pnpm build` terminó bien.
- **Preparación:** `tests/e2e/scripts/correr-todo.sh` no cargaba los 5 criterios de calificación, y sin ellos fallaban 3 pruebas del spec 11. Este PR agrega la carga de criterios (`db:seed:criteria` en modo dev y `db:seed:criteria:remote` en modo producción).
- **Observaciones que no son regresiones:** `CP-GA-002` no muestra datos del proyecto ajeno, pero respondió HTTP 200 (el 26 dic fue 404). `CP-AU-040` crea 2 invitaciones con links distintos al invitar dos veces el mismo correo. Las dos siguen pendientes de decisión de Esteban (PM, gerente de proyecto).
- **Registro de bugs:** actualizado con esos estados y con la ficha de N4.
- **Matriz de resultados:** se agregaron las columnas «Corrida 3 (25-26 dic, PR #64/#67)» y «Corrida 4 (30 dic, PR #90 80b4a1c)», y las filas de los casos nuevos `CP-PR-022`, `CP-PR-023`, `CP-GA-009`, `CP-AU-039` y `CP-AU-040`.
- ❓ Casos nuevos pendientes de documentar en 04: `CP-PR-022`, `CP-PR-023`, `CP-GA-009`, `CP-AU-039` y `CP-AU-040` todavía no están en `docs/qa/04-casos-de-prueba/`.

## Respuesta a Diego sobre el PR #90

Hola, Diego (`Ddm140207`):

Revisamos el PR #90 y salió bien. Corrimos en local las pruebas de confirmación de los 11 bugs y la regresión completa, y confirmaron las correcciones: 10 bugs quedaron corregidos y D7 quedó corregido en `/perfil` (el perfil público se separó como bug nuevo N4, severidad Baja, prioridad P4). La regresión dio 127 pruebas pasadas y 0 fallidas, Vitest pasó 261/261 y el build terminó bien.

Quedan dos notas abiertas: `CP-GA-002` responde HTTP 200 en vez de 404 en el detalle de un proyecto ajeno, y el script de preparación no cargaba los criterios de calificación (eso queda corregido en este PR).

¡Gracias por las correcciones!

Jeshua

## Decisiones tomadas

- Los criterios de salida siguen en borrador y no se suben hasta tener la respuesta de Esteban (PM, gerente de proyecto).
