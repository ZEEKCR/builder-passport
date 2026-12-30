# Documento de evaluación de pruebas · Builder Passport

**Fecha:** sábado 26 de diciembre de 2026 (hora de Costa Rica, UTC-6).
**Preparado por:** QR (Quality Robot, bot de QA, control de calidad) para Jeshua Venegas.
**Versión evaluada:** rama local `qa/local-e2e-update-2026-12-25`, commit local `d8b840d` (specs 10 y 11 ampliados), sobre `25c95d6` (PR —pull request, solicitud de cambio— #67, que incluye el #64, más la suite del #63).
**Entorno:** 100 % local, con `pnpm dev` y PGlite (base de datos local embebida). No se hizo push, no se tocó GitHub y no se modificó `docs/PLAN.md` ni `AGENTS.md`.
**Formato:** Markdown normal (no Excel), para poder pasar los datos después a la plantilla de Jeshua.

## Fuentes de los resultados

| Fuente | Qué aporta |
| --- | --- |
| `/tmp/qa14/run1.log` | Primera corrida de los 25 tests ampliados (fase abierta): 21 pasaron, 3 fallaron, 1 omitido. Las 3 fallas eran de las pruebas, no del producto (ver 2.3) |
| `/tmp/qa14/run2.log` | Corrida final de los 25 tests ampliados, **fase abierta**: 24 pasaron, 0 fallaron, 1 omitido |
| `/tmp/qa14/run-cierre.log` | Corrida de los 25 tests ampliados, **fase de cierre** (`BP_FASE_CIERRE=1`): 8 pasaron, 0 fallaron, 17 omitidos |
| `/tmp/qa14/todo.log` y `builder-passport/tests/e2e/resultados/resultados.json` | Suite completa en fase abierta (120 tests): 107 pasaron, 7 fallaron, 6 omitidos. Confirma los mismos resultados de `run2.log` para los specs 10 y 11 |
| `/tmp/qa14/typecheck.log` | `pnpm typecheck` pasó |
| `/workspace/qa-local-bp/REPORTE-QA-LOCAL-2026-12-25.md` | Regresión del 25 dic (95 E2E —end-to-end, de punta a punta—), fase de cierre del spec 07, unitarias (Vitest) 246/246, #65 141/141, #66 194/194, lint |

> **Nota sobre la fase de cierre de la suite completa:** `todo.log` termina mientras prepara la base de la fase de cierre (`set-close-date`) y no hay resultados de cierre del spec 07 del 26 dic. Por eso, para el spec 07 en fase de cierre se usa el resultado del 25 dic (4 pasaron, 1 falló por D10). La fase de cierre de los specs 10 y 11 sí está completa en `run-cierre.log`.

---

## 1. Resultado conjunto

| Grupo | Ejecutadas | Pasaron | Fallaron | Omitidas | Fuente |
| --- | ---: | ---: | ---: | ---: | --- |
| Regresión anterior, fase abierta (specs 01 a 06, 08 y 09) | 90 | 83 | 7 | 0 | `todo.log` (26 dic) |
| Regresión anterior, fase de cierre (spec 07) | 5 | 4 | 1 | 0 | Reporte 25 dic |
| **Regresión anterior, total (95 E2E distintas)** | **95** | **87** | **8** | **0** | Combinado |
| Specs 10 y 11 ampliados, fase abierta | 25 | 24 | 0 | 1 | `run2.log` y `todo.log` |
| Specs 10 y 11 ampliados, fase de cierre | 25 | 8 | 0 | 17 | `run-cierre.log` |
| **Specs 10 y 11, total (25 E2E distintas)** | **25** | **25** | **0** | **0** | Cada test pasó en la fase que le corresponde |
| **Total E2E distintas** | **120** | **112** | **8** | **0** | |
| Unitarias #67 + #63 | 246 | 246 | 0 | 0 | Reporte 25 dic |
| Unitarias #65 (copia aislada) | 141 | 141 | 0 | 0 | Reporte 25 dic |
| Unitarias #66 (copia aislada) | 194 | 194 | 0 | 0 | Reporte 25 dic |
| `pnpm typecheck` | — | Pasó | — | — | `typecheck.log` (26 dic) |
| `eslint` y `prettier` (pre-commit de los specs 10 y 11) | — | Pasaron | — | — | Salida del commit `d8b840d` |
| `pnpm lint` | — | Pasó | — | — | Reporte 25 dic |

**Lectura rápida:** las 8 fallas E2E son todas de la regresión anterior: 7 por defectos previos que siguen abiertos (D1 ×4, D2, D4, D10) y 1 por la regresión nueva **N1** (desapareció «Cerrar sesión» del encabezado). Los 25 tests ampliados de las áreas nuevas pasaron todos; ninguno falló.

> **Ejemplo:** «Omitido» no es una falla. `CP-CI-002 y CP-CI-019` del spec 10 se omite en fase abierta porque solo aplica con el evento cerrado, y en fase de cierre pasó.

---

## 2. Resultado de los 25 tests ampliados (specs 10 y 11)

### 2.1 Conteo por fase

| Fase | Total | Pasaron | Fallaron | Omitidos |
| --- | ---: | ---: | ---: | ---: |
| Abierta (`run2.log`) | 25 | 24 | 0 | 1 (`CP-CI-002 y CP-CI-019`, solo corre en cierre) |
| Cierre (`run-cierre.log`) | 25 | 8 | 0 | 17 (solo aplican con el evento abierto) |
| **Distintos** | **25** | **25** | **0** | **0** |

### 2.2 Detalle por test

| # | Spec | Prueba (ID · nombre) | Fase abierta | Fase de cierre | Resultado final | Observación registrada |
| ---: | --- | --- | --- | --- | --- | --- |
| 1 | `10` | CP-PR-002 · Participante sin equipo ve aviso para armar equipo en /proyecto | Pasó | Omitido | **Pasó** | — |
| 2 | `10` | CP-PR-003 y CP-PR-005 · Equipo con menos de 3 integrantes guarda borrador pero no puede enviar | Pasó | Omitido | **Pasó** | — |
| 3 | `10` | CP-PR-004, CP-PR-008, CP-PR-011, CP-GA-001 y CP-GA-003 · Enviar proyecto con 3 integrantes, editar enviado y visibilidad en galería antes del cierre | Pasó | Omitido | **Pasó** | — |
| 4 | `10` | CP-PR-012 · Regla 12: al bajar el equipo de 3 a 2 integrantes, el proyecto enviado vuelve a borrador | Pasó | Omitido | **Pasó** | — |
| 5 | `10` | CP-CI-002 y CP-CI-019 · Después del cierre /proyecto queda en modo lectura | Omitido | Pasó | **Pasó** | — |
| 6 | `10` | CP-PR-008 · Enviar con campos obligatorios vacíos se rechaza y no deja el proyecto enviado | Pasó | Omitido | **Pasó** | — |
| 7 | `10` | CP-PR-022 (nuevo) · Límite del nombre: 100 caracteres se guarda y 101 lo rechaza el servidor | Pasó | Omitido | **Pasó** | — |
| 8 | `10` | CP-PR-023 (nuevo) · Límite de problema y solución: 3000 caracteres se guarda y 3001 se rechaza | Pasó | Omitido | **Pasó** | — |
| 9 | `10` | CP-PR-009 y CP-PR-016 · URLs de repositorio, demo y video que no son http(s) se rechazan en el servidor | Pasó | Omitido | **Pasó** | — |
| 10 | `10` | CP-PR-005 · Publicar un borrador completo con equipo de 2 se rechaza y el proyecto sigue en borrador | Pasó | Omitido | **Pasó** | — |
| 11 | `10` | CP-PR-014 y CP-PR-021 · Un participante de otro equipo solo ve y edita el proyecto de su propio equipo | Pasó | Omitido | **Pasó** | — |
| 12 | `10` | CP-GA-002 · El detalle de un proyecto ajeno por id directo no se abre a otro participante antes del cierre | Pasó | Omitido | **Pasó** | Detalle ajeno por id directo: HTTP 404 |
| 13 | `10` | CP-GA-009 (nuevo) · Un borrador no aparece en la galería ni se abre por id a participantes de otro equipo ni a jueces | Pasó | Omitido | **Pasó** | — |
| 14 | `10` | CP-GA-005 y CP-AU-018 · Sin sesión, /proyecto, /proyectos y el detalle redirigen a /login | Pasó | Pasó | **Pasó** | — |
| 15 | `11` | CP-AU-022 · Un token de invitación inexistente o inventado muestra «El link no existe.» | Pasó | Pasó | **Pasó** | — |
| 16 | `11` | CP-AU-022 · Una invitación ya aceptada no se puede reutilizar para crear otra cuenta | Pasó | Omitido | **Pasó** | — |
| 17 | `11` | CP-AU-039 (nuevo) · Invitar con un correo inválido se rechaza | Pasó | Pasó | **Pasó** | — |
| 18 | `11` | CP-AU-040 (nuevo) · Invitar dos veces el mismo correo: se registra el comportamiento real | Pasó | Pasó | **Pasó** | aviso="Invitación creada. Copiá el link para mandarlo." mismoLink=false filas=2 → la segunda invitación al mismo correo se crea con otro link y quedan 2 filas (comportamiento por confirmar con Esteban) |
| 19 | `11` | CP-JZ-006 · Límites de la nota: 1 y 5 se guardan; 0, 6 y vacío se rechazan en el servidor | Pasó | Omitido | **Pasó** | — |
| 20 | `11` | CP-JZ-002 · Un juez no puede abrir para calificar un proyecto en borrador | Pasó | Omitido | **Pasó** | — |
| 21 | `11` | CP-AU-016 y CP-AU-015 · Un participante no entra a /jueces, a la calificación ni al panel de admin | Pasó | Pasó | **Pasó** | — |
| 22 | `11` | CP-AU-019, CP-AD-016 y CP-AD-025 · Un juez no entra al panel de admin, no cierra la calificación ni descarga CSV de admin | Pasó | Pasó | **Pasó** | — |
| 23 | `11` | CP-AU-018 · Sin sesión, /jueces y /admin/proyectos redirigen a /login | Pasó | Pasó | **Pasó** | — |
| 24 | `11` | CP-AU-020, CP-AU-022, CP-JZ-001, CP-JZ-005, CP-JZ-009, CP-AD-009, CP-AD-010, CP-AD-016 y CP-AD-017 · Flujo completo de invitación, calificación, CSV y cierre de calificación (conservar el nombre tras error: nuevo, sin caso en docs/qa) | Pasó | Omitido | **Pasó** | — |
| 25 | `11` | CP-JZ-009 · Con la calificación cerrada, el juez no puede guardar notas ni por la pantalla | Pasó | Omitido | **Pasó** | — |

### 2.3 Hallazgos en los 25 tests

- **Ningún defecto nuevo del producto.** En las corridas finales (`run2.log` y `run-cierre.log`) los 25 tests pasaron en la fase que les corresponde.
- **Primera corrida (`run1.log`, 21 pasaron, 3 fallaron, 1 omitido): las 3 fallas eran de las pruebas y se corrigieron antes de `run2.log`:**
  1. `CP-PR-009 y CP-PR-016`: la prueba esperaba «El repositorio tiene que ser un link http(s).», pero la app muestra «Repositorio tiene que ser un link http(s).». Se ajustó el texto esperado en la prueba.
  2. `CP-JZ-006`: la prueba usaba el juez de la semilla (`juez.qa`), que no tiene asignación al evento y ve la lista vacía; no encontró el link del proyecto y agotó el tiempo (150 s).
  3. `CP-JZ-009`: por la misma razón, `/jueces` no mostró ningún proyecto (0 links).
  - Corrección aplicada: las pruebas de juez crean un juez nuevo asignado al evento mediante invitación (`crearJuezAsignado`).
- **Observación `CP-AU-040` (nuevo, invitar dos veces el mismo correo):** la segunda invitación muestra «Invitación creada. Copiá el link para mandarlo.», genera un link distinto (`mismoLink=false`) y quedan 2 filas con ese correo. El plan no define si un correo duplicado debe rechazarse. ❓ Pregunta abierta para Esteban (PM, gerente de proyecto).
- **Observación `CP-GA-002`:** el detalle de un proyecto ajeno por id directo respondió **HTTP 404** y mostró «No encontramos esa página». `docs/qa/` deja por definir si debe ser 404 o 403.
- **IDs (identificadores) alineados:** los specs ya no usan `CP-INV-001/002/003`, `CP-AD-PR-001/002` ni `CP-PR-CIERRE`; usan los IDs de `docs/qa/04-casos-de-prueba/`. Los escenarios que no existen en `docs/qa/` se marcan «(nuevo)»: `CP-PR-022`, `CP-PR-023`, `CP-GA-009`, `CP-AU-039`, `CP-AU-040`, y «conservar el nombre tras error» dentro del flujo completo.

---

## 3. Resultado de la regresión anterior (95 E2E)

| Spec | Área | Pasaron | Fallaron | Fallas |
| --- | --- | ---: | ---: | --- |
| `01-permisos` | Permisos y rutas | 16 | 0 | — |
| `02-registro-login` | Registro, login y sesión | 7 | 3 | `CP-AU-005` (D2), `CP-AU-008 / CP-AU-011` (**N1**), `CP-AU-033` (D1) |
| `03-perfil` | Perfil | 11 | 0 | — |
| `04-equipos` | Equipos | 19 | 1 | `CP-EQ-026` (D4) |
| `05-admin` | Admin y CSV (valores separados por comas) | 13 | 0 | — (D3 resuelto) |
| `06-exploratorio` | Exploratorio | 4 | 0 | — |
| `07-cierre` | Cierre (fase de cierre, 25 dic) | 4 | 1 | `CP-CI-019 (2)` (D10) |
| `08-seguridad` | Seguridad por solicitud directa | 10 | 0 | — |
| `09-limites-intentos` | Límites de intentos | 3 | 3 | `EXT-D1-REG`, `EXT-D1-REC`, `EXT-D1-RES` (D1) |
| **Total** | | **87** | **8** | 7 defectos previos + 1 regresión nueva (N1) |

Los resultados por spec de la fase abierta del 26 dic (`todo.log`) coinciden con los del 25 dic.

### 3.1 Detalle caso por caso


| # | Spec | Área | Prueba (ID · nombre) | Resultado | Causa exacta si falló / observación |
| ---: | --- | --- | --- | --- | --- |
| 1 | `01` | Permisos y rutas | CP-AU-018 · Sin sesión, /perfil redirige a /login?next= | **Pasó** | — |
| 2 | `01` | Permisos y rutas | CP-AU-018 · Sin sesión, /equipo redirige a /login?next= | **Pasó** | — |
| 3 | `01` | Permisos y rutas | CP-AU-018 · Sin sesión, /buscar-equipo redirige a /login?next= | **Pasó** | — |
| 4 | `01` | Permisos y rutas | CP-AU-018 · Sin sesión, /admin redirige a /login?next= | **Pasó** | — |
| 5 | `01` | Permisos y rutas | CP-AU-018 · Sin sesión, /jueces redirige a /login?next= | **Pasó** | — |
| 6 | `01` | Permisos y rutas | CP-AU-018 · Código HTTP sin sesión: 307 a /login (servidor local) | **Pasó** | — |
| 7 | `01` | Permisos y rutas | CP-AU-015 · Participante no entra a /admin (ve 404 sin contenido del panel) | **Pasó** | HTTP 404 |
| 8 | `01` | Permisos y rutas | CP-AU-016 · Participante no entra a /jueces | **Pasó** | HTTP 404 |
| 9 | `01` | Permisos y rutas | CP-AD-001 · Solo el admin entra al panel | **Pasó** | — |
| 10 | `01` | Permisos y rutas | CP-PF-016 · Perfil público sin sesión redirige a login | **Pasó** | — |
| 11 | `01` | Permisos y rutas | CP-PF-017 · username inexistente muestra 404 con código 404 | **Pasó** | HTTP 404 |
| 12 | `01` | Permisos y rutas | CP-AU-034 · Después del login vuelvo a la ruta interna pedida | **Pasó** | — |
| 13 | `01` | Permisos y rutas | CP-AU-034 · Redirección abierta bloqueada: next=//example.com | **Pasó** | — |
| 14 | `01` | Permisos y rutas | CP-AU-034 · Redirección abierta bloqueada: next=/\example.com | **Pasó** | — |
| 15 | `01` | Permisos y rutas | CP-AU-034 · Redirección abierta bloqueada: next=https://example.com | **Pasó** | — |
| 16 | `01` | Permisos y rutas | CP-AU-034 · Redirección abierta bloqueada: next=%2F%2Fexample.com | **Pasó** | — |
| 17 | `02` | Registro, login y sesión | CP-AU-001 · Registro válido con consentimiento crea cuenta y abre /perfil | **Pasó** | — |
| 18 | `02` | Registro, login y sesión | CP-AU-002 · Contraseña de 7 caracteres rechazada con mensaje y sin crear la cuenta | **Pasó** | — |
| 19 | `02` | Registro, login y sesión | CP-AU-003 · Contraseña de exactamente 8 caracteres aceptada y sirve para entrar | **Pasó** | — |
| 20 | `02` | Registro, login y sesión | CP-AU-005 · Correo duplicado rechazado sin crear cuenta | **Falló** | D2: no aparece «Ya existe una cuenta con ese correo» (mensaje en inglés, defecto previo) |
| 21 | `02` | Registro, login y sesión | CP-AU-006 · Registro sin marcar el consentimiento (se registra lo observado, PA-02) | **Pasó** | Termina en /perfil · cuenta creada: sí · consentimiento sin marcar |
| 22 | `02` | Registro, login y sesión | CP-AU-008 / CP-AU-011 · Login válido, logout, y la cookie vieja ya no sirve | **Falló** | N1 (regresión nueva del #64): no existe el botón «Cerrar sesión» en el encabezado; la prueba agota el tiempo (90 s) esperando hacer clic en él |
| 23 | `02` | Registro, login y sesión | CP-AU-009 · Login con contraseña incorrecta | **Pasó** | — |
| 24 | `02` | Registro, login y sesión | CP-AU-010 · Límite de intentos en la API de Better Auth: el 6.º en 60 s da 429 y luego entra | **Pasó** | códigos: 401,401,401,401,401,429 |
| 25 | `02` | Registro, login y sesión | CP-AU-033 · Límite de intentos desde el formulario de /login (6.º intento bloqueado) | **Falló** | D1: no aparece «Demasiados intentos. Esperá un minuto y volvé a intentar.» en el 6.º intento desde el formulario |
| 26 | `02` | Registro, login y sesión | CP-AU-035 · Recuperar contraseña no revela si el correo tiene cuenta | **Pasó** | — |
| 27 | `03` | Perfil | CP-PF-001 · Editar perfil con datos válidos | **Pasó** | — |
| 28 | `03` | Perfil | CP-PF-002 · Bio de exactamente 280 caracteres se guarda | **Pasó** | — |
| 29 | `03` | Perfil | CP-PF-003 · Bio de 281 caracteres rechazada (pantalla y servidor) | **Pasó** | — |
| 30 | `03` | Perfil | CP-PF-004 · username repetido rechazado | **Pasó** | — |
| 31 | `03` | Perfil | CP-PF-006 · URL de link inválida (validada en servidor) | **Pasó** | — |
| 32 | `03` | Perfil | CP-PF-007 · Link con esquema peligroso (javascript:) rechazado | **Pasó** | — |
| 33 | `03` | Perfil | CP-PF-013 · Sin token de Blob el perfil funciona sin foto | **Pasó** | — |
| 34 | `03` | Perfil | CP-PF-014 / CP-PF-015 · Perfil público de otra persona sin correo (ni en las respuestas de red) | **Pasó** | — |
| 35 | `03` | Perfil | CP-PF-018 · Retirar y volver a aceptar el consentimiento | **Pasó** | — |
| 36 | `03` | Perfil | CP-PF-020 · Activar y desactivar «busco equipo» | **Pasó** | — |
| 37 | `03` | Perfil | CP-PF-022 · Código en la bio se muestra como texto (no se ejecuta) | **Pasó** | — |
| 38 | `04` | Equipos | CP-EQ-032 · /equipo sin equipo ofrece crear o unirme | **Pasó** | — |
| 39 | `04` | Equipos | CP-EQ-001 / CP-EQ-003 · Crear equipo: quien crea es lead; 11 códigos de 8 caracteres, únicos y sin 0, 1, I, O | **Pasó** | — |
| 40 | `04` | Equipos | CP-EQ-004 · Unirse con código válido | **Pasó** | — |
| 41 | `04` | Equipos | CP-EQ-005 · Unirse con el link /equipo/unirse/[código] | **Pasó** | — |
| 42 | `04` | Equipos | CP-EQ-026 · El código vale en minúsculas y con espacios alrededor | **Falló** | D4: con espacios alrededor no entró (el campo corta a 8 caracteres) |
| 43 | `04` | Equipos | CP-EQ-023 · Indicador de integrantes (4 de 6) | **Pasó** | — |
| 44 | `04` | Equipos | CP-EQ-006 · Código inexistente o de largo incorrecto | **Pasó** | — |
| 45 | `04` | Equipos | CP-EQ-007 · No se puede estar en dos equipos | **Pasó** | el botón aparece y el rechazo llega al hacer clic |
| 46 | `04` | Equipos | CP-EQ-008 · Equipo lleno: la 7.ª persona no entra (dos intentos, mensaje exacto) | **Pasó** | — |
| 47 | `04` | Equipos | CP-EQ-009 · Equipo de 5: la 6.ª persona sí entra | **Pasó** | — |
| 48 | `04` | Equipos | CP-EQ-010 · Dos personas toman el último cupo a la vez (3 rondas) | **Pasó** | ronda 1: entraron 1; ronda 2: entraron 1; ronda 3: entraron 1 |
| 49 | `04` | Equipos | CP-EQ-016 · El lead saca a un miembro | **Pasó** | — |
| 50 | `04` | Equipos | CP-EQ-015 · Solo el lead ve «Sacar del equipo» y «Regenerar código» | **Pasó** | — |
| 51 | `04` | Equipos | CP-EQ-014 · El lead regenera el código y el viejo deja de servir | **Pasó** | — |
| 52 | `04` | Equipos | CP-EQ-011 · Salir siendo member | **Pasó** | — |
| 53 | `04` | Equipos | CP-EQ-012 · Sale el lead: el rol pasa al miembro más antiguo | **Pasó** | — |
| 54 | `04` | Equipos | CP-EQ-013 · Sale la última persona: el equipo queda archivado | **Pasó** | — |
| 55 | `04` | Equipos | CP-EQ-020 · /buscar-equipo lista solo a quienes buscan y filtra por habilidad | **Pasó** | — |
| 56 | `04` | Equipos | CP-EQ-021 · Quién ve /buscar-equipo: el juez no | **Pasó** | HTTP 404 en http://localhost:3000/buscar-equipo |
| 57 | `04` | Equipos | CP-EQ-017 · El juez no crea ni se une a equipos | **Pasó** | HTTP 404 en http://localhost:3000/equipo |
| 58 | `05` | Admin y exportaciones CSV | CP-AD-002 · Totales del inicio del admin coinciden con las listas | **Pasó** | Administración Panel de admin 87 Participantes 17 Equipos 0 Proyectos enviados 1 Jueces Builder Challenge IID 2026 Estado: Abierto Cierre: Fecha por confirmar → Participantes Buscá personas, corregí s |
| 59 | `05` | Admin y exportaciones CSV | CP-AD-003 / CP-AD-020 · Búsqueda de participantes (con y sin resultados) | **Pasó** | — |
| 60 | `05` | Admin y exportaciones CSV | CP-AD-011 / CP-AD-012 · CSV de participantes: nombre con fecha, UTF-8 con BOM y columnas | **Pasó** | participantes-2026-12-26.csv |
| 61 | `05` | Admin y exportaciones CSV | CP-AD-013 · CSV de equipos: columnas | **Pasó** | equipo,integrantes,cantidad,estado del proyecto |
| 62 | `05` | Admin y exportaciones CSV | CP-AD-014 · Filtro «solo con consentimiento» | **Pasó** | — |
| 63 | `05` | Admin y exportaciones CSV | CP-AD-015 · Fórmulas en el CSV quedan como texto (=1+1) | **Pasó** | '=1+1,formula@zeek-qa.test,formula,,,Testing,,,Sí |
| 64 | `05` | Admin y exportaciones CSV | CP-AD-016 · Exportar sin ser admin (solicitud directa): no salen datos y responde 404 | **Pasó** | HTTP 404  |
| 65 | `05` | Admin y exportaciones CSV | CP-AD-004 · Editar datos básicos de un participante | **Pasó** | — |
| 66 | `05` | Admin y exportaciones CSV | CP-AD-030 · La edición del admin aplica las mismas validaciones (usuario inválido) | **Pasó** | — |
| 67 | `05` | Admin y exportaciones CSV | CP-AD-005 / CP-AD-033 / CP-AU-012 / CP-AU-013 / CP-AU-014 · Link de recuperación del admin: sirve una vez | **Pasó** | — |
| 68 | `05` | Admin y exportaciones CSV | CP-AD-007 · No se puede asignar a un equipo lleno (selector y solicitud forzada) | **Pasó** | Asignar a… \| Equipo Cinco QA (5/6) \| Equipo Códigos QA (1/6) \| Equipo qamy4so0q015 (2/6) \| Equipo qamy4so0q018 (2/6) \| Equipo qamy4so0q021 (2/6) \| Equipo qamy4sp97811 (1/6) \| Equipo qamy4sp9782 (4/6) \| Equipo qamy4sp97828 (5/6) \| Equipo qamy4sp97836 (2/6) \| Equipo qamy4sp97840 (2/6) \| Equipo qamy4sp |
| 69 | `05` | Admin y exportaciones CSV | CP-AD-006 · Asignar a alguien que busca equipo a un equipo con cupo | **Pasó** | — |
| 70 | `05` | Admin y exportaciones CSV | CP-AD-008 · Mover a una persona a otro equipo (respeta cupo) | **Pasó** | — |
| 71 | `06` | Exploratorio | EXP-01 · Errores de consola en páginas públicas y privadas | **Pasó** | 0 errores de consola |
| 72 | `06` | Exploratorio | EXP-02 · Ruta inexistente responde 404 | **Pasó** | — |
| 73 | `06` | Exploratorio | CP-AU-030 (parcial) · Sin scroll horizontal a 360 px en acceso | **Pasó** | — |
| 74 | `06` | Exploratorio | EXP-03 · Modo oscuro se mantiene al recargar | **Pasó** | — |
| 75 | `07` | Cierre (fase de cierre) | CP-CI-009 · Entrar a un equipo después del cierre | **Pasó** | Omitido en fase abierta; resultado de la fase de cierre del 25 dic |
| 76 | `07` | Cierre (fase de cierre) | CP-CI-010 / CP-CI-011 · Solo lectura en pantalla: sin salir, sacar ni regenerar | **Pasó** | Omitido en fase abierta; resultado de la fase de cierre del 25 dic |
| 77 | `07` | Cierre (fase de cierre) | CP-CI-010 / CP-CI-011 (servidor) · Salir, sacar, regenerar y unirse por solicitud directa se rechazan | **Pasó** | Omitido en fase abierta; resultado de la fase de cierre del 25 dic |
| 78 | `07` | Cierre (fase de cierre) | CP-CI-019 · El aviso de cierre aparece en la pantalla del equipo | **Pasó** | Omitido en fase abierta; resultado de la fase de cierre del 25 dic |
| 79 | `07` | Cierre (fase de cierre) | CP-CI-019 (2) · El aviso de cierre también se entiende al abrir un link de invitación | **Falló** | D10: el link de invitación `/equipo/unirse/[codigo]` no avisa que el evento cerró (fase de cierre, 25 dic) |
| 80 | `08` | Seguridad por solicitud directa | CP-AU-004 · El servidor rechaza una contraseña corta (solicitud directa) | **Pasó** | 7 caracteres → HTTP 400 |
| 81 | `08` | Seguridad por solicitud directa | CP-AU-007 · No se puede crear una cuenta admin ni juez al registrarse | **Pasó** | role=admin → HTTP 200; /admin: HTTP 404; /jueces: HTTP 404; role=judge → HTTP 200; /admin: HTTP 404; /jueces: HTTP 404 |
| 82 | `08` | Seguridad por solicitud directa | CP-AU-017 · Un participante no puede usar operaciones de admin (exportar y asignar equipo) | **Pasó** | asignar como participante → HTTP 404 |
| 83 | `08` | Seguridad por solicitud directa | CP-PF-005 · Dos registros simultáneos con el mismo username | **Pasó** | destinos: /perfil y /perfil · usernames finales: qa_carrera_my4sp97881 y qa_carrera_my4sp97881_8479 (pedido: qa_carrera_my4sp97881) |
| 84 | `08` | Seguridad por solicitud directa | CP-PF-009 · No se puede editar el perfil de otra persona (solicitud directa) | **Pasó** | HTTP 200 |
| 85 | `08` | Seguridad por solicitud directa | CP-PF-019 · No se puede cambiar el consentimiento de otra persona (solicitud directa) | **Pasó** | HTTP 200 |
| 86 | `08` | Seguridad por solicitud directa | CP-EQ-022 · Crear equipo o unirse sin sesión: rechazado y sin cambios | **Pasó** | sin sesión: crear HTTP 200, unirse HTTP 200 |
| 87 | `08` | Seguridad por solicitud directa | CP-AD-029 · Un participante no puede editar el perfil de otra persona con la acción de admin | **Pasó** | como participante → HTTP 404; control como admin → HTTP 200 |
| 88 | `08` | Seguridad por solicitud directa | CP-AD-032 · Un participante no puede generar el link de recuperación de otra persona | **Pasó** | como participante → HTTP 404 |
| 89 | `08` | Seguridad por solicitud directa | PREP-CI · Captura de acciones de equipo para la fase de cierre | **Pasó** | — |
| 90 | `09` | Límites de intentos | EXT-D1-REG · Control: la API de registro bloquea el 6.º intento por minuto | **Pasó** | códigos: 200,200,200,200,200,429 |
| 91 | `09` | Límites de intentos | EXT-D1-REG · Formulario de registro: 6 registros desde la misma IP | **Falló** | D1: formulario: ok ×6 · la API después de 6 envíos del formulario respondió HTTP 200 (no aplicó el límite) |
| 92 | `09` | Límites de intentos | EXT-D1-REC · Control: la API de recuperación bloquea el 4.º pedido por minuto | **Pasó** | códigos: 200,200,200,429 |
| 93 | `09` | Límites de intentos | EXT-D1-REC · Formulario de recuperación: 4 pedidos desde la misma IP | **Falló** | D1: después de 4 pedidos por el formulario, la API respondió HTTP 200 en vez de 429 |
| 94 | `09` | Límites de intentos | EXT-D1-RES · Control: la API de restablecer bloquea tras el límite general (20/min) | **Pasó** | códigos: 400,400,400,400,400,400,400,400,400,400,400,400,400,400,400,400,400,400,400,400,429,429,429,429 |
| 95 | `09` | Límites de intentos | EXT-D1-RES · Formulario de restablecer: 24 envíos con token falso desde la misma IP | **Falló** | D1: envíos del formulario con «Demasiados intentos»: 0/24 · API después: HTTP 400 |

---

## 4. Pruebas unitarias y estáticas (respaldo)

| Grupo | Resultado | Fuente |
| --- | --- | --- |
| Unitarias (Vitest) en #67 + #63 | 246/246 pasaron (19 archivos) | Reporte 25 dic |
| Unitarias del #65 (foto y accesibilidad, copia aislada) | 141/141 pasaron (15 archivos). Las 3 pruebas nuevas de `photo-upload.test.ts` revisan texto del código, no suben una foto real | Reporte 25 dic |
| Unitarias del #66 (CSV, copia aislada) | 194/194 pasaron (17 archivos) | Reporte 25 dic |
| `pnpm typecheck` | Pasó | `/tmp/qa14/typecheck.log` |
| `eslint --fix` y `prettier --write` | Pasaron sobre los 2 specs en el pre-commit | Commit `d8b840d` |
| `pnpm lint` | Pasó | Reporte 25 dic |

No se volvieron a correr las unitarias el 26 dic; se reportan los resultados del 25 dic.

---

## 5. Resumen por área

| Área | Qué se ejecutó | Resultado | Pendiente |
| --- | --- | --- | --- |
| Permisos y rutas | 16 E2E | 16 pasaron | D5 (HTTP 200 en producción) no se ve con `pnpm dev` |
| Registro, login y sesión | 10 E2E | 7 pasaron, 3 fallaron | D2, D1 y **N1** |
| Perfil | 11 E2E | 11 pasaron | Foto real (#65) sin E2E |
| Equipos | 20 E2E | 19 pasaron, 1 falló | D4 |
| Admin y CSV | 13 E2E | 13 pasaron | Cambios del #66 sin E2E |
| Exploratorio | 4 E2E | 4 pasaron | — |
| Cierre | 5 E2E | 4 pasaron, 1 falló | D10 |
| Seguridad | 10 E2E | 10 pasaron | — |
| Límites de intentos | 6 E2E | 3 pasaron, 3 fallaron | D1 |
| **Proyectos y galería (spec 10)** | 14 E2E | **14 pasaron** | Galería en fase de cierre (`CP-GA-004`), celular y teclado (`CP-PR-018`, `CP-GA-008`) |
| **Invitaciones, jueces y admin (spec 11)** | 11 E2E | **11 pasaron** | Invitación vencida (`CP-AU-021`), notas de otro juez (`CP-JZ-010`), CSV del #66 |

## 6. Conclusión

- La ampliación cumplió su objetivo: los specs 10 y 11 pasaron de 6 a **25 tests**, con negativos (campos vacíos, URLs que no son http(s), tokens inventados o usados, correo inválido), valores límite (nombre 100/101, textos 3000/3001, notas 0, 1, 5, 6 y vacío) y permisos por rol (participante, juez, otro equipo, sin sesión). **25/25 pasaron**, sin defectos nuevos del producto.
- Sigue el bloqueo antes de fusionar: **N1** (botón «Cerrar sesión») y los defectos previos D1, D2, D4 y D10.
- Quedan por confirmar con Esteban: el comportamiento de la invitación duplicada (`CP-AU-040`) y si el detalle ajeno debe responder 404 o 403 (`CP-GA-002`, observado 404).
