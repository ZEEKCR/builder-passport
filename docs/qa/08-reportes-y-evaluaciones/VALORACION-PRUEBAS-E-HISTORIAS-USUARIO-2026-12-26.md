# Valoración de pruebas e historias de usuario · Builder Passport

**Fecha:** sábado 26 de diciembre de 2026 (hora de Costa Rica, UTC-6).
**Preparado por:** QR (Quality Robot, bot de QA, control de calidad) para Jeshua Venegas (QA) y para la revisión posterior de Software Searcher contra ISTQB (International Software Testing Qualifications Board, junta internacional de certificación en pruebas de software).
**Versión analizada:** copia local en la rama \`qa/local-e2e-update-2026-12-25\` (commit \`25c95d6\`; actualizado el 26 dic con el commit local \`d8b840d\`, que amplía los specs 10 y 11 a 25 tests E2E), armada desde el PR (pull request, solicitud de cambio) #67 (que incluye el #64) más la documentación y suite E2E (end-to-end, de punta a punta) del PR #63. Los PR #65 y #66 se revisaron aparte, en copias aisladas, según el reporte del 25 dic.
**Actualización del 26 dic:** se agregaron los resultados de los 25 tests E2E ampliados (fase abierta y fase de cierre, logs en \`/tmp/qa14/\`), la alineación de IDs con \`docs/qa/\` y los escenarios de fallo e imprevistos en las historias de usuario.
**Modo de trabajo:** solo lectura sobre el repo y los reportes previos. No se hizo push, no se modificó GitHub, no se crearon issues ni PR y no se tocó ningún archivo existente.

## Fuentes usadas

| # | Fuente | Qué se tomó |
| --- | --- | --- |
| 1 | \`/workspace/qa-local-bp/REPORTE-QA-LOCAL-2026-12-25.md\` | Resultados de la corrida local del 25 dic, estado de D1 a D11, defectos nuevos N1 a N3 |
| 2 | \`/workspace/qa-local-bp/BORRADOR-ISSUES-2026-12-25.md\` | Detalle de defectos nuevos y previos que siguen abiertos |
| 3 | \`builder-passport/docs/PLAN.md\` | Reglas de negocio, roles, pantallas, exportación, accesibilidad y decisiones pendientes |
| 4 | \`builder-passport/docs/qa/\` | Requisitos, 46 historias de usuario del MVP (producto mínimo viable), 195 casos de prueba del MVP + 40 de propuesta futura, trazabilidad y resultados de la corrida 2 (8 dic) |
| 5 | \`builder-passport/tests/e2e/specs/01…11\` y \`builder-passport/tests/\` | Qué cubre cada spec E2E y qué cubren las pruebas unitarias (Vitest) |
| 6 | \`builder-passport/src/app/\` | Rutas reales existentes |
| 7 | Ramas locales \`origin/cursor/photo-upload-a11y-20-24d6\` (#65) y \`origin/fix/cambios-secundarios-csv\` (#66) | Cambios y pruebas unitarias propias de cada PR |

**Etiquetas usadas:** \`🔮 Supuesto\` = dato asumido que no está en el plan ni confirmado en el código. \`❓ Pregunta abierta para Esteban (PM, gerente de proyecto)\` = regla que el plan o la documentación de QA dejan sin definir.

---

## Sección 1 — Valoración de las pruebas realizadas

### 1.1 Resumen cuantitativo

| Grupo de pruebas | Resultado real | Fuente |
| --- | --- | --- |
| Pruebas unitarias (Vitest) en #67 + #63 | **246/246 pasaron** (19 archivos) | Reporte 25 dic |
| Revisión de tipos (\`pnpm typecheck\`) y de estilo (\`pnpm lint\`) | **Pasaron** sin errores | Reporte 25 dic |
| Regresión E2E anterior (suite del #63) sobre #67/#64 | **87/95 pasaron, 8 fallaron** (fase abierta: 83 pasan, 7 fallan, 5 omitidas; fase de cierre: 4 pasan, 1 falla) | Reporte 25 dic |
| De las 8 fallas de regresión | 7 por defectos previos que siguen abiertos (D1 ×4: \`CP-AU-033\`, \`EXT-D1-REG\`, \`EXT-D1-REC\`, \`EXT-D1-RES\`; D2: \`CP-AU-005\`; D4: \`CP-EQ-026\`; D10: \`CP-CI-019 (2)\`) y **1 por la regresión nueva N1** (\`CP-AU-008 / CP-AU-011\`, botón «Cerrar sesión») | Reporte 25 dic |
| Nuevas pruebas E2E (specs 10 y 11), versión del 25 dic | **6/6 pasaron** (5 en \`10-proyectos-galeria.spec.ts\`, 1 flujo completo en \`11-invitaciones-jueces-admin.spec.ts\`) | Reporte 25 dic |
| **Specs 10 y 11 ampliados (26 dic, commit \`d8b840d\`)** | **25 tests distintos, 25 pasaron, 0 fallaron.** Fase abierta: 24 pasaron, 0 fallaron, 1 omitido (solo cierre). Fase de cierre: 8 pasaron, 0 fallaron, 17 omitidos (solo abierto). Spec 10: 14 tests; spec 11: 11 tests | \`/tmp/qa14/run2.log\`, \`/tmp/qa14/run-cierre.log\`, \`/tmp/qa14/todo.log\` |
| Suite completa del 26 dic, fase abierta | 120 tests: **107 pasaron, 7 fallaron, 6 omitidos** (95 anteriores + 25 nuevos; los 7 fallos son los mismos de la regresión anterior en fase abierta) | \`/tmp/qa14/todo.log\` |
| Unitarias aisladas del #65 | **141/141 pasaron** (15 archivos) | Reporte 25 dic |
| Unitarias aisladas del #66 | **194/194 pasaron** (17 archivos) | Reporte 25 dic |
| Casos de prueba documentados en \`docs/qa/04-casos-de-prueba/\` | **195 del MVP** (AU 38, PF 24, EQ 32, PR 21, CI 19, JZ 19, GA 8, AD 34) + **40 de propuesta futura** = 235 | \`04-casos-de-prueba/README.md\` |
| Historias de usuario ya documentadas en \`docs/qa/03-historias-de-usuario/\` | **46 del MVP** (AU 7, PF 5, EQ 8, PR 5, CI 4, JZ 5, GA 3, AD 9) + 13 de propuesta futura | \`03-historias-de-usuario/README.md\` |
| Cobertura de requisitos por casos (diseño) | 157 de 158 requisitos del MVP tienen al menos un caso (99 %) | \`05-trazabilidad/cobertura-por-area.md\` |
| Resultado de la corrida 2 (8 dic, \`dev\` en \`92e4e3b\`) | 74 [PASO], 10 [FALLO], 6 [BLOQUEADO], 29 [NO-EJEC], 116 [NO-IMPL] (76 del MVP + 40 futuros). Los 21 PR, 8 GA y 19 JZ estaban todos [NO-IMPL] | \`08-reportes-y-evaluaciones/README.md\` |

**Nota de lectura:** una prueba E2E puede cubrir varios casos documentados y un caso puede necesitar varias pruebas. Por eso «87 pruebas E2E pasan» no equivale a «87 casos pasan».

> **Ejemplo:** la prueba del spec 11 se llamaba «CP-INV-001/002/003, CP-JZ-001 y CP-AD-PR-001/002» (desde el 26 dic usa los IDs de \`docs/qa/\`: \`CP-AU-020, CP-AU-022, CP-JZ-001, CP-JZ-005, CP-JZ-009, CP-AD-009, CP-AD-010, CP-AD-016 y CP-AD-017\`) y es una sola prueba de Playwright, pero recorre invitación, calificación, CSV (valores separados por comas) y cierre de calificación.

### 1.2 Fortalezas

1. **Regresión base sólida en las áreas antiguas.** Permisos (\`01\`, 16/16), perfil (\`03\`, 11/11), equipos (\`04\`, 19/20), admin y exportaciones (\`05\`, 13/13), exploratorio (\`06\`, 4/4) y seguridad por solicitud directa (\`08\`, 10/10) pasaron completos o casi completos sobre #67/#64.
   > **Ejemplo:** \`08-seguridad.spec.ts\` confirma que un participante no puede exportar ni asignar equipos aunque mande la solicitud directo al servidor.
2. **La suite detectó una regresión crítica (N1).** \`CP-AU-008 / CP-AU-011\` falló porque desapareció «Cerrar sesión» del encabezado para participante, juez y admin. Se confirmó en el código: \`site-header-client.tsx:91\` ahora muestra el botón solo si algún enlace tiene \`cta === "ghost"\`, pero \`site-header.tsx\` no entrega ningún enlace con esa marca; en \`dev\` la condición era \`item.href === "/perfil"\`.
   > **Ejemplo:** una prueba de regresión es una alarma que suena cuando un cambio nuevo rompe algo que antes funcionaba; aquí sonó antes de fusionar el #64.
3. **Se verificó la Regla 12 de proyectos** (si un equipo con proyecto enviado baja de 3 integrantes, el proyecto vuelve a \`draft\` con aviso): pasa en E2E (\`CP-PR-012\` del spec 10, ya con el mismo ID que el caso documentado) y en unitarias (\`tests/projects/service.test.ts\`, bloque «regla 12: volver a borrador»).
4. **Buena cobertura unitaria de la lógica de negocio nueva.** \`tests/projects/service.test.ts\` (50 pruebas: borrador, envío, visibilidad de galería, regla 12, restricciones), \`tests/judging/service.test.ts\` (19: lista del juez, notas 1 a 5, cierre de calificación, promedios, notas propias), \`tests/invitations/\` (26 entre servicio, tabla y acción de aceptar) y \`tests/admin/export.test.ts\` (15).
   > **Ejemplo:** la unitaria «rechaza notas fuera de 1 a 5 y criterios ajenos» prueba el límite de notas sin abrir el navegador.
5. **Las pruebas nuevas cubren los tres arreglos del #67:** el nombre se conserva y las contraseñas se borran tras un error en \`/invitacion/[token]\`, el aviso «Invitación aceptada…» en \`/login?invitacion=1\`, y la confirmación de «Cerrar calificación» (cancelar no cierra, confirmar sí).
6. **D3 quedó resuelto** (exportación CSV en PGlite, base de datos embebida local): \`05-admin.spec.ts\` pasó 13/13, incluidos los 6 CSV.
7. **Diseño de pruebas amplio y trazable en \`docs/qa/\`:** cada caso documentado indica técnica, tipo, prioridad y la historia y criterio que verifica.

### 1.3 Debilidades y brechas reales

1. **Profundidad de las E2E de áreas nuevas: mejoró el 26 dic, pero sigue parcial.** Las áreas nuevas (proyectos, galería, jueces, invitaciones, cierre de calificación, CSV de proyectos y notas) suman 72 casos documentados: PR 21, GA 8, JZ 19, invitaciones 8 (\`CP-AU-020\` a \`CP-AU-025\`, \`CP-AU-028\`, \`CP-AU-036\`), admin de proyectos y CSV de proyectos/notas 8 (\`CP-AD-009\`, \`CP-AD-010\`, \`CP-AD-017\`, \`CP-AD-024\` a \`CP-AD-028\`) y cierre relacionado con proyectos 8 (\`CP-CI-002\` a \`CP-CI-007\`, \`CP-CI-013\`, \`CP-CI-016\`). El 25 dic había solo 6 E2E nuevas de camino principal; el 26 dic los specs 10 y 11 tienen **25 tests** que suman negativos, valores límite y permisos por rol, y los 25 pasaron.
   > **Ejemplo:** ahora \`CP-JZ-006\` guarda notas 1 y 5 y comprueba que 0, 6 y vacío se rechazan en el servidor con «Las notas tienen que ser números enteros del 1 al 5.» y que la nota guardada sigue en 5.
2. **Brechas que siguen en las áreas nuevas.** No hay E2E de: galería después del cierre (\`CP-GA-004\`), invitación vencida (\`CP-AU-021\`), juez sin asignación (\`CP-JZ-003\`), un juez no ve notas de otro (\`CP-JZ-010\`), equipo de 6 (\`CP-PR-007\`), reenvío y \`submitted_at\` (\`CP-PR-010\`), accesibilidad y celular (\`CP-PR-018\`, \`CP-GA-008\`, \`CP-JZ-017\`), ni de los cambios de CSV del #66.
3. **IDs de las pruebas nuevas: alineados con \`docs/qa/\` el 26 dic.** Ya no aparecen \`CP-INV-001/002/003\`, \`CP-AD-PR-001/002\` ni \`CP-PR-CIERRE\`. Equivalencias aplicadas:

   | ID anterior en el spec | ID actual (según \`docs/qa/04-casos-de-prueba/\`) | Qué prueba |
   | --- | --- | --- |
   | \`CP-PR-001\` | \`CP-PR-002\` | Sin equipo, \`/proyecto\` invita a armar equipo |
   | \`CP-PR-002\` | \`CP-PR-003 y CP-PR-005\` | Equipo de menos de 3 guarda borrador pero no envía |
   | \`CP-PR-003\` | \`CP-PR-004, CP-PR-008, CP-PR-011, CP-GA-001 y CP-GA-003\` | Enviar con 3 integrantes, editar enviado y galería |
   | \`CP-PR-004\` | \`CP-PR-012\` | Regla 12: baja de 3 a 2 vuelve a borrador |
   | \`CP-PR-CIERRE\` | \`CP-CI-002 y CP-CI-019\` | Modo lectura de \`/proyecto\` tras el cierre |
   | \`CP-INV-…\`, \`CP-JZ-001\`, \`CP-AD-PR-…\` | \`CP-AU-020, CP-AU-022, CP-JZ-001, CP-JZ-005, CP-JZ-009, CP-AD-009, CP-AD-010, CP-AD-016 y CP-AD-017\` | Flujo completo de invitación, calificación, CSV y cierre |

   Los escenarios que no existen en \`docs/qa/\` se marcan «(nuevo)»: \`CP-PR-022\` (límite del nombre), \`CP-PR-023\` (límite de problema y solución), \`CP-GA-009\` (borrador oculto), \`CP-AU-039\` (correo inválido al invitar), \`CP-AU-040\` (invitar dos veces el mismo correo) y «conservar el nombre tras error» (#67).
   > **Ejemplo:** ahora, al buscar \`CP-PR-012\` en la matriz de trazabilidad, se encuentra la prueba de la regla 12 con ese mismo nombre.
4. **Mantenimiento de specs que fallan por defectos abiertos conocidos.** \`CP-AU-033\`, \`EXT-D1-REG\`, \`EXT-D1-REC\`, \`EXT-D1-RES\` (D1), \`CP-AU-005\` (D2), \`CP-EQ-026\` (D4) y \`CP-CI-019 (2)\` (D10) fallan en cada corrida. Mientras no se corrijan, la suite siempre sale en rojo y cuesta ver una falla nueva entre las conocidas.
   > **Ejemplo:** si mañana aparece una falla nueva en login, hay que revisar una por una las 8 fallas para saber si es nueva o es D1 otra vez.
5. **Limitaciones del entorno local.**
   - La corrida fue con \`pnpm dev\` y PGlite; D5 (rutas protegidas que responden HTTP 200) solo aparece en compilación de producción (\`pnpm build\`), así que en esta corrida no se ve.
   - No se probó contra Neon (base de datos de producción) ni contra el preview de Vercel.
   - No se probaron correos reales: mientras el dominio no esté conectado, las invitaciones y recuperaciones se mandan con «Copiar link» (\`docs/PLAN.md\`).
   - La subida real de fotos a Vercel Blob no se probó: en la corrida 2, \`CP-PF-010\`, \`CP-PF-011\` y \`CP-PF-012\` quedaron [BLOQUEADO] por falta de \`BLOB_READ_WRITE_TOKEN\`.
   - D9: \`pnpm event:close-date\` falla si el servidor mantiene abierto PGlite; es una limitación local, no del producto.
6. **No se corrió la suite E2E sobre #65 ni #66.** En esos PR solo se corrieron unitarias (141/141 y 194/194). Además, las 3 pruebas nuevas de \`tests/profiles/photo-upload.test.ts\` del #65 revisan el texto del código fuente (por ejemplo, que \`next.config.ts\` contenga \`bodySizeLimit: "4mb"\`), no suben una foto real en el navegador.
7. **Accesibilidad y celular sin ejecutar en las áreas nuevas.** \`CP-PR-018\`, \`CP-GA-008\`, \`CP-JZ-017\` y \`CP-AD-019\` (celular y teclado) no tienen prueba E2E; en la corrida 2 estaban [NO-IMPL] o [NO-EJEC]. La única prueba de 360 px es parcial y solo en pantallas de acceso (\`CP-AU-030 (parcial)\`).
8. **No hay plan de pruebas formal publicado.** \`docs/qa/07-documentos/README.md\` dice que ahí se guardarán el plan de pruebas y los criterios de salida, y que «por ahora no hay documentos publicados».

### 1.4 Veredicto general de madurez QA

**Madurez media, con un bloqueo antes de fusionar.** La base de QA (control de calidad) es buena: hay requisitos, historias, casos y trazabilidad documentados, una regresión E2E amplia para las áreas antiguas y unitarias sólidas para la lógica nueva. La calidad de las áreas nuevas **ya tiene evidencia desde la pantalla**: el 26 dic los specs 10 y 11 llegaron a 25 tests E2E con negativos, límites y permisos por rol, todos pasaron, y sus IDs coinciden con \`docs/qa/\`. Siguen faltando la galería tras el cierre, algunos permisos entre jueces y la accesibilidad.

Acciones recomendadas, en orden:
1. **No fusionar el #64 ni el #67 hasta corregir N1** (botón «Cerrar sesión»), y volver a correr \`CP-AU-008 / CP-AU-011\` para confirmarlo.
2. ~~Renumerar los IDs de los specs 10 y 11~~ (hecho el 26 dic en \`d8b840d\`); falta registrar los resultados de las áreas nuevas en la matriz (hoy siguen como [NO-IMPL] de la corrida 2).
3. ~~Ampliar las E2E de las áreas nuevas con negativos, límites y permisos por rol~~ (hecho el 26 dic); falta la accesibilidad y las brechas del punto 1.3.2, priorizando los casos [ALTA] documentados (ver Sección 2).
4. Definir con el equipo el orden de fusión del #64 y el #65 (15 archivos en común, 7 con conflicto) y la rama destino del #66, y después correr la regresión E2E completa sobre la combinación final.
5. Decidir qué hacer con los specs que fallan por D1, D2, D4 y D10 (corregir el defecto o marcarlos como fallo conocido) para que una falla nueva se vea rápido.

---

## Sección 2 — Comparación: pruebas ya escritas vs. áreas de trabajo nuevas

### 2.1 Matriz comparativa

Niveles usados: **Completa** = camino feliz, negativos, límites y permisos cubiertos en E2E; **Parcial** = solo parte del comportamiento cubierta en E2E; **Sin cobertura E2E** = ningún spec la recorre; **Solo unitarias** = cubierta solo en Vitest.

| Área nueva | Qué exige \`docs/PLAN.md\` / PR | Pruebas ya escritas (casos en \`docs/qa/\` + specs E2E + unitarias) | Nivel de cobertura | Brechas concretas |
| --- | --- | --- | --- | --- |
| **Proyectos** (\`/proyecto\`) | Un proyecto por equipo que nace en \`draft\`; cualquier miembro edita; para enviar: nombre, problema, solución, \`repo_url\` válida y equipo de 3 a 6; se puede editar y reenviar hasta el cierre; \`submitted_at\` guarda el último envío; video solo por link. #64: envío en un solo paso, un enviado no se guarda con obligatorios vacíos, regla 12 | Documentados: 21 (\`CP-PR-001\` a \`CP-PR-021\`). E2E: spec 10 ampliado el 26 dic (sin equipo, equipo de 2 guarda borrador y no envía, envío incompleto rechazado, envío con 3, editar enviado, regla 12, modo lectura tras cierre; **nuevos:** campos obligatorios vacíos uno por uno y nombre con solo espacios (\`CP-PR-008\`), límites del nombre 100/101 (\`CP-PR-022\`, nuevo) y de problema y solución 3000/3001 (\`CP-PR-023\`, nuevo), URLs de repositorio, demo y video que no son http(s) (\`CP-PR-009\`, \`CP-PR-016\`), publicar con equipo de 2 (\`CP-PR-005\`), otro equipo solo ve y edita su proyecto (\`CP-PR-014\`, \`CP-PR-021\`)). Unitarias: \`tests/projects/service.test.ts\` (50) | **Parcial** | Sin E2E de: envío con 6 (\`CP-PR-007\`), envío con 2 por solicitud directa (\`CP-PR-006\`), reenvío que actualiza \`submitted_at\` (\`CP-PR-010\`), otro miembro edita (\`CP-PR-013\`), editar proyecto ajeno por solicitud directa al servidor (\`CP-PR-014\`, cubierto desde la pantalla solo en parte), dos proyectos por equipo (\`CP-PR-015\`), que no exista campo para subir video (\`CP-PR-016\`, cubierto en parte: se rechazan links \`javascript:\`), links peligrosos (\`CP-PR-017\`), celular y teclado (\`CP-PR-018\`) |
| **Galería pública y detalle** (\`/proyectos\`, \`/proyectos/[id]\`) | Antes del cierre cada participante ve solo el proyecto de su equipo; jueces y admins ven todos los enviados; después del cierre todos los usuarios con sesión ven los enviados | Documentados: 8 (\`CP-GA-001\` a \`CP-GA-008\`). E2E: spec 10 ampliado el 26 dic (el propio equipo ve su proyecto y detalle; otro participante no lo ve; admin sí lo ve, antes del cierre; **nuevos:** detalle ajeno por id directo muestra «No encontramos esa página» y responde HTTP 404, y proyecto inexistente (\`CP-GA-002\`, \`CP-GA-007\`); un borrador no aparece en la galería ni se abre por id para otro equipo ni para un juez (\`CP-GA-009\`, nuevo); sin sesión, \`/proyecto\`, \`/proyectos\` y el detalle redirigen a \`/login\` (\`CP-GA-005\`, \`CP-AU-018\`)). Unitarias: bloque «visibilidad de proyectos» | **Parcial** | Sin E2E de: juez ve todos antes del cierre (\`CP-GA-003\`, cubierto solo para admin), galería después del cierre para todos (\`CP-GA-004\`), detalle sin correo ni notas (\`CP-GA-006\`), celular y teclado (\`CP-GA-008\`). ❓ Pregunta abierta para Esteban (PM, gerente de proyecto): el plan tiene pendiente «Confirmar que la galería se abre a todos solo después del cierre» |
| **Invitaciones de jueces y admins** (\`/admin/jueces\`, \`/invitacion/[token]\`) | Un admin invita por correo; el invitado crea su contraseña; vence a los 7 días; «Copiar link» mientras no haya dominio; si el correo ya es participante sin equipo, pasa a \`judge\`; si está en un equipo, un admin lo saca primero. #67: el error conserva el nombre y \`/login?invitacion=1\` avisa | Documentados: \`CP-AU-020\` a \`CP-AU-025\`, \`CP-AU-028\`, \`CP-AU-036\` (todos [NO-IMPL] en la corrida 2). E2E: spec 11 ampliado el 26 dic (crear invitación de juez, error conserva nombre, aceptación con aviso, reúso muestra «Este link ya se usó.»; **nuevos:** token inexistente, inventado o alterado muestra «El link no existe.» (\`CP-AU-022\`), invitar con correo inválido o vacío (\`CP-AU-039\`, nuevo), invitar dos veces el mismo correo (\`CP-AU-040\`, nuevo: se crea otra invitación con otro link y quedan 2 filas; regla por definir)). Unitarias: \`tests/invitations/\` (vencimiento a 7 días, token usado, participante en equipo, roles válidos) y \`accept-action.test.ts\` (2, del #67) | **Parcial** | Sin E2E de: invitación vencida (\`CP-AU-021\`), invitar sin ser admin (\`CP-AU-023\`), participante sin equipo que pasa a juez (\`CP-AU-024\`), participante con equipo (\`CP-AU-025\`), «Copiar link» (\`CP-AU-028\`), invitación de admin. N2: falta \`await connection()\` en la página de invitación (Baja, P3). ❓ Pregunta abierta para Esteban: si se bloquea o solo se avisa cuando el participante invitado está en un equipo |
| **Panel y calificación de jueces** (\`/jueces\`, \`/jueces/[projectId]\`) | El juez ve solo \`submitted\` del evento asignado, solo lectura; nota de 1 a 5 por criterio con comentario opcional; cambia notas hasta que el admin cierre; cada juez ve solo sus notas; participantes nunca ven notas; criterios: Problema, Solución, Ejecución técnica, Impacto y Presentación | Documentados: 19 (\`CP-JZ-001\` a \`CP-JZ-019\`). E2E: spec 11 (juez invitado ve el proyecto enviado, califica todos los criterios con 4, comentario, persiste al recargar, tras cerrar no aparece «Guardar notas»; **nuevos:** límites de la nota 1 y 5 aceptados, 0, 6 y vacío rechazados (\`CP-JZ-006\`); un juez no ve ni abre un borrador (\`CP-JZ-002\`); con la calificación cerrada el juez ve «La calificación ya cerró. Tus notas quedaron guardadas.» y no hay «Guardar notas» (\`CP-JZ-009\`); un participante no entra a \`/jueces\` ni a la calificación (\`CP-AU-016\`)). Unitarias: \`tests/judging/service.test.ts\` (19) y \`progress.test.ts\` | **Parcial** | Sin E2E de: juez sin asignación (\`CP-JZ-003\`), juez solo lectura (\`CP-JZ-004\`), cambiar nota (\`CP-JZ-008\`), un juez no ve notas de otro (\`CP-JZ-010\`), participantes nunca ven notas (\`CP-JZ-011\`), doble guardado (\`CP-JZ-015\`), cambiar nota de otro juez (\`CP-JZ-018\`), celular y teclado (\`CP-JZ-017\`). El spec no verifica que sean exactamente los 5 criterios oficiales |
| **Panel admin de proyectos y cierre de calificación** (\`/admin/proyectos\`) | El admin ve promedio por proyecto y por criterio y cuántos jueces calificaron; cierra la calificación y no se puede deshacer. #67: «Cerrar calificación» pide confirmación | Documentados: \`CP-AD-009\`, \`CP-AD-010\`, \`CP-AD-024\`, \`CP-AD-025\` ([NO-IMPL] en la corrida 2). E2E: spec 11 (fila con promedio «4.00», cancelar no cierra, confirmar cierra y quita el botón; **nuevo:** un juez no entra a \`/admin/proyectos\` ni ve «Cerrar calificación» (\`CP-AU-019\`, \`CP-AD-025\`, desde la pantalla)). Unitarias: promedios y «solo un admin asigna jueces y cierra la calificación» | **Parcial** | Sin E2E de: proyecto sin notas no muestra promedio inventado (\`CP-JZ-012\` relacionado, \`HU-JZ-05 CA-2\`), cantidad de jueces que calificaron, participante o juez intenta cerrar por solicitud directa al servidor (\`CP-AD-025\`), promedio por criterio en pantalla. No existe «reabrir» (el avance del #67 dice que no se agregó porque no está en el plan). ❓ Pregunta abierta para Esteban: cómo cuenta el promedio si un juez calificó solo algunos criterios (\`CP-JZ-019\`) |
| **Exportaciones CSV #66** (\`/admin/exportar/proyectos\`, \`/admin/exportar/notas\`) | CSV de proyectos: nombre, equipo, integrantes con correo, problema, solución, links, estado, fecha de envío y columnas para notas. CSV de notas: proyecto, juez, criterio, nota, comentario y promedio. #66: fecha de envío en hora de Costa Rica, una columna por criterio, archivo \`notas-AAAA-MM-DD.csv\` | Documentados: \`CP-AD-017\`, \`CP-AD-026\`, \`CP-AD-027\`, \`CP-AD-028\`. E2E: spec 11 (admin descarga proyectos y notas y contienen el proyecto; participante recibe 404; **nuevo:** un juez recibe 404 en \`/admin/exportar/proyectos\`, \`notas\`, \`participantes\` y \`equipos\`, \`CP-AD-016\`) sobre #67, **sin los cambios del #66**. Unitarias: \`tests/admin/export.test.ts\` (15 en #67; el #66 agrega 4: hora de Costa Rica, columna por criterio, criterios sin notas vacíos, sin criterios deja «Notas») | **Parcial** (E2E sin #66; cambios del #66 **solo unitarias**) | Sin E2E de: columnas exactas, hora de Costa Rica en el archivo descargado, nombre \`notas-AAAA-MM-DD.csv\`, proyecto sin notas sin promedio inventado (\`CP-AD-028\`). El #66 sigue apuntando a \`Builder-PassportV1.2.0\` (#62), no a #64 ni a \`dev\` (N3) |
| **Subida de foto y accesibilidad #65** (\`/registro\`, \`/perfil\`) | Foto en Vercel Blob, máximo 2 MB, solo JPG, PNG o WebP; sin token el perfil funciona sin foto. Accesibilidad: contraste AA (nivel AA de WCAG, Web Content Accessibility Guidelines), campos con etiqueta, navegable con teclado; diseño primero para celular. #65: límite de server actions a 4 MB, validación en navegador y servidor, revisión a 360 px y escritorio | Documentados: \`CP-PF-010\`, \`CP-PF-011\`, \`CP-PF-012\` ([BLOQUEADO] en corrida 2), \`CP-PF-013\` ([PASO]), \`CP-PF-021\`, \`CP-AU-030\`. E2E: \`CP-PF-013\` (sin token funciona sin foto) y \`CP-AU-030 (parcial)\` (360 px en acceso). Unitarias del #65: \`photo-upload.test.ts\` (3, revisan texto del código) y validación de foto | **Parcial** (foto real **sin cobertura E2E**) | Sin prueba en navegador de: foto válida, borde de 2 MB, formato no permitido o disfrazado, validación en el navegador antes de enviar. Accesibilidad y 360 px en perfil, equipos, proyectos, galería y jueces sin ejecutar. El #65 no corrige D6, D7 ni D8 y choca con el #64 en 7 archivos |
| **Encabezado y navegación tras cambios del #64** | Cada persona con sesión debe poder cerrar sesión (HU-AU-02 CA-4: tras cerrar sesión, \`/perfil\` manda a \`/login\`) | Documentados: \`CP-AU-008\`, \`CP-AU-011\`. E2E: \`02-registro-login.spec.ts\` (\`CP-AU-008 / CP-AU-011\`) | **Parcial** (falla por N1) | Las rutas nuevas sin sesión (\`/proyecto\`, \`/proyectos\`, \`/jueces\`, \`/admin/proyectos\`) sí redirigen a \`/login\` (specs 10 y 11, \`CP-AU-018\`). La prueba de cierre de sesión falla para participante y no hay prueba E2E propia que cierre sesión como juez o como admin. Hay que agregar una verificación de «Cerrar sesión» visible por cada rol |

### 2.2 Pruebas anteriores desactualizadas o impactadas por los cambios nuevos

1. **\`CP-AU-008 / CP-AU-011\` (login y cierre de sesión):** antes pasaba; ahora falla por N1 en #64/#67. Sigue siendo válida, pero hay que volver a correrla después de la corrección.
2. **\`CP-CI-019\` (aviso de cierre):** su parte (2) sigue fallando por D10 en el link \`/equipo/unirse/[codigo]\`; ahora también conviene revisar si \`/proyecto\` y \`/proyectos\` explican el cierre (el spec 10 verifica «Las entregas cerraron. El proyecto queda en modo lectura.»).
3. **\`CP-PF-010\` a \`CP-PF-012\` (foto):** siguen bloqueados por falta de token de Blob; el #65 cambia la validación de foto, así que estos casos deben actualizarse para revisar también el mensaje en el navegador antes de enviar.
4. **\`CP-AD-017\` (CSV de proyectos y notas):** su resultado esperado debe actualizarse con los cambios del #66 (hora de Costa Rica, una columna por criterio, nombre \`notas-AAAA-MM-DD.csv\`).
5. **Matriz de resultados (\`08-reportes-y-evaluaciones/matriz-resultados.csv\`):** los 21 casos PR, 8 GA y 19 JZ, además de invitaciones y admin de proyectos, siguen marcados [NO-IMPL] con la nota «todavía no existen en dev». Ya existen en #64/#67, así que la matriz quedó desactualizada.
6. **\`tests/e2e/README.md\`:** dice que las E2E cubren «las áreas que ya existen en dev: registro, login, permisos, perfil, equipos, panel de admin, exportación y cierre»; no menciona los specs 10 y 11.
7. **\`tests/e2e/scripts/reset-db.sh\`:** se actualizó localmente para correr \`pnpm db:seed:criteria\` después de \`pnpm db:seed\`, necesario para tener los 5 criterios en PGlite.

---

## Sección 3 — Historias de usuario de todas las áreas de trabajo existentes

**Criterio de redacción:** las historias salen de \`docs/PLAN.md\`, del código de la rama local y de las 46 historias ya documentadas en \`docs/qa/03-historias-de-usuario/\`. Para no duplicar identificadores, cada historia nueva indica su equivalente ya documentado (por ejemplo, \`HU-AU-01\`). Los IDs de esta sección usan tres dígitos (\`HU-AU-001\`) y los prefijos pedidos (\`HU-PE\` para perfil, \`HU-IN\` para invitaciones, \`HU-AC\` para accesibilidad).

**Rutas reales confirmadas en \`src/app/\`:** \`/\`, \`/registro\`, \`/login\`, \`/recuperar\`, \`/restablecer/[token]\`, \`/invitacion/[token]\`, \`/perfil\`, \`/u/[username]\`, \`/equipo\`, \`/equipo/unirse/[codigo]\`, \`/buscar-equipo\`, \`/proyecto\`, \`/proyectos\`, \`/proyectos/[id]\`, \`/jueces\`, \`/jueces/[projectId]\`, \`/admin\`, \`/admin/participantes\`, \`/admin/participantes/[id]\`, \`/admin/equipos\`, \`/admin/proyectos\`, \`/admin/jueces\`, \`/admin/exportar\`, \`/admin/exportar/[archivo]\`, \`/terminos\`, \`/privacidad\`, \`/no-encontrado\`.

> **Ejemplo:** un criterio de aceptación verificable dice qué se prepara, qué se hace y qué se debe observar: «Dado un equipo de 2, Cuando intenta enviar, Entonces se rechaza y el proyecto sigue en borrador».

### Área 1: Autenticación, registro y cierre de sesión (HU-AU)

#### HU-AU-001 · Registro de participante
- **Historia:** *Como visitante, quiero registrarme en \`/registro\` con mi nombre, correo, contraseña y la casilla de consentimiento, para tener mi propia cuenta de participante y mi perfil.* (Equivale a \`HU-AU-01\`.)
- **Criterios de aceptación (CA):**
  1. Dado un correo nuevo y una contraseña de 8 caracteres, Cuando envío el registro, Entonces se crea la cuenta con rol \`participant\`, su perfil con \`username\` único y se guarda la respuesta de consentimiento.
  2. Dado un correo ya registrado (aunque cambie mayúsculas), Cuando intento registrarme, Entonces no se crea otra cuenta y el mensaje sale en español con voseo. **Hoy falla: D2** (mensaje en inglés).
  3. Dado una contraseña de 7 caracteres, Cuando envío, Entonces se rechaza con «La contraseña debe tener al menos 8 caracteres.»; con 8 se acepta, también por solicitud directa.
  4. Dado un \`username\` ya usado, Cuando me registro, Entonces veo «Ese nombre de usuario ya está en uso.».
  5. Dado una solicitud directa con \`role=admin\`, Cuando se procesa, Entonces la cuenta queda como \`participant\`.
  6. ❓ Pregunta abierta para Esteban: si la casilla de consentimiento debe ser obligatoria (\`CP-AU-006\` quedó [BLOQUEADO]).
- **Trazabilidad para ISTQB:** cubren hoy \`CP-AU-001\`, \`CP-AU-002\`, \`CP-AU-003\`, \`CP-AU-005\`, \`CP-AU-006\`, \`CP-AU-007\` (spec \`08\`), \`EXT-D1-REG\` (spec \`09\`) y unitarias \`tests/auth/auth.test.ts\`. Falta: confirmar el mensaje de D2 corregido y la regla de consentimiento.

#### HU-AU-002 · Inicio de sesión
- **Historia:** *Como participante, quiero iniciar sesión con mi correo y contraseña, para entrar a mi cuenta de forma segura.* (Equivale a \`HU-AU-02\`, parte de login.)
- **Criterios de aceptación (CA):**
  1. Dado una cuenta existente, Cuando entro con credenciales correctas, Entonces inicio sesión.
  2. Dado un correo inexistente o una contraseña incorrecta, Cuando intento entrar, Entonces veo el mismo mensaje «Correo o contraseña incorrectos.».
  3. Dado 5 intentos fallidos en menos de un minuto desde el formulario, Cuando hago el sexto, Entonces se frena con «Demasiados intentos. Esperá un minuto y volvé a intentar.». **Hoy falla: D1.**
  4. Dado que abrí \`/perfil\` sin sesión, Cuando inicio sesión, Entonces vuelvo a \`/perfil\`; si \`next\` apunta a otro sitio, no me lleva ahí.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-AU-008\`, \`CP-AU-009\`, \`CP-AU-010\`, \`CP-AU-033\`, \`CP-AU-034\` y unitarias de \`tests/auth/auth.test.ts\`. Falta: repetir el límite de intentos cuando se corrija D1.

#### HU-AU-003 · Cierre de sesión
- **Historia:** *Como usuario con sesión (participante, juez o admin), quiero cerrar sesión desde el encabezado, para que nadie más use mi cuenta en un equipo compartido.* (Equivale a \`HU-AU-02 CA-4\`.)
- **Criterios de aceptación (CA):**
  1. Dado una sesión iniciada como participante, juez o admin, Cuando miro el encabezado, Entonces veo el botón «Cerrar sesión». **Hoy falla: N1** (no aparece para ningún rol en #64/#67).
  2. Dado una sesión iniciada, Cuando cierro sesión y luego abro \`/perfil\`, Entonces me manda a \`/login\`.
  3. Dado que cerré sesión, Cuando uso la cookie anterior, Entonces ya no sirve.
- **Escenarios de fallo / imprevistos:**
  1. Dado que el botón «Cerrar sesión» no aparece en el encabezado (regresión N1 del #64), Cuando la persona termina, Entonces no puede cerrar su sesión desde la interfaz: es un fallo. **Hoy falla: N1.**
  2. Dado que cerré sesión, Cuando uso el botón «atrás» del navegador, Entonces no debo ver datos privados de la sesión anterior.
  3. Dado un juez o un admin con sesión, Cuando miro el encabezado, Entonces también debe aparecer «Cerrar sesión» (falta prueba propia por rol).
- **Trazabilidad para ISTQB:** cubre hoy \`CP-AU-008 / CP-AU-011\` (solo como participante). Falta: una prueba de cierre de sesión por cada rol (juez y admin).

#### HU-AU-004 · Recuperar contraseña
- **Historia:** *Como participante, quiero pedir un link de recuperación y crear una contraseña nueva en \`/restablecer/[token]\`, para volver a entrar si la olvidé.* (Equivale a \`HU-AU-03\`.)
- **Criterios de aceptación (CA):**
  1. Dado un link válido, Cuando escribo una contraseña de 8 o más caracteres, Entonces cambia y puedo entrar con la nueva.
  2. Dado un correo sin cuenta, Cuando pido recuperar, Entonces veo el mismo mensaje que con una cuenta existente.
  3. Dado un link usado o de más de 1 hora, Cuando lo envío, Entonces veo «El link venció o ya se usó. Pedí uno nuevo.» y la contraseña no cambia.
  4. Dado una contraseña nueva de 7 caracteres, Cuando la envío, Entonces se rechaza.
  5. Los formularios de recuperación y restablecimiento deben tener límite de intentos. **Hoy falla: D1.**
- **Trazabilidad para ISTQB:** cubren hoy \`CP-AU-035\`, \`EXT-D1-REC\`, \`EXT-D1-RES\` y \`CP-AD-005 / CP-AD-033\` (link generado por admin). Falta: vencimiento por tiempo (más de 1 hora) desde la pantalla.

#### HU-AU-005 · Permisos por rol
- **Historia:** *Como admin, quiero que solo las personas con el rol correcto entren al panel de admin y a las pantallas de jueces, para que nadie vea ni cambie datos que no le tocan.* (Equivale a \`HU-AU-06\`.)
- **Criterios de aceptación (CA):**
  1. Dado un participante con sesión, Cuando abre \`/admin\` o \`/jueces\`, Entonces ve un 404. En código, \`/jueces\` usa \`requireRole("judge")\` y \`/admin\` usa \`requireRole("admin")\`. **D5:** en compilación de producción responde HTTP 200 aunque el contenido sigue protegido.
  2. Dado un visitante sin sesión, Cuando abre \`/perfil\`, \`/equipo\` o \`/u/ana\`, Entonces va a \`/login\`.
  3. Dado un participante, Cuando llama directo a una operación de admin o juez, Entonces se rechaza.
  4. ❓ Pregunta abierta para Esteban: si un admin debe poder ver \`/jueces\` (hoy ve 404) y qué pasa con juez y admin frente a rutas de otro rol (\`CP-AU-019\` [BLOQUEADO]).
- **Escenarios de fallo / imprevistos:**
  1. Dado un participante, Cuando abre \`/jueces\`, \`/jueces/[id]\`, \`/admin\`, \`/admin/proyectos\`, \`/admin/jueces\` o \`/admin/exportar\`, Entonces ve «No encontramos esa página» y ningún botón de notas, cierre o invitación. **Pasó** el 26 dic (spec 11, \`CP-AU-016\` y \`CP-AU-015\`).
  2. Dado un juez, Cuando abre \`/admin\`, \`/admin/proyectos\`, \`/admin/jueces\` o \`/admin/exportar\`, o pide los CSV de proyectos, notas, participantes o equipos, Entonces ve 404 y la respuesta no trae correos. **Pasó** el 26 dic (\`CP-AU-019\`, \`CP-AD-016\`, \`CP-AD-025\`).
  3. Dado un visitante sin sesión, Cuando abre \`/proyecto\`, \`/proyectos\`, un detalle, \`/jueces\`, \`/admin/proyectos\` o \`/admin/jueces\`, Entonces va a \`/login?next=\`. **Pasó** el 26 dic (\`CP-AU-018\`).
- **Trazabilidad para ISTQB:** cubren hoy \`CP-AU-015\`, \`CP-AU-016\`, \`CP-AU-017\`, \`CP-AU-018\`, \`CP-AD-001\` (spec \`01\`) y \`CP-AU-007\`. Falta: permisos sobre las rutas nuevas \`/proyecto\`, \`/proyectos\`, \`/proyectos/[id]\` y \`/admin/proyectos\` por rol.

#### HU-AU-006 · Primer admin
- **Historia:** *Como admin responsable del lanzamiento, quiero crear el primer admin con \`pnpm seed:admin\`, para poder invitar a los demás admins y jueces.* (Equivale a \`HU-AU-07\`.)
- **Criterios de aceptación (CA):**
  1. Dado \`SEED_ADMIN_EMAIL\` sin cuenta, Cuando ejecuto el script, Entonces existe esa cuenta con rol \`admin\` y perfil.
  2. Dado \`SEED_ADMIN_EMAIL\` vacío, Cuando ejecuto, Entonces termina con error y no crea nada.
  3. Dado que ya se ejecutó, Cuando se repite, Entonces sigue habiendo una sola cuenta con ese correo.
  4. ❓ Pregunta abierta para Esteban: qué pasa si esa cuenta es de un participante que está en un equipo (choca con la regla de que admins no pertenecen a equipos).
- **Trazabilidad para ISTQB:** cubren hoy unitarias \`tests/admin/seed-admin.test.ts\` (10). Falta: caso E2E o de script documentado ejecutado en la corrida local del 25 dic (no se reportó).

### Área 2: Perfil del participante y perfil público \`/u/[username]\` (HU-PE)

#### HU-PE-001 · Ver y editar mi perfil
- **Historia:** *Como participante, quiero ver y editar mi perfil en \`/perfil\` (bio, ciudad, organización, habilidades y links), para que mi equipo, los jueces y los patrocinadores sepan quién soy.* (Equivale a \`HU-PF-01\`.)
- **Criterios de aceptación (CA):**
  1. Dado que cambio ciudad y bio, Cuando guardo y recargo, Entonces veo los datos nuevos.
  2. Dado una bio de 280 caracteres, Cuando guardo, Entonces se guarda; con 281 se rechaza con «La bio no puede pasar de 280 caracteres.». **D6:** ese error aparece arriba del formulario y no junto al campo Bio.
  3. Dado un \`username\` de otra persona, Cuando guardo, Entonces veo «Ese nombre de usuario ya está en uso. Probá con otro.».
  4. Dado un link \`javascript:alert(1)\`, Cuando guardo, Entonces se rechaza.
  5. Dado una solicitud directa para cambiar el perfil de otra persona, Cuando se procesa, Entonces no cambia.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-PF-001\`, \`CP-PF-002\`, \`CP-PF-003\`, \`CP-PF-004\`, \`CP-PF-006\`, \`CP-PF-007\`, \`CP-PF-009\` y unitarias \`tests/profiles/\`. Falta: verificar la ubicación del mensaje de D6 y el desborde de D7.

#### HU-PE-002 · Perfil público sin correo
- **Historia:** *Como usuario con sesión, quiero ver el perfil público \`/u/[username]\` de otra persona sin que se muestre su correo, para conocer sus habilidades sin invadir su privacidad.* (Equivale a \`HU-PF-03\`.)
- **Criterios de aceptación (CA):**
  1. Dado que tengo sesión, Cuando abro \`/u/carla\`, Entonces veo sus datos públicos y no su correo, ni siquiera en el HTML (HyperText Markup Language, código de la página).
  2. Dado que no tengo sesión, Cuando abro \`/u/carla\`, Entonces voy a \`/login\`.
  3. Dado un \`username\` inexistente, Cuando lo abro, Entonces veo 404. **D5** afecta el código HTTP en producción.
  4. Dado código en la bio, Cuando abro el perfil, Entonces se muestra como texto.
  5. Dado un perfil sin bio ni links, Cuando lo abro, Entonces no deben verse textos de plantilla. **Hoy falla: D8** (\`"La bio del participante aparece aquí (máximo 280 caracteres)."\` y \`GitHub · LinkedIn · Portafolio\` en gris; sigue en #64/#67 y en #65).
- **Trazabilidad para ISTQB:** cubren hoy \`CP-PF-014 / CP-PF-015\`, \`CP-PF-016\`, \`CP-PF-017\`, \`CP-PF-022\` y la unitaria «el perfil público no incluye correo ni datos privados». Falta: un caso que revise el perfil público vacío (D8) desde la pantalla.

#### HU-PE-003 · «Busco equipo»
- **Historia:** *Como participante sin equipo, quiero activar «busco equipo» en mi perfil, para que otras personas y los admins me encuentren.* (Equivale a \`HU-PF-04\`.)
- **Criterios de aceptación (CA):**
  1. Dado que no tengo equipo, Cuando activo el interruptor y guardo, Entonces aparezco en \`/buscar-equipo\`.
  2. Dado que lo desactivo, Cuando guardo, Entonces dejo de aparecer.
  3. Dado una solicitud directa sobre otra persona, Cuando se procesa, Entonces no cambia.
  4. ❓ Pregunta abierta para Esteban: si el interruptor se apaga solo al unirse a un equipo.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-PF-020\` y \`CP-EQ-020\`. Falta: el caso de unirse a un equipo con el interruptor activo.

#### HU-PE-004 · Consentimiento para patrocinadores
- **Historia:** *Como participante, quiero cambiar desde \`/perfil\` mi consentimiento para compartir datos con patrocinadores, para controlar si mis datos salen en las exportaciones.* (Equivale a \`HU-PF-05\`.)
- **Criterios de aceptación (CA):**
  1. Dado que acepté en el registro, Cuando lo retiro, Entonces queda en falso.
  2. Dado que lo retiré, Cuando lo acepto otra vez, Entonces queda en verdadero.
  3. Dado una solicitud directa sobre otra persona, Cuando se procesa, Entonces no cambia.
  4. Dado que retiré el consentimiento, Cuando el admin exporta con «solo con consentimiento», Entonces no aparezco.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-PF-018\`, \`CP-PF-019\`, \`CP-AD-014\`. Falta: nada crítico identificado.

### Área 3: Equipos (HU-EQ)

#### HU-EQ-001 · Crear equipo
- **Historia:** *Como participante sin equipo, quiero crear un equipo en \`/equipo\`, para ser su lead y poder invitar a otras personas.* (Equivale a \`HU-EQ-01\`.)
- **Criterios de aceptación (CA):**
  1. Dado que no tengo equipo y el evento está abierto, Cuando creo un equipo, Entonces quedo como \`lead\` con un código de 8 caracteres sin 0, 1, I ni O.
  2. Dado que ya estoy en un equipo, Cuando intento crear otro, Entonces veo «Ya estás en un equipo de este evento.».
  3. Dado que soy juez o admin, Cuando intento crear un equipo, Entonces se rechaza.
  4. Dado un nombre de 2 caracteres, Cuando creo, Entonces se rechaza; con 3 se acepta.
  5. ❓ Pregunta abierta para Esteban: mensaje cuando el evento está en \`upcoming\`.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-EQ-001 / CP-EQ-003\`, \`CP-EQ-007\`, \`CP-EQ-017\`, \`CP-EQ-032\`. Falta: límites del nombre del equipo desde la pantalla (no aparece en los specs revisados).

#### HU-EQ-002 · Unirse con código o link
- **Historia:** *Como participante, quiero unirme a un equipo con su código o con el link \`/equipo/unirse/[código]\`, para trabajar con mis compañeros.* (Equivale a \`HU-EQ-02\`.)
- **Criterios de aceptación (CA):**
  1. Dado un código válido y un equipo con 5, Cuando me uno, Entonces quedo como \`member\` y el equipo tiene 6.
  2. Dado un equipo con 6, Cuando intento unirme, Entonces veo «El equipo ya tiene 6 miembros.».
  3. Dado un código inexistente o de largo incorrecto, Cuando lo uso, Entonces veo «El código de invitación no es válido.».
  4. Dado un código en minúsculas o con espacios alrededor, Cuando lo uso, Entonces me une. **Hoy falla: D4** (\`maxLength={8}\` corta códigos pegados con espacio).
  5. Dado dos personas que toman el último cupo a la vez, Cuando envían, Entonces solo una entra.
  6. Dado el evento cerrado, Cuando abro el link de invitación, Entonces debe avisar «Las entregas ya cerraron.». **Hoy falla: D10.**
- **Trazabilidad para ISTQB:** cubren hoy \`CP-EQ-004\`, \`CP-EQ-005\`, \`CP-EQ-006\`, \`CP-EQ-008\`, \`CP-EQ-009\`, \`CP-EQ-010\`, \`CP-EQ-026\`, \`CP-CI-009\`, \`CP-CI-019 (2)\`. Falta: volver al link después de iniciar sesión (pregunta abierta \`HU-EQ-02 CA-7\`).

#### HU-EQ-003 · Salir del equipo
- **Historia:** *Como miembro, quiero salir de mi equipo, para poder unirme a otro si mi plan cambia.* (Equivale a \`HU-EQ-03a\`.)
- **Criterios de aceptación (CA):**
  1. Dado que soy \`member\`, Cuando salgo, Entonces ya no estoy en el equipo.
  2. Dado que soy \`lead\`, Cuando salgo, Entonces el rol pasa al miembro más antiguo.
  3. Dado que soy la única persona, Cuando salgo, Entonces el equipo se archiva.
  4. Dado el evento cerrado, Cuando intento salir, Entonces se rechaza. **D11:** por solicitud directa responde HTTP 500 sin mensaje.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-EQ-011\`, \`CP-EQ-012\`, \`CP-EQ-013\`, \`CP-CI-010 / CP-CI-011\`. Falta: nada crítico, salvo corregir D11.

#### HU-EQ-004 · Regla 12: proyecto vuelve a borrador
- **Historia:** *Como miembro del equipo, quiero que, si alguien sale y quedamos menos de 3, nuestro proyecto enviado vuelva a \`draft\` con un aviso, para saber que hay que buscar otra persona antes del cierre.* (Equivale a \`HU-EQ-03b\`.)
- **Criterios de aceptación (CA):**
  1. Dado un equipo de 3 con proyecto enviado, Cuando una persona sale, Entonces el proyecto queda en \`draft\` y se ve «Tu proyecto volvió a borrador.».
  2. Dado un equipo de 4 con proyecto enviado, Cuando una persona sale, Entonces sigue enviado (unitaria «no toca un enviado si el equipo tiene 3 integrantes»).
  3. ❓ Pregunta abierta para Esteban: si al entrar una tercera persona el proyecto vuelve solo a enviado o hay que reenviarlo; y si aplica cuando un admin mueve a alguien (\`HU-AD-02b CA-3\`).
- **Escenarios de fallo / imprevistos:**
  1. Dado un proyecto enviado de un equipo de 3, Cuando un integrante sale y quedan 2, Entonces el proyecto vuelve a «Borrador» y se muestra «Tu proyecto volvió a borrador.». **Pasó** el 26 dic (spec 10, \`CP-PR-012\`).
  2. Dado que el proyecto volvió a borrador, Cuando el equipo vuelve a tener 3 y lo envía, Entonces debe poder enviarse otra vez. ❓ Pregunta abierta para Esteban.
  3. Dado que el lead saca a un integrante de un equipo de 3 con proyecto enviado, Cuando quedan 2, Entonces debe aplicarse la misma regla 12 (falta E2E).
- **Trazabilidad para ISTQB:** cubren hoy \`CP-PR-012\` del spec 10 (mismo ID que en \`docs/qa/\`) y unitarias del bloque «regla 12». Falta: E2E del límite de 4 a 3, y regla 12 cuando el lead saca a un miembro o un admin mueve a alguien.

#### HU-EQ-005 · Regenerar código
- **Historia:** *Como lead, quiero regenerar el código de invitación de mi equipo, para que el código viejo deje de servir si se compartió con quien no debía.* (Equivale a \`HU-EQ-04a\`.)
- **Criterios de aceptación (CA):**
  1. Dado que soy \`lead\`, Cuando regenero, Entonces el código anterior da «El código de invitación no es válido.».
  2. Dado que soy \`member\`, Cuando intento regenerar, Entonces veo «Solo el lead puede hacer eso.».
  3. ❓ Pregunta abierta para Esteban: si se permite regenerar después del cierre.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-EQ-014\`, \`CP-EQ-015\`. Falta: regenerar después del cierre.

#### HU-EQ-006 · Sacar a un miembro
- **Historia:** *Como lead, quiero sacar a un miembro de mi equipo, para controlar quién está en el equipo.* (Equivale a \`HU-EQ-04b\`.)
- **Criterios de aceptación (CA):**
  1. Dado que soy \`lead\`, Cuando saco a un \`member\`, Entonces deja de estar en el equipo.
  2. Dado que soy \`member\`, Cuando intento sacar a otro, Entonces se rechaza.
  3. Dado el evento cerrado, Cuando intento sacar a alguien, Entonces se rechaza. **D11:** HTTP 500 por solicitud directa.
  4. ❓ Pregunta abierta para Esteban: si la persona sacada puede volver con el mismo código.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-EQ-015\`, \`CP-EQ-016\`, \`CP-CI-010 / CP-CI-011\`. Falta: efecto sobre la regla 12 cuando el lead saca a alguien de un equipo de 3.

#### HU-EQ-007 · Buscar equipo
- **Historia:** *Como participante sin equipo, quiero aparecer en \`/buscar-equipo\` y ver a las demás personas que buscan, con un filtro por habilidad, para formar un equipo.* (Equivale a \`HU-EQ-05\`.)
- **Criterios de aceptación (CA):**
  1. Dado personas que buscan equipo, Cuando otra persona abre \`/buscar-equipo\`, Entonces las ve con sus habilidades y link a su perfil.
  2. Dado un filtro por habilidad, Cuando lo aplico, Entonces solo veo a quienes la tienen.
  3. Dado que soy juez, Cuando abro \`/buscar-equipo\`, Entonces veo 404 (**D5** en producción).
  4. Dado que soy admin, Cuando la abro, Entonces veo la lista.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-EQ-020\`, \`CP-EQ-021\`. Falta: filtro sin tildes (pregunta abierta).

#### HU-EQ-008 · Ver mi equipo y cuántos faltan
- **Historia:** *Como participante, quiero ver en \`/equipo\` mis compañeros, el código y cuántos miembros faltan para poder entregar, para saber si mi equipo ya puede enviar el proyecto.* (Equivale a \`HU-EQ-06\`.)
- **Criterios de aceptación (CA):**
  1. Dado un equipo de 2, Cuando abro \`/equipo\`, Entonces veo «Tu equipo necesita al menos 3 integrantes para entregar.».
  2. Dado un equipo de 3, Cuando abro \`/equipo\`, Entonces veo «El equipo ya puede entregar.».
  3. Dado el evento cerrado, Cuando abro \`/equipo\`, Entonces veo «Las entregas ya cerraron.».
  4. Dado que no tengo equipo, Cuando abro \`/equipo\`, Entonces veo crear o unirme.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-EQ-023\`, \`CP-EQ-032\`, \`CP-CI-019\`. Falta: nada crítico identificado.

### Área 4: Proyectos (HU-PR)

#### HU-PR-001 · Crear y editar borrador
- **Historia:** *Como miembro del equipo, quiero crear y editar el borrador del proyecto de mi equipo en \`/proyecto\`, para ir armando la entrega sin presión.* (Equivale a \`HU-PR-01\`.)
- **Criterios de aceptación (CA):**
  1. Dado un equipo sin proyecto, Cuando lo creo, Entonces queda un proyecto en \`draft\`.
  2. Dado un borrador, Cuando otro integrante lo edita, Entonces los cambios se guardan.
  3. Dado un equipo que ya tiene proyecto, Cuando se intenta crear otro, Entonces se rechaza (unitaria «un equipo no puede tener dos proyectos»).
  4. Dado que no tengo equipo, Cuando abro \`/proyecto\`, Entonces veo «Primero armá tu equipo.» y el enlace «Ir a mi equipo».
  5. Dado un equipo de 2, Cuando guarda borrador, Entonces se permite guardar pero no enviar (spec 10).
- **Escenarios de fallo / imprevistos:**
  1. Dado que no tengo equipo, Cuando abro \`/proyecto\`, Entonces veo «Primero armá tu equipo.» y «Ir a mi equipo». **Pasó** (\`CP-PR-002\`).
  2. Dado un nombre de 100 caracteres, Cuando guardo el borrador, Entonces se guarda; con 101 (saltando el límite del navegador) el servidor responde «El nombre no puede pasar de 100 caracteres.» y se conserva el valor anterior. **Pasó** (\`CP-PR-022\`, nuevo).
  3. Dado un problema o una solución de 3001 caracteres, Cuando guardo, Entonces se rechaza con «El problema no puede pasar de 3000 caracteres.» o «La solución no puede pasar de 3000 caracteres.»; con 3000 se guarda. **Pasó** (\`CP-PR-023\`, nuevo).
  4. Dado un participante de otro equipo, Cuando abre \`/proyecto\`, Entonces ve su propio proyecto vacío y nunca el del otro equipo. **Pasó** (\`CP-PR-014\`, \`CP-PR-021\`).
- **Trazabilidad para ISTQB:** cubren hoy spec 10 (\`CP-PR-002\`, \`CP-PR-003\`, \`CP-PR-022\` y \`CP-PR-023\`) y unitarias «guardar borrador». Falta: E2E de crear borrador, otro miembro edita (\`CP-PR-013\`), guardar todos los campos (\`CP-PR-019\`).

#### HU-PR-002 · Enviar proyecto
- **Historia:** *Como miembro de un equipo de 3 a 6 personas, quiero enviar nuestro proyecto cuando esté completo, para que los jueces lo evalúen.* (Equivale a \`HU-PR-02\`.)
- **Criterios de aceptación (CA):**
  1. Dado nombre, problema, solución, \`repo_url\` válida y equipo de 3, Cuando envío, Entonces queda «Enviado» y \`submitted_at\` guarda la hora.
  2. Dado un equipo de 2, Cuando intento enviar, Entonces se rechaza y sigue «Borrador».
  3. Dado un equipo de 6 completo, Cuando envío, Entonces se acepta.
  4. Dado que falta un campo obligatorio, Cuando envío, Entonces se rechaza.
  5. ❓ Pregunta abierta para Esteban: si una \`repo_url\` \`http://\` o de un sitio que no es GitHub es válida.
- **Escenarios de fallo / imprevistos:**
  1. Dado un equipo de 3 con nombre, problema, solución y repositorio vacíos, Cuando envío, Entonces veo «Faltan requisitos para enviar.» y los mensajes de cada campo; el proyecto no queda enviado. **Pasó** (\`CP-PR-008\`).
  2. Dado un nombre con solo espacios, Cuando envío, Entonces se trata como vacío y veo «Poné el nombre del proyecto.». **Pasó** (\`CP-PR-008\`).
  3. Dado un borrador completo de un equipo de 2, Cuando intento enviarlo, Entonces veo «Para enviar el proyecto el equipo necesita al menos 3 personas.» y sigue en «Borrador». **Pasó** (\`CP-PR-005\`).
  4. Dado un repositorio \`ftp://\`, \`javascript:\` o sin esquema, Cuando envío, Entonces veo «Revisá los campos marcados.» y «Repositorio tiene que ser un link http(s).», y no queda enviado. **Pasó** (\`CP-PR-009\`).
- **Trazabilidad para ISTQB:** cubren hoy spec 10 (envío incompleto, equipo de 2, envío con 3) y unitarias «enviar proyecto» y «campos obligatorios». Los campos obligatorios por separado (\`CP-PR-008\`) ya tienen E2E desde el 26 dic. Falta: E2E de equipo de 6 (\`CP-PR-007\`) y solicitud directa con equipo de 2 (\`CP-PR-006\`).

#### HU-PR-003 · Editar y reenviar antes del cierre
- **Historia:** *Como miembro del equipo, quiero corregir y reenviar el proyecto antes del cierre, para mejorar la entrega hasta el último momento.* (Equivale a \`HU-PR-03\`.)
- **Criterios de aceptación (CA):**
  1. Dado un proyecto enviado, Cuando lo edito, Entonces el botón dice «Guardar cambios» y se guarda.
  2. Dado un proyecto enviado, Cuando lo reenvío, Entonces \`submitted_at\` cambia al último envío.
  3. Dado un enviado, Cuando intento dejar vacío un obligatorio, Entonces se rechaza (unitaria).
  4. ❓ Pregunta abierta para Esteban: si al editar sin reenviar sigue \`submitted\` o vuelve a \`draft\`.
- **Escenarios de fallo / imprevistos:**
  1. Dado un proyecto enviado, Cuando lo edito y guardo, Entonces el botón dice «Guardar cambios» y aparece la confirmación. **Pasó** (flujo del spec 10).
  2. Dado un proyecto enviado, Cuando borro un campo obligatorio y guardo, Entonces debe rechazarse (probado en unitarias; falta E2E).
  3. Dado un proyecto enviado, Cuando otro equipo intenta editarlo, Entonces no puede; desde la pantalla \`/proyecto\` siempre muestra el proyecto propio. **Pasó** en parte (\`CP-PR-014\`).
- **Trazabilidad para ISTQB:** cubre hoy spec 10 (editar enviado y «Guardar cambios»). Falta: E2E de reenvío y \`submitted_at\` (\`CP-PR-010\`), editar sin reenviar (\`CP-PR-011\`).

#### HU-PR-004 · Video y links
- **Historia:** *Como miembro del equipo, quiero poner el link de mi video (YouTube, Loom o Drive) en vez de subirlo, para no depender de la plataforma para guardar archivos pesados.* (Equivale a \`HU-PR-04\`.)
- **Criterios de aceptación (CA):**
  1. Dado un link de YouTube, Cuando guardo, Entonces se guarda.
  2. Dado el formulario, Cuando busco subir un video, Entonces no existe ese campo.
  3. Dado un link \`javascript:alert(1)\`, Cuando guardo, Entonces no se guarda o no se ejecuta.
  4. ❓ Pregunta abierta para Esteban: si se acepta un link de Vimeo.
- **Escenarios de fallo / imprevistos:**
  1. Dado un link de demo \`ftp://\` o de video \`javascript:alert(1)\`, Cuando envío, Entonces veo «Demo tiene que ser un link http(s).» o «Video tiene que ser un link http(s).» y no se envía. **Pasó** (\`CP-PR-009\`, \`CP-PR-016\`).
  2. Dado un link peligroso guardado, Cuando alguien abre el detalle, Entonces no debe ejecutarse (falta \`CP-PR-017\`).
- **Trazabilidad para ISTQB:** cubren hoy unitarias «valida los links y devuelve fieldErrors». Desde el 26 dic hay E2E de links de demo y video que no son http(s) (\`CP-PR-016\`, en parte). Falta: \`CP-PR-017\`, \`CP-PR-020\`.

#### HU-PR-005 · Privacidad del proyecto antes del cierre
- **Historia:** *Como miembro del equipo, quiero que ninguna persona de otro equipo vea ni edite nuestro proyecto antes del cierre, para que nadie copie nuestro trabajo.* (Equivale a \`HU-PR-05\`.)
- **Criterios de aceptación (CA):**
  1. Dado que estoy en otro equipo, Cuando abro \`/proyecto\`, Entonces veo solo el de mi equipo.
  2. Dado una solicitud directa para editar el proyecto de otro equipo, Cuando se procesa, Entonces se rechaza.
  3. Dado el id del proyecto de otro equipo, Cuando abro \`/proyectos/[id]\` antes del cierre, Entonces no veo sus datos.
- **Escenarios de fallo / imprevistos:**
  1. Dado el proyecto enviado del equipo A, Cuando el líder del equipo B abre \`/proyecto\`, Entonces ve su propio formulario vacío, sin el nombre del proyecto ni del equipo A. **Pasó** (\`CP-PR-014\`, \`CP-PR-021\`).
  2. Dado el id del proyecto del equipo A, Cuando un participante de otro equipo abre \`/proyectos/[id]\` antes del cierre, Entonces ve «No encontramos esa página» (HTTP 404). **Pasó** (\`CP-GA-002\`).
  3. Dado un borrador del equipo A, Cuando otro equipo o un juez abre su detalle por id, Entonces ve «No encontramos esa página». **Pasó** (\`CP-GA-009\`, nuevo).
- **Trazabilidad para ISTQB:** cubre hoy parcialmente spec 10 (otro participante no ve el proyecto en la galería). Desde el 26 dic hay E2E de \`CP-PR-014\` y \`CP-PR-021\` desde la pantalla.

#### HU-PR-006 · Cierre de entregas
- **Historia:** *Como organizador de ZEEK, quiero que las entregas se cierren solas a la hora definida y que los proyectos queden en solo lectura, para que todos los equipos tengan el mismo plazo.* (Equivale a \`HU-CI-01\`, \`HU-CI-02\` y \`HU-CI-04\`.)
- **Criterios de aceptación (CA):**
  1. Dado el evento cerrado según la hora del servidor, Cuando un miembro intenta crear, editar o enviar, Entonces se rechaza.
  2. Dado el cierre, Cuando abro \`/proyecto\`, Entonces veo «Las entregas cerraron. El proyecto queda en modo lectura.» y no hay botón «Enviar proyecto».
  3. Dado que falta 1 minuto para el cierre, Cuando envío, Entonces se acepta.
  4. Dado un proyecto en \`draft\` al cierre, Cuando un juez abre \`/jueces\`, Entonces no aparece.
  5. ❓ Pregunta abierta para Esteban: qué pasa en el instante exacto del cierre y si un evento sin fecha nunca cierra.
- **Escenarios de fallo / imprevistos:**
  1. Dado el evento cerrado, Cuando un integrante abre \`/proyecto\`, Entonces ve «Las entregas cerraron. El proyecto queda en modo lectura.» y no hay botón «Enviar proyecto». **Pasó** en fase de cierre (\`CP-CI-002\`, \`CP-CI-019\`).
  2. Dado el evento cerrado, Cuando se intenta guardar o enviar por solicitud directa, Entonces debe rechazarse (falta E2E \`CP-CI-007\`).
  3. Dado un borrador al cierre, Cuando un juez abre \`/jueces\`, Entonces no debe aparecer (falta \`CP-CI-013\`).
- **Trazabilidad para ISTQB:** cubren hoy spec 10 (\`CP-CI-002 y CP-CI-019\`, modo lectura) y unitarias «rechaza después de la fecha de cierre», \`tests/events/service.test.ts\`. Falta: E2E de un minuto antes/después (\`CP-CI-003\`, \`CP-CI-004\`), crear tras cierre (\`CP-CI-006\`), solicitud directa (\`CP-CI-007\`), borrador no llega a jueces (\`CP-CI-013\`), cuenta regresiva (\`CP-CI-016\`).

### Área 5: Galería pública y detalle de proyectos (HU-GA)

#### HU-GA-001 · Participante antes del cierre
- **Historia:** *Como participante, quiero ver solo el proyecto de mi equipo antes del cierre, para que nadie copie nuestro trabajo.* (Equivale a \`HU-GA-01\`.)
- **Criterios de aceptación (CA):**
  1. Dado el evento abierto, Cuando abro \`/proyectos\`, Entonces veo solo el proyecto de mi equipo.
  2. Dado el id de otro proyecto, Cuando abro \`/proyectos/[id]\`, Entonces no veo sus datos.
  3. ❓ Pregunta abierta para Esteban: si la respuesta debe ser 404 o 403.
- **Escenarios de fallo / imprevistos:**
  1. Dado el id de un proyecto de otro equipo, Cuando lo abro por URL directa antes del cierre, Entonces veo «No encontramos esa página» y la respuesta es HTTP 404. **Pasó** (\`CP-GA-002\`).
  2. Dado un id que no existe, Cuando abro \`/proyectos/[id]\`, Entonces veo «No encontramos esa página». **Pasó** (\`CP-GA-007\`).
  3. Dado que no inicié sesión, Cuando abro \`/proyectos\` o un detalle, Entonces voy a \`/login?next=\`. **Pasó** (\`CP-GA-005\`, \`CP-AU-018\`).
- **Trazabilidad para ISTQB:** cubre hoy spec 10 (propio equipo ve su proyecto; externo no lo ve). Desde el 26 dic hay E2E de detalle ajeno por id directo (\`CP-GA-002\`, HTTP 404).

#### HU-GA-002 · Juez o admin antes del cierre
- **Historia:** *Como juez o admin, quiero ver todos los proyectos enviados antes del cierre, para ir revisando.* (Equivale a \`HU-GA-02\`.)
- **Criterios de aceptación (CA):**
  1. Dado el evento abierto, Cuando abro \`/proyectos\` como juez o admin, Entonces veo todos los enviados y ningún borrador.
  2. Dado un borrador, Cuando el juez abre su detalle, Entonces no ve sus datos. El avance del #64 indica que el admin sí abre el detalle de borradores.
  3. ❓ Pregunta abierta para Esteban: qué ve un juez sin asignación al evento antes del cierre (la unitaria dice que no ve nada).
- **Escenarios de fallo / imprevistos:**
  1. Dado un borrador, Cuando un juez abre \`/proyectos\` o el detalle del borrador por id, Entonces no lo ve y el detalle muestra «No encontramos esa página». **Pasó** (\`CP-GA-009\`, nuevo).
  2. Dado un juez, Cuando abre la galería antes del cierre, Entonces debe ver todos los enviados (falta E2E \`CP-GA-003\` para juez).
- **Trazabilidad para ISTQB:** cubre hoy spec 10 (admin ve el proyecto enviado) y unitarias de visibilidad. Desde el 26 dic hay E2E de borrador por id para juez y otro equipo (\`CP-GA-009\`, nuevo). Falta: juez en la galería (\`CP-GA-003\`).

#### HU-GA-003 · Galería después del cierre
- **Historia:** *Como usuario con sesión, quiero ver la galería de proyectos enviados después del cierre, para conocer lo que construyeron los equipos.* (Equivale a \`HU-GA-03\`.)
- **Criterios de aceptación (CA):**
  1. Dado el evento cerrado y sesión iniciada, Cuando abro \`/proyectos\`, Entonces veo todos los enviados y ningún borrador.
  2. Dado que no tengo sesión, Cuando abro \`/proyectos\`, Entonces voy a \`/login\`.
  3. Dado el detalle de un enviado, Cuando lo abro, Entonces veo nombre, problema, solución, links y equipo, sin correos ni notas.
  4. ❓ Pregunta abierta para Esteban: confirmar que la galería se abre a todos solo después del cierre (decisión pendiente del plan).
- **Escenarios de fallo / imprevistos:**
  1. Dado que no tengo sesión, Cuando abro \`/proyectos\` o un detalle, Entonces voy a \`/login?next=\` y no veo datos. **Pasó** en fase abierta y en fase de cierre (\`CP-GA-005\`).
  2. Dado el evento cerrado, Cuando un participante abre \`/proyectos\`, Entonces debe ver todos los enviados y ningún borrador (falta E2E \`CP-GA-004\`).
- **Trazabilidad para ISTQB:** no hay E2E de la galería en fase de cierre (el spec 10 solo revisa \`/proyecto\` tras el cierre). Unitarias: «después del cierre el participante ve todos los enviados». Desde el 26 dic hay E2E de \`CP-GA-005\` (sin sesión) y \`CP-GA-007\` (proyecto inexistente). Falta: \`CP-GA-004\`, \`CP-GA-006\`.

### Área 6: Invitaciones de jueces y administradores (HU-IN)

#### HU-IN-001 · Crear invitación
- **Historia:** *Como admin, quiero invitar a una persona como juez o como admin desde \`/admin/jueces\` y copiar su link, para que pueda entrar aunque el dominio de correo todavía no esté conectado.* (Equivale a \`HU-AU-05\`.)
- **Criterios de aceptación (CA):**
  1. Dado que soy admin, Cuando invito un correo con rol \`judge\` o \`admin\`, Entonces se crea una invitación con token único que vence a los 7 días y se muestra un link con \`/invitacion/\`.
  2. Dado «Copiar link», Cuando lo abro en otro navegador, Entonces llego a esa invitación.
  3. Dado que soy participante o juez, Cuando intento crear una invitación, Entonces se rechaza.
- **Escenarios de fallo / imprevistos:**
  1. Dado un correo «correo-invalido», «sin-arroba.zeek-qa.test» o «a@b», Cuando creo la invitación (sin la validación del navegador), Entonces veo «Escribí un correo válido.» y no se genera link. **Pasó** (\`CP-AU-039\`, nuevo).
  2. Dado el correo vacío, Cuando pulso «Crear invitación», Entonces el navegador exige el campo y no se genera link. **Pasó** (\`CP-AU-039\`).
  3. Dado un correo ya invitado, Cuando lo invito otra vez, Entonces se muestra «Invitación creada. Copiá el link para mandarlo.», el link es distinto y quedan 2 filas. ❓ Pregunta abierta para Esteban: si debe rechazarse o reutilizar el link (\`CP-AU-040\`, nuevo).
  4. Dado un participante o juez, Cuando intenta crear una invitación, Entonces debe rechazarse (falta E2E \`CP-AU-023\`).
- **Trazabilidad para ISTQB:** cubre hoy spec 11 (crear invitación de juez) y unitarias \`tests/invitations/service.test.ts\`. Desde el 26 dic hay E2E de correo inválido (\`CP-AU-039\`, nuevo) y correo repetido (\`CP-AU-040\`, nuevo). Falta: «Copiar link» (\`CP-AU-028\`), invitar sin ser admin (\`CP-AU-023\`), invitación de admin.

#### HU-IN-002 · Aceptar invitación
- **Historia:** *Como juez o admin invitado, quiero abrir mi link \`/invitacion/[token]\` y crear mi contraseña, para entrar con mi propia cuenta sin que nadie me comparta una clave.* (Equivale a \`HU-AU-04\`.)
- **Criterios de aceptación (CA):**
  1. Dado una invitación vigente, Cuando la acepto, Entonces mi cuenta queda con el rol invitado y, si es juez, asignada al evento.
  2. Dado una aceptación correcta, Cuando termina, Entonces llego a \`/login?invitacion=1\` y veo «Invitación aceptada. Entrá con tu correo y contraseña.» (#67).
  3. Dado un link ya usado, Cuando lo abro, Entonces veo «Este link ya se usó.»; si venció, «Este link venció.».
  4. Dado una invitación de más de 7 días, Cuando la abro, Entonces no se crea cuenta.
  5. Dado un participante sin equipo, Cuando acepta, Entonces pasa a \`judge\`; si está en un equipo, la unitaria indica que no lo deja aceptar. ❓ Pregunta abierta para Esteban: confirmar esta regla.
- **Escenarios de fallo / imprevistos:**
  1. Dado un token inexistente, inventado, de 43 caracteres o con \`..%2F\`, Cuando abro \`/invitacion/[token]\`, Entonces veo «Invitación no disponible» y «El link no existe.», sin campo de contraseña. **Pasó** (\`CP-AU-022\`).
  2. Dado un link ya usado, Cuando lo abro otra vez, Entonces veo «Este link ya se usó.» y no hay botón «Aceptar invitación». **Pasó** (\`CP-AU-022\`).
  3. Dado un link usado al que le cambio la última letra, Cuando lo abro, Entonces veo «El link no existe.». **Pasó** (\`CP-AU-022\`).
  4. Dado un link vencido (más de 7 días), Cuando lo abro, Entonces debe indicar que venció (falta E2E \`CP-AU-021\`).
- **Trazabilidad para ISTQB:** cubre hoy spec 11 (aceptación, aviso, reúso) y unitarias de invitaciones. Desde el 26 dic hay E2E de token inventado, usado y alterado (\`CP-AU-022\`). Falta: vencida (\`CP-AU-021\`), participante sin equipo (\`CP-AU-024\`), con equipo (\`CP-AU-025\`).

#### HU-IN-003 · Error en la invitación conserva el nombre
- **Historia:** *Como juez o admin invitado, quiero que mi nombre no se borre si me equivoco al aceptar la invitación, para no tener que escribirlo otra vez.* (Comportamiento del #67; no tiene historia propia en \`docs/qa/\`.)
- **Criterios de aceptación (CA):**
  1. Dado que escribo mi nombre y contraseñas distintas, Cuando envío, Entonces veo el error, el nombre sigue escrito y las contraseñas se borran.
  2. Dado el campo Nombre, Cuando se muestra, Entonces tiene \`type="text"\` y su estilo.
  3. Dado que el servicio rechaza la invitación, Cuando vuelve el formulario, Entonces también conserva el nombre (unitaria).
- **Escenarios de fallo / imprevistos:**
  1. Dado que escribo mi nombre y dos contraseñas distintas, Cuando acepto, Entonces veo el error, el nombre sigue escrito y las contraseñas se borran. **Pasó** (flujo del spec 11).
  2. Dado otro error (nombre vacío o contraseña corta), Cuando vuelve el formulario, Entonces el nombre también debería conservarse (falta probar).
- **Trazabilidad para ISTQB:** cubren hoy spec 11 (conservar el nombre tras error: nuevo, sin caso en \`docs/qa/\`) y \`tests/invitations/accept-action.test.ts\` (2). Falta: documentar el caso en \`docs/qa/\` y probar otros errores (nombre vacío, contraseña corta).

### Área 7: Jueces y calificación de proyectos (HU-JZ)

#### HU-JZ-001 · Lista de proyectos del juez
- **Historia:** *Como juez, quiero ver en \`/jueces\` solo los proyectos enviados del evento que me asignaron, para calificar únicamente lo que se entregó.* (Equivale a \`HU-JZ-01\`.)
- **Criterios de aceptación (CA):**
  1. Dado un proyecto enviado y otro en borrador, Cuando abro \`/jueces\`, Entonces veo solo el enviado.
  2. Dado que no tengo asignación, Cuando abro \`/jueces\`, Entonces no veo proyectos.
  3. Dado que veo un proyecto, Cuando intento editarlo, Entonces se rechaza.
  4. Dado que califiqué algunos, Cuando abro \`/jueces\`, Entonces veo cuántos me faltan.
- **Escenarios de fallo / imprevistos:**
  1. Dado un proyecto en borrador, Cuando el juez abre \`/jueces\`, Entonces no aparece; si abre \`/jueces/[id]\` del borrador, ve «No encontramos esa página» y no hay «Guardar notas». **Pasó** (\`CP-JZ-002\`).
  2. Dado un participante, Cuando abre \`/jueces\` o \`/jueces/[id]\`, Entonces ve «No encontramos esa página». **Pasó** (\`CP-AU-016\`).
  3. Dado un juez sin asignación, Cuando abre \`/jueces\`, Entonces no ve proyectos (falta E2E \`CP-JZ-003\`).
- **Trazabilidad para ISTQB:** cubre hoy spec 11 (el juez ve el proyecto enviado) y unitarias «lista de proyectos del juez» y \`progress.test.ts\`. Desde el 26 dic hay E2E de \`CP-JZ-002\` (borrador). Falta: \`CP-JZ-003\`, \`CP-JZ-004\`, \`CP-JZ-013\`.

#### HU-JZ-002 · Calificar por criterios
- **Historia:** *Como juez, quiero calificar un proyecto del 1 al 5 en cada criterio y dejar un comentario opcional, para dar una evaluación justa y comparable.* (Equivale a \`HU-JZ-02\`.)
- **Criterios de aceptación (CA):**
  1. Dado un proyecto enviado, Cuando pongo notas de 1 a 5 en los 5 criterios, Entonces quedan guardadas y siguen al recargar.
  2. Dado una nota 0, 6 o texto, Cuando guardo, Entonces se rechaza; 1 y 5 se aceptan.
  3. Dado que no escribo comentario, Cuando guardo, Entonces se acepta.
  4. Dado el formulario, Cuando lo abro, Entonces veo Problema, Solución, Ejecución técnica, Impacto y Presentación.
  5. Dado que guardo dos veces, Cuando reviso, Entonces hay una sola nota por juez, proyecto y criterio.
  6. ❓ Pregunta abierta para Esteban: si se aceptan notas con decimales.
- **Escenarios de fallo / imprevistos:**
  1. Dado un proyecto enviado, Cuando guardo notas 1 o 5 en todos los criterios, Entonces veo «Notas guardadas.» y siguen al recargar. **Pasó** (\`CP-JZ-006\`).
  2. Dado una nota 0, 6 o vacía (agregada al selector y sin validación del navegador), Cuando guardo, Entonces veo «Las notas tienen que ser números enteros del 1 al 5.» y la nota guardada sigue en 5. **Pasó** (\`CP-JZ-006\`).
  3. Dado un juez que intenta calificar un borrador por id, Cuando lo abre, Entonces ve «No encontramos esa página». **Pasó** (\`CP-JZ-002\`).
- **Trazabilidad para ISTQB:** cubre hoy spec 11 (nota 4 en todos los criterios, comentario, persistencia) y unitarias «rechaza notas fuera de 1 a 5 y criterios ajenos». Desde el 26 dic hay E2E de límites \`CP-JZ-006\`. Falta: \`CP-JZ-007\`, \`CP-JZ-015\`, \`CP-JZ-016\`.

#### HU-JZ-003 · Cambiar notas mientras la calificación está abierta
- **Historia:** *Como juez, quiero cambiar mis notas mientras la calificación siga abierta, para corregir un error o ajustar mi criterio.* (Equivale a \`HU-JZ-03\`.)
- **Criterios de aceptación (CA):**
  1. Dado notas guardadas y calificación abierta, Cuando cambio una nota, Entonces se actualiza sin duplicar.
  2. Dado que el admin cerró la calificación, Cuando intento cambiar una nota, Entonces no puedo (tras cerrar no aparece «Guardar notas»).
  3. Dado una jueza, Cuando intenta cambiar la nota de otro juez, Entonces se rechaza.
- **Escenarios de fallo / imprevistos:**
  1. Dado que el admin cerró la calificación, Cuando el juez abre el proyecto, Entonces ve «La calificación ya cerró. Tus notas quedaron guardadas.», sin «Guardar notas» ni selectores. **Pasó** (\`CP-JZ-009\`).
  2. Dado la calificación cerrada, Cuando el juez intenta guardar por solicitud directa, Entonces debe rechazarse (falta E2E).
- **Trazabilidad para ISTQB:** cubre hoy spec 11 (bloqueo tras cierre) y unitarias «inserta notas nuevas y actualiza las existentes», «después del cierre ningún juez cambia sus notas». Falta: \`CP-JZ-008\`, \`CP-JZ-018\`, cambio por solicitud directa tras el cierre.

#### HU-JZ-004 · Privacidad de las notas
- **Historia:** *Como participante, quiero tener la certeza de que ni yo ni nadie de mi equipo ve las notas de los jueces, para que la evaluación sea justa.* (Equivale a \`HU-JZ-04\`.)
- **Criterios de aceptación (CA):**
  1. Dado un equipo calificado, Cuando un participante abre \`/proyecto\` o \`/proyectos/[id]\`, Entonces no ve notas ni promedios.
  2. Dado un juez, Cuando abre un proyecto que otro juez calificó, Entonces ve solo sus notas.
  3. Dado un participante, Cuando pide un CSV de notas, Entonces recibe 404.
- **Escenarios de fallo / imprevistos:**
  1. Dado un participante, Cuando pide \`/admin/exportar/notas\`, Entonces recibe 404. **Pasó** (flujo del spec 11).
  2. Dado un juez, Cuando pide \`/admin/exportar/notas\`, Entonces recibe 404 y la respuesta no trae correos. **Pasó** (\`CP-AD-016\`).
  3. Dado un juez, Cuando abre un proyecto que otro juez calificó, Entonces ve solo sus notas (falta \`CP-JZ-010\`).
- **Trazabilidad para ISTQB:** cubre hoy spec 11 (participante recibe 404 en CSV de notas) y unitarias «cada juez ve solo sus propias notas», «un participante no puede ver ni guardar notas». Falta: \`CP-JZ-010\`, \`CP-JZ-011\` desde la pantalla.

#### HU-JZ-005 · Promedios para el admin
- **Historia:** *Como admin, quiero ver el promedio por proyecto y por criterio y cuántos jueces calificaron cada uno, para saber el resultado y detectar proyectos con pocas notas.* (Equivale a \`HU-JZ-05\`.)
- **Criterios de aceptación (CA):**
  1. Dado notas conocidas, Cuando abro \`/admin/proyectos\`, Entonces el promedio coincide con el cálculo manual.
  2. Dado un proyecto sin notas, Cuando lo miro, Entonces no aparece un promedio inventado.
  3. ❓ Pregunta abierta para Esteban: cómo cuenta el promedio si un juez calificó solo algunos criterios.
- **Escenarios de fallo / imprevistos:**
  1. Dado un proyecto calificado con 4, Cuando el admin abre \`/admin/proyectos\`, Entonces la fila muestra «4.00». **Pasó** (\`CP-AD-009\`).
  2. Dado un juez o participante, Cuando abre \`/admin/proyectos\`, Entonces ve «No encontramos esa página». **Pasó** (\`CP-AU-019\`, \`CP-AU-015\`).
  3. Dado un proyecto sin notas, Cuando el admin lo mira, Entonces no debe aparecer un promedio inventado (falta \`CP-JZ-012\`).
- **Trazabilidad para ISTQB:** cubre hoy spec 11 (fila con «4.00») y unitarias de promedios. Falta: \`CP-JZ-012\`, \`CP-JZ-019\`, promedio por criterio en pantalla.

### Área 8: Panel de administración, cierre de registro/calificación y exportaciones CSV (HU-AD)

#### HU-AD-001 · Totales y búsqueda de participantes
- **Historia:** *Como admin, quiero ver los totales y la lista de participantes con búsqueda, para saber cómo va el challenge.* (Equivale a \`HU-AD-01\`.)
- **Criterios de aceptación (CA):**
  1. Dado datos de prueba, Cuando abro \`/admin\`, Entonces los totales coinciden con las listas.
  2. Dado una búsqueda, Cuando busco, Entonces la lista se reduce a coincidencias de nombre o correo.
  3. Dado una búsqueda sin resultados, Cuando busco, Entonces se avisa que no hay resultados.
  4. Dado un participante o juez, Cuando abre \`/admin\`, Entonces ve 404.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-AD-001\`, \`CP-AD-002\`, \`CP-AD-003 / CP-AD-020\`. Falta: nada crítico identificado.

#### HU-AD-002 · Asignar y mover personas entre equipos
- **Historia:** *Como admin, quiero asignar a una persona sin equipo a un equipo con cupo y mover personas entre equipos, para ayudar a quienes no consiguieron equipo y corregir equipos mal armados.* (Equivale a \`HU-AD-02a\` y \`HU-AD-02b\`.)
- **Criterios de aceptación (CA):**
  1. Dado una persona sin equipo y un equipo con cupo, Cuando la asigno, Entonces queda como \`member\`.
  2. Dado un equipo con 6, Cuando intento asignar o mover, Entonces se rechaza.
  3. Dado una persona juez o admin, Cuando intento asignarla, Entonces se rechaza.
  4. Dado un movimiento, Cuando reviso, Entonces la persona está en un solo equipo.
  5. ❓ Pregunta abierta para Esteban: si mover a alguien de un equipo de 3 con proyecto enviado lo devuelve a borrador, y si el admin puede mover después del cierre.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-AD-006\`, \`CP-AD-007\`, \`CP-AD-008\`. Falta: \`CP-AD-021\` ([NO-EJEC]) y regla 12 tras mover.

#### HU-AD-003 · Editar participante y generar link de recuperación
- **Historia:** *Como admin, quiero editar los datos básicos de un participante y generar su link de recuperación, para corregir datos y ayudar a quien olvidó su contraseña.* (Equivale a \`HU-AD-06\` y \`HU-AD-07\`.)
- **Criterios de aceptación (CA):**
  1. Dado un dato mal escrito, Cuando lo corrijo, Entonces el perfil muestra el dato nuevo.
  2. Dado un participante, Cuando intenta editar o generar link de otra persona, Entonces se rechaza.
  3. Dado un link generado y usado, Cuando se abre otra vez, Entonces veo «El link venció o ya se usó. Pedí uno nuevo.».
  4. ❓ Pregunta abierta para Esteban: qué campos puede editar el admin.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-AD-004\`, \`CP-AD-030\`, \`CP-AD-005 / CP-AD-033\`, \`CP-AD-029\`, \`CP-AD-032\`. Falta: \`CP-AD-031\`.

#### HU-AD-004 · Exportar participantes y equipos
- **Historia:** *Como admin, quiero descargar en un clic el CSV de participantes, con la opción «solo con consentimiento», y el de equipos, para entregar a los patrocinadores solo los datos autorizados.* (Equivale a \`HU-AD-03a\` y \`HU-AD-03b\`.)
- **Criterios de aceptación (CA):**
  1. Dado que soy admin, Cuando descargo participantes, Entonces sale \`participantes-AAAA-MM-DD.csv\` con las columnas del plan.
  2. Dado «solo con consentimiento», Cuando descargo, Entonces no aparece quien no aceptó.
  3. Dado tildes y eñes, Cuando abro en Excel, Entonces se ven bien (UTF-8 con BOM).
  4. Dado una celda que empieza con \`=\`, Cuando se abre en Excel, Entonces queda como texto.
  5. Dado un participante o juez, Cuando pide la exportación, Entonces no salen datos.
- **Trazabilidad para ISTQB:** cubren hoy \`CP-AD-011 / CP-AD-012\`, \`CP-AD-013\`, \`CP-AD-014\`, \`CP-AD-015\`, \`CP-AD-016\`. Falta: \`CP-AD-022\`, \`CP-AD-023\`.

#### HU-AD-005 · Exportar proyectos y notas de jueces
- **Historia:** *Como admin, quiero descargar el CSV de proyectos y el de notas de jueces, para tener un plan B si la calificación en la plataforma falla.* (Equivale a \`HU-AD-05\`; incluye los cambios del #66.)
- **Criterios de aceptación (CA):**
  1. Dado proyectos enviados, Cuando descargo proyectos, Entonces trae nombre, equipo, integrantes con correo, problema, solución, links, estado y fecha de envío.
  2. Dado notas guardadas, Cuando descargo notas, Entonces trae proyecto, juez, criterio, nota, comentario y promedio.
  3. Con el #66: la fecha de envío sale en hora de Costa Rica (\`AAAA-MM-DD HH:mm\`), hay una columna por criterio en el orden del evento y el archivo se llama \`notas-AAAA-MM-DD.csv\`.
  4. Dado un proyecto sin notas, Cuando descargo, Entonces no se inventa un promedio.
  5. Dado un participante, Cuando pide estos CSV, Entonces recibe 404.
  6. ❓ Pregunta abierta para Esteban: cómo vuelven al resultado oficial las notas escritas en Excel.
- **Escenarios de fallo / imprevistos:**
  1. Dado un participante, Cuando pide \`/admin/exportar/proyectos\` o \`/admin/exportar/notas\`, Entonces recibe 404. **Pasó** (flujo del spec 11).
  2. Dado un juez, Cuando pide los CSV de proyectos, notas, participantes o equipos, Entonces recibe 404 sin correos. **Pasó** (\`CP-AD-016\`).
  3. Dado un visitante sin sesión, Cuando pide \`/admin/exportar/notas\`, Entonces recibe una redirección o 404 y ningún correo. **Pasó** (\`CP-AU-018\`).
  4. Dado el #66, Cuando se descargan los CSV, Entonces deben cumplir hora de Costa Rica, una columna por criterio y nombre \`notas-AAAA-MM-DD.csv\` (sin E2E).
- **Trazabilidad para ISTQB:** cubre hoy spec 11 (descarga y 404 para participante) sobre #67, sin #66; unitarias \`tests/admin/export.test.ts\`. Falta: E2E de columnas, hora y nombre de archivo del #66, \`CP-AD-028\`.

#### HU-AD-006 · Cerrar la calificación
- **Historia:** *Como admin, quiero cerrar la calificación cuando los jueces terminen, para que las notas ya no cambien y se puedan decidir los resultados.* (Equivale a \`HU-AD-04\`; incluye la confirmación del #67.)
- **Criterios de aceptación (CA):**
  1. Dado que pulso «Cerrar calificación», Cuando aparece «¿Cerrar la calificación?…», Entonces si cancelo sigue «Calificación: abierta».
  2. Dado la confirmación, Cuando acepto, Entonces se ve «Calificación: cerrada» y desaparece el botón.
  3. Dado la calificación cerrada, Cuando un juez abre su proyecto, Entonces no puede guardar notas.
  4. Dado un juez o participante, Cuando intenta cerrar por solicitud directa, Entonces se rechaza (la acción usa \`requireRole("admin")\`).
  5. La calificación cerrada no se puede reabrir desde el panel (avance del #67).
- **Escenarios de fallo / imprevistos:**
  1. Dado el diálogo «¿Cerrar la calificación?», Cuando cancelo, Entonces sigue «Calificación: abierta» y el botón sigue visible. **Pasó** (\`CP-AD-010\`).
  2. Dado un juez, Cuando abre \`/admin/proyectos\`, Entonces ve «No encontramos esa página» y no hay botón «Cerrar calificación». **Pasó** (\`CP-AD-025\`, desde la pantalla).
  3. Dado un participante, Cuando abre \`/admin/proyectos\`, Entonces ve «No encontramos esa página». **Pasó** (\`CP-AU-015\`).
  4. Dado un juez o participante, Cuando intenta cerrar por solicitud directa, Entonces debe rechazarse (falta E2E de la solicitud directa).
- **Trazabilidad para ISTQB:** cubre hoy spec 11 (cancelar y confirmar). Desde el 26 dic hay E2E de \`CP-AD-025\` para juez desde la pantalla. Falta: \`CP-AD-025\` por solicitud directa, \`CP-AD-024\` (reabrir).

### Área 9: Accesibilidad, navegación y carga de archivos/fotos (HU-AC)

#### HU-AC-001 · Subir foto de perfil
- **Historia:** *Como participante, quiero subir una foto de perfil, para que me reconozcan en mi equipo y en mi perfil público.* (Equivale a \`HU-PF-02\`; incluye el #65.)
- **Criterios de aceptación (CA):**
  1. Dado una imagen PNG, JPG o WebP de hasta 2 MB, Cuando la subo, Entonces se guarda en Vercel Blob y aparece en mi perfil.
  2. Dado una imagen de más de 2 MB, Cuando la subo, Entonces se rechaza con «La foto no puede pesar más de 2 MB.». Con el #65, el aviso aparece en el navegador antes de enviar, en \`/registro\` y \`/perfil\`.
  3. Dado un GIF o PDF, Cuando lo subo, Entonces se rechaza con «La foto tiene que ser JPG, PNG o WebP.».
  4. Dado un ambiente sin \`BLOB_READ_WRITE_TOKEN\`, Cuando uso el perfil, Entonces funciona sin foto.
  5. Con el #65: las server actions aceptan hasta 4 MB para que llegue una foto de 2 MB.
  6. ❓ Pregunta abierta para Esteban: si exactamente 2 MB (2 097 152 bytes) se acepta.
- **Escenarios de fallo / imprevistos:**
  1. Dado una imagen de más de 2 MB, Cuando la subo, Entonces debe rechazarse con «La foto no puede pesar más de 2 MB.» (sin E2E; el #65 lo revisa en unitarias).
  2. Dado un GIF, PDF o archivo disfrazado de imagen, Cuando lo subo, Entonces debe rechazarse con «La foto tiene que ser JPG, PNG o WebP.» (sin E2E).
  3. Dado que falla la subida a Vercel Blob, Cuando guardo el perfil, Entonces el resto del perfil debe seguir funcionando (sin E2E).
- **Trazabilidad para ISTQB:** cubren hoy \`CP-PF-013\` (sin token) y unitarias de validación de foto; en el #65, \`photo-upload.test.ts\` (revisa texto del código). Falta: \`CP-PF-010\`, \`CP-PF-011\`, \`CP-PF-012\` en navegador con Blob real.

#### HU-AC-002 · Accesibilidad y uso en celular
- **Historia:** *Como usuario, quiero usar todas las pantallas en celular de 360 px, con teclado y buen contraste, para participar sin barreras.* (Requisito transversal del plan: contraste AA, campos con etiqueta, navegable con teclado, diseño primero para celular.)
- **Criterios de aceptación (CA):**
  1. Dado 360 px de ancho, Cuando recorro cada pantalla, Entonces no hay desplazamiento horizontal ni elementos cortados.
  2. Dado solo el teclado, Cuando navego, Entonces llego a todos los campos y botones y veo el foco.
  3. Dado cada campo, Cuando lo reviso, Entonces tiene etiqueta.
  4. Dado una bio larga sin espacios, Cuando se muestra en el perfil público, Entonces no desborda la tarjeta. **Hoy falla: D7.**
- **Escenarios de fallo / imprevistos:**
  1. Dado un celular de 360 px, Cuando abro \`/proyecto\`, \`/proyectos\`, \`/jueces\` o la invitación, Entonces no debe haber desplazamiento horizontal (sin E2E en las áreas nuevas).
  2. Dado un error de validación (por ejemplo «Faltan requisitos para enviar.»), Cuando aparece, Entonces debe poder leerse y asociarse al campo (sin revisión de accesibilidad).
- **Trazabilidad para ISTQB:** cubre hoy \`CP-AU-030 (parcial)\` (360 px en acceso) y \`EXP-03\` (modo oscuro). Falta: \`CP-PF-021\`, \`CP-PR-018\`, \`CP-GA-008\`, \`CP-JZ-017\`, \`CP-AD-019\`, y revisar en navegador los cambios de contraste, foco y menú móvil del #65.

#### HU-AC-003 · Navegación por rol en el encabezado
- **Historia:** *Como usuario con sesión, quiero que el encabezado me muestre los enlaces de mi rol y el botón «Cerrar sesión», para moverme por la plataforma y salir cuando termine.* (Relacionada con \`HU-AU-02 CA-4\`.)
- **Criterios de aceptación (CA):**
  1. Dado un juez, Cuando miro el encabezado, Entonces veo Inicio, Jueces y Perfil.
  2. Dado un admin, Cuando miro el encabezado, Entonces veo Inicio, Admin, Buscar equipo y Perfil.
  3. Dado cualquier rol con sesión, Cuando miro el encabezado, Entonces veo «Cerrar sesión». **Hoy falla: N1.**
- **Escenarios de fallo / imprevistos:**
  1. Dado cualquier rol con sesión, Cuando miro el encabezado, Entonces debe aparecer «Cerrar sesión». **Hoy falla: N1.**
  2. Dado un participante, Cuando miro el encabezado, Entonces no debe mostrar enlaces de juez ni de admin; las rutas nuevas de otros roles responden «No encontramos esa página». **Pasó** para las rutas (\`CP-AU-015\`, \`CP-AU-016\`).
  3. Dado el menú móvil, Cuando lo abro, Entonces debe mostrar los mismos enlaces del rol y «Cerrar sesión» (sin E2E).
- **Trazabilidad para ISTQB:** cubre hoy \`CP-AU-008 / CP-AU-011\` (participante). Falta: verificar enlaces y cierre de sesión por rol, incluido el menú móvil.

### 3.10 Conteo de historias de usuario creadas

| Área | Prefijo | Historias |
| --- | --- | ---: |
| 1. Autenticación, registro y cierre de sesión | \`HU-AU\` | 6 |
| 2. Perfil y perfil público | \`HU-PE\` | 4 |
| 3. Equipos | \`HU-EQ\` | 8 |
| 4. Proyectos | \`HU-PR\` | 6 |
| 5. Galería y detalle | \`HU-GA\` | 3 |
| 6. Invitaciones | \`HU-IN\` | 3 |
| 7. Jueces y calificación | \`HU-JZ\` | 5 |
| 8. Administración, cierre y CSV | \`HU-AD\` | 6 |
| 9. Accesibilidad, navegación y fotos | \`HU-AC\` | 3 |
| **Total** | | **44** |

Las 44 historias de este documento reorganizan las 46 ya documentadas en \`docs/qa/\` en las 9 áreas pedidas (algunas se juntaron, como \`HU-AD-02a\`/\`HU-AD-02b\` y \`HU-AD-06\`/\`HU-AD-07\`) y agregan \`HU-IN-003\` (nombre conservado en la invitación, #67) y \`HU-AC-003\` (navegación por rol, afectada por N1).

### 3.11 Preguntas abiertas para Esteban (PM, gerente de proyecto) reunidas

1. ¿La casilla de consentimiento del registro debe ser obligatoria?
2. ¿Un admin debe poder ver \`/jueces\`? ¿Qué debe pasar con juez y admin en rutas de otro rol?
3. ¿Se confirma que la galería se abre a todos solo después del cierre? ¿Qué ve un juez sin asignación antes del cierre?
4. Si el participante invitado como juez está en un equipo, ¿se bloquea o solo se avisa?
5. Tras volver a borrador por la regla 12, ¿el proyecto vuelve solo a enviado al completar 3 integrantes? ¿Aplica cuando un admin mueve a alguien?
6. ¿Qué \`repo_url\` y qué links de video son válidos (otros dominios, Vimeo)?
7. ¿Se aceptan notas con decimales? ¿Cómo cuenta el promedio si un juez calificó solo algunos criterios?
8. ¿Qué pasa en el instante exacto del cierre y si un evento sin fecha de cierre nunca cierra?
9. ¿Se acepta que rutas protegidas respondan HTTP 200 en producción (D5)?
10. ¿Por cuál cadena llegan a \`dev\` los arreglos: #64/#67 o #62/#66? ¿En qué orden se fusionan #64 y #65?

---

## Rutas para la comparación contra ISTQB

- \`/workspace/qa-local-bp/VALORACION-PRUEBAS-E-HISTORIAS-USUARIO-2026-12-26.md\` (este documento)
- \`/workspace/qa-local-bp/REPORTE-QA-LOCAL-2026-12-25.md\`
- \`/workspace/qa-local-bp/BORRADOR-ISSUES-2026-12-25.md\`
- \`/workspace/qa-local-bp/builder-passport/docs/PLAN.md\`
- \`/workspace/qa-local-bp/builder-passport/docs/qa/\` (en especial \`02-requisitos/\`, \`03-historias-de-usuario/\`, \`04-casos-de-prueba/\`, \`05-trazabilidad/\` y \`08-reportes-y-evaluaciones/\`)
- \`/workspace/qa-local-bp/builder-passport/tests/e2e/specs/\` (specs \`01\` a \`11\`)
- \`/workspace/qa-local-bp/builder-passport/tests/\` (pruebas unitarias)
- \`/workspace/qa-local-bp/builder-passport/src/app/\` (rutas reales)
