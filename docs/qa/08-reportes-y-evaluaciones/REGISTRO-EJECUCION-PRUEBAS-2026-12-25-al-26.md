# Registro de ejecución de pruebas (25 al 26 de diciembre de 2026)

**Estado del documento:** documento oficial, corregido y guardado el 30 de diciembre de 2026 (hora de Costa Rica). Antes se llamaba `DOCUMENTO-EJECUCION-PRUEBAS-2026-12-26.md`.

## Qué es este documento y qué periodo cubre

Este documento **recolecta y explica cómo se hizo la ejecución de las pruebas durante el periodo del 25 al 26 de diciembre de 2026**. Para cada prueba ejecutada en ese rango de fechas guarda los pasos exactos, los datos usados, el resultado esperado, el resultado obtenido y la postcondición (el estado en que queda el sistema y qué hacer después), de modo que cualquier persona entienda a primera vista qué se probó en esas fechas, cómo salió y cómo repetirlo.

> **Ejemplo:** si un compañero quiere repetir la prueba del nombre de proyecto de 101 caracteres, busca la entrada E-07, sigue los mismos pasos y compara lo que ve con el «Resultado obtenido» del 26 de diciembre.

Las postcondiciones se agregaron el 28 de diciembre de 2026 para facilitar la repetición; no cambian los resultados registrados el 25 y 26 de diciembre.

**Fecha:** sábado 26 de diciembre de 2026 (hora de Costa Rica, UTC-6).
**Para:** `Ddm140207` (compañero del equipo), para volver a ejecutar cada caso y marcar si sale **positivo** (Pasó) o **negativo** (Falló).
**Preparado por:** QR (Quality Robot, bot de QA, control de calidad) para Jeshua Venegas.
**Fuente:** rama local `qa/local-e2e-update-2026-12-25`, commit `d8b840d`; specs `tests/e2e/specs/10-proyectos-galeria.spec.ts` (14 pruebas) y `tests/e2e/specs/11-invitaciones-jueces-admin.spec.ts` (11 pruebas); logs de `/tmp/qa14/`.
**Formato:** Markdown normal (no Excel), para pasar los datos después a la plantilla de Jeshua.

> Nota: en el nombre de la carpeta del repositorio el proyecto aparece como `builder-passport`.

## Qué incluye este documento

Solo se incluyen:

1. **Casos nuevos** de los specs 10 y 11 ampliados: **25** entradas (E-01 a E-25).
2. **Casos anteriores con cambio en el resultado o en el proceso:** **15** entradas (E-26 a E-40): N1 en `CP-AU-008 / CP-AU-011`, los que fallan por D1, D2, D4 y D10, los CSV (valores separados por comas) que antes fallaban por D3, la foto del #65 y el CSV del #66.
3. **Casos nuevos surgidos durante las pruebas:** **2** entradas (E-41 y E-42): la invitación repetida al mismo correo y el código HTTP del detalle ajeno.

**No se incluyen** los casos anteriores que pasaron bien y sin cambios.

**Total: 42 entradas.**

## Preparación (igual para todos los casos)

1. Trabajar solo en local: `http://localhost:3000`. No usar el preview ni producción.
2. Desde la raíz del repositorio, con el servidor apagado, reiniciar la base local: `bash tests/e2e/scripts/reset-db.sh` (siembra también los 5 criterios de calificación).
3. Levantar la app: `pnpm dev`.
4. Cuentas de prueba: `tests/e2e/test-data/datos-qa.json` (admin `admin.qa`, juez `juez.qa` y participantes). Las personas nuevas se registran con correos `@zeek-qa.test`.
5. **Fase abierta:** evento sin fecha de cierre (estado después del reinicio). **Fase de cierre:** con el servidor apagado, `pnpm event:close-date 2026-12-01` y volver a levantar.
6. Para crear un equipo de N personas: registrar al líder, crear el equipo en `/equipo`, copiar el código y unirse con N − 1 participantes nuevos.
7. Para crear un juez asignado: como admin, en `/admin/jueces`, invitar un correo nuevo con rol juez, copiar el link, abrir el link, poner nombre y contraseña, aceptar, y entrar con esa cuenta.
8. **Automático (opcional):** `cd tests/e2e && npx playwright test specs/10-proyectos-galeria.spec.ts specs/11-invitaciones-jueces-admin.spec.ts` en fase abierta; para la fase de cierre, anteponer `BP_FASE_CIERRE=1`.
9. **Cómo marcar:** **Pasó** si se cumple todo el resultado esperado. **Falló** si algo no se cumple. Anotar lo observado en «Resultado obtenido» si es distinto.
10. **Postcondición y qué hacer después:** cada caso indica el estado final esperado si pasa, la limpieza o el reinicio para no ensuciar la siguiente prueba, y qué hacer si falla (actualizar el bug e issue ya registrado, o abrir una ficha nueva).

> **Ejemplo:** en E-07, si con 101 caracteres aparece «El nombre no puede pasar de 100 caracteres.» y al recargar sigue el nombre de 100, se marca **Pasó**.

---

## Parte 1 · Casos nuevos de los specs 10 y 11 (25)

### E-01 · Participante sin equipo ve el aviso para armar equipo

- **ID:** `CP-PR-002` · **Área:** Proyectos · **Función:** acceso a `/proyecto` sin equipo · **Fase:** abierta
- **Qué busca probar:** que una persona sin equipo no pueda crear un proyecto y se le indique armar equipo.
- **Historia relacionada:** `HU-PR-001`
- **Datos de entrada:** participante nuevo sin equipo.
- **Pasos:**
  1. Registrar un participante nuevo e iniciar sesión.
  2. Abrir `/proyecto`.
- **Resultado esperado:** se ve «Primero armá tu equipo.» y el enlace «Ir a mi equipo»; no hay formulario de proyecto.
- **Resultado obtenido:** se mostraron el aviso y el enlace. **Pasó** (fase abierta).
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El participante nuevo sigue sin equipo y no se creó ningún proyecto. En `/proyecto` siguen el aviso «Primero armá tu equipo.» y el enlace «Ir a mi equipo».
  - **Limpieza o reinicio:** Cerrar la sesión usada antes de la siguiente prueba. Mientras siga N1, el botón «Cerrar sesión» no aparece: cerrar el contexto del navegador o borrar las cookies de `localhost`. La cuenta nueva puede quedarse; no hace falta borrarla si la siguiente prueba registra otra persona.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs (siguiente ID libre, por ejemplo N4) y anotar lo observado. No hay issue abierto para este caso.

### E-02 · Equipo de 2 guarda borrador pero no puede enviar

- **ID:** `CP-PR-003` y `CP-PR-005` · **Área:** Proyectos · **Función:** guardar borrador y enviar · **Fase:** abierta
- **Qué busca probar:** que un equipo con menos de 3 integrantes pueda guardar borrador pero no enviar.
- **Historia relacionada:** `HU-PR-001`, `HU-PR-002`
- **Datos de entrada:** equipo de 2; nombre «Proyecto Borrador Corto»; problema y solución de prueba; repositorio `https://github.com/zeek-qa/borrador-corto`.
- **Pasos:**
  1. Crear un equipo de 2 e iniciar sesión como líder.
  2. Abrir `/proyecto` y llenar los campos.
  3. Pulsar «Guardar borrador».
  4. Pulsar «Enviar proyecto».
- **Resultado esperado:** el borrador se guarda y se ve «Borrador»; al enviar aparece un error y el proyecto sigue en «Borrador».
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El proyecto del equipo de 2 queda en «Borrador» y no pasa a «Enviado».
  - **Limpieza o reinicio:** No reutilizar ese equipo para una prueba que exija poder enviar. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si el equipo de 2 logra enviar o si el borrador no se guarda.

### E-03 · Enviar con 3 integrantes, editar enviado y ver la galería antes del cierre

- **ID:** `CP-PR-004`, `CP-PR-008`, `CP-PR-011`, `CP-GA-001` y `CP-GA-003` · **Área:** Proyectos y galería · **Función:** envío, edición y visibilidad · **Fase:** abierta
- **Qué busca probar:** el camino principal de envío con equipo de 3, la edición después de enviar y quién ve el proyecto en la galería.
- **Historia relacionada:** `HU-PR-002`, `HU-PR-003`, `HU-GA-001`, `HU-GA-002`
- **Datos de entrada:** equipo de 3; nombre «Proyecto QA <nombre del equipo>»; problema y solución de prueba; repositorio `https://github.com/zeek-qa/proyecto-enviado`; demo `https://demo.zeek-qa.test`; un participante externo; admin.
- **Pasos:**
  1. Crear un equipo de 3 y abrir `/proyecto` como líder.
  2. Pulsar «Enviar proyecto» con todo vacío.
  3. Llenar nombre, problema, solución y repositorio, y pulsar «Enviar proyecto».
  4. Agregar el link de demo y pulsar «Guardar cambios».
  5. Abrir `/proyectos`, abrir el proyecto y revisar el detalle.
  6. Como participante externo, abrir `/proyectos`.
  7. Como admin, abrir `/proyectos`.
- **Resultado esperado:** el envío vacío da error; con datos completos queda «Enviado»; «Guardar cambios» confirma; el propio equipo ve el proyecto y su detalle; el externo no lo ve; el admin sí lo ve.
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El proyecto del equipo de 3 queda «Enviado», con el link de demo guardado. El propio equipo y el admin lo ven en `/proyectos`; el participante externo no lo ve.
  - **Limpieza o reinicio:** Cerrar la sesión usada antes de la siguiente prueba. Mientras siga N1, el botón «Cerrar sesión» no aparece: cerrar el contexto del navegador o borrar las cookies de `localhost`. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`. No usar este proyecto enviado como si fuera un borrador.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si el envío, la edición o la visibilidad no coinciden con lo esperado.

### E-04 · Regla 12: el proyecto enviado vuelve a borrador

- **ID:** `CP-PR-012` · **Área:** Proyectos / equipos · **Función:** regla 12 · **Fase:** abierta
- **Qué busca probar:** que si un equipo con proyecto enviado baja de 3 a 2 integrantes, el proyecto vuelve a borrador con aviso.
- **Historia relacionada:** `HU-EQ-004`
- **Datos de entrada:** equipo de 3 con proyecto enviado «Regla12 <nombre del equipo>».
- **Pasos:**
  1. Crear un equipo de 3 y enviar el proyecto como líder.
  2. Como un integrante, abrir `/equipo` y salir del equipo.
  3. Como líder, abrir `/proyecto`.
- **Resultado esperado:** se ve «Borrador» y «Tu proyecto volvió a borrador.».
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El equipo queda con 2 integrantes y el proyecto vuelve a «Borrador», con el aviso «Tu proyecto volvió a borrador.».
  - **Limpieza o reinicio:** No reutilizar este equipo como equipo de 3 con proyecto enviado. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si el proyecto sigue «Enviado» después de bajar a 2 integrantes.

### E-05 · Después del cierre, `/proyecto` queda en modo lectura

- **ID:** `CP-CI-002` y `CP-CI-019` · **Área:** Cierre · **Función:** modo lectura tras el cierre · **Fase:** cierre
- **Qué busca probar:** que después del cierre no se pueda enviar y se explique por qué.
- **Historia relacionada:** `HU-PR-006`
- **Datos de entrada:** cuenta de la semilla `cinco1`; evento cerrado.
- **Pasos:**
  1. Preparar la fase de cierre.
  2. Iniciar sesión como `cinco1`.
  3. Abrir `/proyecto`.
- **Resultado esperado:** se ve «Las entregas cerraron. El proyecto queda en modo lectura.» y no existe el botón «Enviar proyecto».
- **Resultado obtenido:** igual al esperado. **Pasó** (fase de cierre). En fase abierta se omite a propósito.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Con el evento cerrado, `/proyecto` de `cinco1` queda en modo lectura y no existe el botón «Enviar proyecto».
  - **Limpieza o reinicio:** La fase de cierre sigue activa. Antes de una prueba de fase abierta, apagar el servidor y reiniciar la base con `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si después del cierre todavía se puede enviar.

### E-06 · Enviar con campos obligatorios vacíos

- **ID:** `CP-PR-008` · **Área:** Proyectos · **Función:** validación de obligatorios · **Fase:** abierta
- **Qué busca probar:** que no se pueda enviar con campos vacíos ni con un nombre de solo espacios.
- **Historia relacionada:** `HU-PR-002`
- **Datos de entrada:** equipo de 3; todo vacío; luego nombre « » (solo espacios) con el resto completo; luego nombre «Proyecto con problema vacío» y problema vacío.
- **Pasos:**
  1. Crear un equipo de 3 y abrir `/proyecto` como líder.
  2. Pulsar «Enviar proyecto» con todo vacío.
  3. Poner solo espacios en el nombre, completar el resto y enviar.
  4. Poner un nombre válido, vaciar el problema y enviar.
  5. Recargar `/proyecto`.
- **Resultado esperado:** aparece «Faltan requisitos para enviar.» y los mensajes «Poné el nombre del proyecto.», «Contanos cuál es el problema.», «Contanos cómo lo resuelve el equipo.» y «Agregá la URL del repositorio.»; con solo espacios, «Poné el nombre del proyecto.»; con problema vacío, «Contanos cuál es el problema.»; al recargar no aparece «Enviado».
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** No queda ningún proyecto «Enviado» por este caso: los envíos vacíos o incompletos se rechazan.
  - **Limpieza o reinicio:** Dejar el formulario como quedó o reiniciar la base si la siguiente prueba necesita un proyecto limpio. Cerrar la sesión usada antes de la siguiente prueba. Mientras siga N1, el botón «Cerrar sesión» no aparece: cerrar el contexto del navegador o borrar las cookies de `localhost`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si un envío incompleto queda «Enviado».

### E-07 · Límite del nombre: 100 y 101 caracteres

- **ID:** `CP-PR-022` (nuevo) · **Área:** Proyectos · **Función:** límite de longitud del nombre · **Fase:** abierta
- **Qué busca probar:** el valor límite del nombre en el navegador y en el servidor.
- **Historia relacionada:** `HU-PR-001`
- **Datos de entrada:** equipo de 3; nombre de 100 letras «N»; nombre de 101 letras «N».
- **Pasos:**
  1. Crear un equipo de 3 y abrir `/proyecto`.
  2. Revisar que el campo nombre tenga `maxlength="100"`.
  3. Escribir 100 caracteres y pulsar «Guardar borrador»; recargar.
  4. Quitar el `maxlength` con las herramientas del navegador, escribir 101 caracteres y pulsar «Guardar borrador»; recargar.
- **Resultado esperado:** con 100 se ve «Borrador guardado.» y se conserva; con 101 se ve «El nombre no puede pasar de 100 caracteres.» y al recargar sigue el nombre de 100.
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Queda guardado el nombre de 100 caracteres. El intento de 101 no reemplaza ese nombre.
  - **Limpieza o reinicio:** Si se quitó el `maxlength` con las herramientas del navegador, recargar la página para restaurarlo. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si se guarda un nombre de 101 caracteres o se rechaza el de 100.

### E-08 · Límite de problema y solución: 3000 y 3001 caracteres

- **ID:** `CP-PR-023` (nuevo) · **Área:** Proyectos · **Función:** límite de longitud de textos · **Fase:** abierta
- **Qué busca probar:** el valor límite de los textos largos.
- **Historia relacionada:** `HU-PR-001`
- **Datos de entrada:** equipo de 3; nombre «Proyecto límites de texto»; problema y solución de 3000 y de 3001 caracteres.
- **Pasos:**
  1. Crear un equipo de 3 y abrir `/proyecto`.
  2. Guardar borrador con problema y solución de 3000 caracteres.
  3. Cambiar el problema a 3001 y guardar.
  4. Volver el problema a 3000, cambiar la solución a 3001 y guardar.
  5. Recargar.
- **Resultado esperado:** con 3000 se ve «Borrador guardado.»; con 3001, «El problema no puede pasar de 3000 caracteres.» o «La solución no puede pasar de 3000 caracteres.»; al recargar quedan los textos de 3000.
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Quedan guardados el problema y la solución de 3000 caracteres. Los intentos de 3001 no los reemplazan.
  - **Limpieza o reinicio:** Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si se guarda un texto de 3001 caracteres o se rechaza el de 3000.

### E-09 · URLs de repositorio, demo y video que no son http(s)

- **ID:** `CP-PR-009` y `CP-PR-016` · **Área:** Proyectos · **Función:** validación de links · **Fase:** abierta
- **Qué busca probar:** que el servidor rechace links con otro esquema, peligrosos o sin esquema.
- **Historia relacionada:** `HU-PR-002`, `HU-PR-004`
- **Datos de entrada:** equipo de 3; repositorio `ftp://archivos.zeek-qa.test/repo`, `javascript:alert(1)` y `github.com/zeek-qa/sin-esquema`; demo `ftp://demo.zeek-qa.test`; video `javascript:alert(1)`.
- **Pasos:**
  1. Crear un equipo de 3, abrir `/proyecto` y llenar nombre, problema y solución.
  2. Desactivar la validación del navegador (agregar `novalidate` al formulario).
  3. Probar cada valor inválido y pulsar «Enviar proyecto», restaurando el valor anterior entre pruebas.
  4. Recargar.
- **Resultado esperado:** en cada caso aparece «Revisá los campos marcados.» y «Repositorio tiene que ser un link http(s).», «Demo tiene que ser un link http(s).» o «Video tiene que ser un link http(s).»; al recargar no aparece «Enviado».
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El proyecto no queda «Enviado». Los links inválidos no se guardan como enviados.
  - **Limpieza o reinicio:** Si se agregó `novalidate` al formulario, recargar para quitarlo. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si un link que no es http(s) permite enviar.

### E-10 · Publicar un borrador completo con equipo de 2

- **ID:** `CP-PR-005` · **Área:** Proyectos · **Función:** mínimo de integrantes para enviar · **Fase:** abierta
- **Qué busca probar:** que un borrador completo no se pueda enviar si el equipo tiene 2 integrantes.
- **Historia relacionada:** `HU-PR-002`
- **Datos de entrada:** equipo de 2; nombre «Proyecto completo equipo de dos»; datos completos; repositorio `https://github.com/zeek-qa/equipo-dos`.
- **Pasos:**
  1. Crear un equipo de 2 y abrir `/proyecto` como líder.
  2. Llenar todo y pulsar «Guardar borrador».
  3. Pulsar «Enviar proyecto» y recargar.
- **Resultado esperado:** se ve «Para enviar el proyecto el equipo necesita al menos 3 personas.»; sigue «Borrador» y no aparece «Enviado».
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El borrador completo del equipo de 2 sigue en «Borrador» y no aparece «Enviado».
  - **Limpieza o reinicio:** Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si el equipo de 2 logra enviar el borrador completo.

### E-11 · Otro equipo solo ve y edita su propio proyecto

- **ID:** `CP-PR-014` y `CP-PR-021` · **Área:** Proyectos · **Función:** privacidad entre equipos · **Fase:** abierta
- **Qué busca probar:** que un equipo no vea ni cambie el proyecto de otro desde `/proyecto`.
- **Historia relacionada:** `HU-PR-005`
- **Datos de entrada:** equipo A de 3 con proyecto enviado «Proyecto privado <equipo A>»; equipo B de 3; borrador «Proyecto del equipo B».
- **Pasos:**
  1. Crear el equipo A y enviar su proyecto.
  2. Crear el equipo B y abrir `/proyecto` como líder de B.
  3. Guardar «Proyecto del equipo B» como borrador.
  4. Como líder de A, abrir `/proyecto`.
- **Resultado esperado:** B ve el nombre vacío y no ve el proyecto ni el nombre del equipo A; el borrador de B se guarda; el proyecto de A sigue igual y «Enviado».
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El proyecto del equipo A sigue «Enviado» y sin cambios. El equipo B tiene su propio borrador «Proyecto del equipo B».
  - **Limpieza o reinicio:** Cerrar la sesión usada antes de la siguiente prueba. Mientras siga N1, el botón «Cerrar sesión» no aparece: cerrar el contexto del navegador o borrar las cookies de `localhost`. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si B ve o cambia el proyecto de A.

### E-12 · Detalle ajeno por id directo antes del cierre

- **ID:** `CP-GA-002` · **Área:** Galería · **Función:** detalle de proyecto por URL directa · **Fase:** abierta
- **Qué busca probar:** que otro participante no pueda abrir el detalle de un proyecto ajeno con su id, y que un id inexistente no muestre errores técnicos.
- **Historia relacionada:** `HU-GA-001`, `HU-PR-005`
- **Datos de entrada:** equipo A con proyecto enviado «Proyecto detalle <equipo A>»; participante externo; id inexistente `00000000-0000-4000-8000-000000000000`.
- **Pasos:**
  1. Crear el equipo A, enviar el proyecto y abrir su detalle desde `/proyectos`; copiar la URL.
  2. Como participante externo, abrir esa URL.
  3. Como externo, abrir `/proyectos/00000000-0000-4000-8000-000000000000`.
- **Resultado esperado:** en ambos casos se ve «No encontramos esa página» y ningún dato del proyecto.
- **Resultado obtenido:** igual al esperado; el detalle ajeno respondió HTTP 404. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** No se muestra ningún dato del proyecto ajeno. El detalle ajeno y el id inexistente muestran «No encontramos esa página».
  - **Limpieza o reinicio:** Cerrar la sesión usada antes de la siguiente prueba. Mientras siga N1, el botón «Cerrar sesión» no aparece: cerrar el contexto del navegador o borrar las cookies de `localhost`. El código HTTP observado (404) se revisa otra vez en E-42.
  - **Si falla:** Abrir una ficha nueva si se muestran datos del proyecto ajeno. Si solo cambia el código HTTP, anotarlo en E-42 y no abrir bug hasta la decisión de Esteban.

### E-13 · Un borrador no aparece en la galería ni se abre por id

- **ID:** `CP-GA-009` (nuevo) · **Área:** Galería · **Función:** visibilidad de borradores · **Fase:** abierta
- **Qué busca probar:** que un borrador no sea visible para otro equipo ni para un juez.
- **Historia relacionada:** `HU-GA-002`, `HU-PR-005`
- **Datos de entrada:** equipo de 3 con borrador «Borrador oculto <equipo>»; participante externo; juez nuevo asignado.
- **Pasos:**
  1. Crear el equipo, guardar el borrador y abrir su detalle; copiar la URL.
  2. Como externo, abrir `/proyectos` y luego la URL del detalle.
  3. Como juez asignado, repetir el paso 2.
- **Resultado esperado:** ni el externo ni el juez ven el borrador en la galería; el detalle muestra «No encontramos esa página».
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El borrador sigue existiendo para su equipo, pero no aparece en la galería ni se abre por id para el externo ni para el juez.
  - **Limpieza o reinicio:** Cerrar la sesión usada antes de la siguiente prueba. Mientras siga N1, el botón «Cerrar sesión» no aparece: cerrar el contexto del navegador o borrar las cookies de `localhost`. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si el borrador aparece en la galería o se abre por id.

### E-14 · Sin sesión, proyectos redirigen a login

- **ID:** `CP-GA-005` y `CP-AU-018` · **Área:** Galería / permisos · **Función:** protección de rutas · **Fase:** abierta y cierre
- **Qué busca probar:** que un visitante sin sesión no vea proyectos.
- **Historia relacionada:** `HU-GA-003`, `HU-AU-005`
- **Datos de entrada:** navegador sin sesión.
- **Pasos:**
  1. Sin iniciar sesión, abrir `/proyecto`.
  2. Abrir `/proyectos`.
  3. Abrir `/proyectos/00000000-0000-4000-8000-000000000000`.
- **Resultado esperado:** las tres llevan a `/login?next=` y no muestran formulario ni botón «Enviar proyecto».
- **Resultado obtenido:** igual al esperado en fase abierta y en fase de cierre. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El navegador sigue sin sesión. Las rutas de proyectos llevan a `/login?next=`.
  - **Limpieza o reinicio:** No iniciar sesión antes de otra prueba que deba empezar sin sesión.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si una ruta de proyectos muestra contenido sin sesión.

### E-15 · Token de invitación inexistente o inventado

- **ID:** `CP-AU-022` · **Área:** Invitaciones · **Función:** validación del link de invitación · **Fase:** abierta y cierre
- **Qué busca probar:** que un link inventado no permita crear una cuenta.
- **Historia relacionada:** `HU-IN-002`
- **Datos de entrada:** tokens `token-inventado-qa`, 43 letras «a» y `..%2F`.
- **Pasos:**
  1. Sin sesión, abrir `/invitacion/` seguido de cada token.
- **Resultado esperado:** se ve «Invitación no disponible» y «El link no existe.»; no hay campo de contraseña.
- **Resultado obtenido:** igual al esperado en ambas fases. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** No se crea ninguna cuenta. Los tokens inventados muestran «Invitación no disponible» y «El link no existe.».
  - **Limpieza o reinicio:** Seguir sin sesión.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si un token inventado permite crear una cuenta.

### E-16 · Una invitación ya aceptada no se puede reutilizar

- **ID:** `CP-AU-022` · **Área:** Invitaciones · **Función:** reúso del link · **Fase:** abierta
- **Qué busca probar:** que un link usado no cree otra cuenta y que un link usado alterado se trate como inexistente.
- **Historia relacionada:** `HU-IN-002`
- **Datos de entrada:** invitación de juez nueva; nombre «Juez Reuso QA».
- **Pasos:**
  1. Como admin, crear una invitación de juez y copiar el link.
  2. Abrir el link, completar y aceptar.
  3. Abrir el mismo link otra vez.
  4. Cambiar la última letra del link y abrirlo.
- **Resultado esperado:** al aceptar llega a `/login?invitacion=1`; al reabrir se ve «Este link ya se usó.» sin botón «Aceptar invitación»; el link alterado muestra «El link no existe.».
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** La invitación queda usada y existe la cuenta de juez creada al aceptarla. El link usado muestra «Este link ya se usó.» y el alterado «El link no existe.».
  - **Limpieza o reinicio:** Cerrar la sesión usada antes de la siguiente prueba. Mientras siga N1, el botón «Cerrar sesión» no aparece: cerrar el contexto del navegador o borrar las cookies de `localhost`. No reutilizar ese link como invitación nueva. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si el link usado crea otra cuenta.

### E-17 · Invitar con un correo inválido

- **ID:** `CP-AU-039` (nuevo) · **Área:** Invitaciones · **Función:** validación del correo invitado · **Fase:** abierta y cierre
- **Qué busca probar:** que el servidor rechace correos mal escritos y que el campo vacío sea obligatorio.
- **Historia relacionada:** `HU-IN-001`
- **Datos de entrada:** `correo-invalido`, `sin-arroba.zeek-qa.test`, `a@b` y vacío.
- **Pasos:**
  1. Como admin, abrir `/admin/jueces`.
  2. Desactivar la validación del navegador en el formulario.
  3. Escribir cada correo inválido y pulsar «Crear invitación».
  4. Recargar, dejar el correo vacío y pulsar «Crear invitación».
- **Resultado esperado:** con cada correo inválido se ve «Escribí un correo válido.» y no aparece link; con vacío, el navegador marca el campo como obligatorio y no aparece link.
- **Resultado obtenido:** igual al esperado en ambas fases. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** No se crea ninguna invitación con correo inválido ni con el correo vacío.
  - **Limpieza o reinicio:** Si se desactivó la validación del navegador, recargar `/admin/jueces`. Cerrar la sesión de admin.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si se crea un link con un correo inválido.

### E-18 · Invitar dos veces el mismo correo

- **ID:** `CP-AU-040` (nuevo) · **Área:** Invitaciones · **Función:** invitación duplicada · **Fase:** abierta y cierre
- **Qué busca probar:** registrar qué hace el sistema cuando se invita dos veces el mismo correo (el plan no lo define).
- **Historia relacionada:** `HU-IN-001`
- **Datos de entrada:** un correo nuevo `@zeek-qa.test`, rol juez.
- **Pasos:**
  1. Como admin, crear una invitación para el correo y anotar el link.
  2. Recargar y crear otra invitación para el mismo correo.
  3. Anotar el aviso, si el link es igual y cuántas filas hay con ese correo.
- **Resultado esperado:** el plan no define el resultado; se espera una respuesta clara (éxito o error).
- **Resultado obtenido:** la segunda vez mostró «Invitación creada. Copiá el link para mandarlo.», el link fue distinto y quedaron 2 filas, en ambas fases. **Pasó** según el criterio de la prueba (respuesta clara). ❓ Pregunta abierta para Esteban (PM, gerente de proyecto): si debe rechazarse o reutilizar el link.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Quedan 2 invitaciones y 2 filas para el mismo correo, con links distintos. El comportamiento esperado sigue sin definirse.
  - **Limpieza o reinicio:** No borrar esas filas antes de E-41, que usa el mismo correo. Anotar los dos links.
  - **Si falla:** No abrir bug todavía: el resultado esperado está por definir con Esteban (PM, gerente de proyecto). Registrar lo observado junto a E-41.

### E-19 · Límites de la nota: 1, 5, 0, 6 y vacío

- **ID:** `CP-JZ-006` · **Área:** Jueces · **Función:** validación de notas · **Fase:** abierta
- **Qué busca probar:** que se acepten los límites 1 y 5 y se rechacen 0, 6 y vacío en el servidor.
- **Historia relacionada:** `HU-JZ-002`
- **Datos de entrada:** equipo de 3 con proyecto enviado «Proyecto límites nota <equipo>»; juez nuevo asignado; notas 1, 5, 0, 6 y vacío.
- **Pasos:**
  1. Crear el equipo y enviar el proyecto.
  2. Crear un juez asignado y abrir el proyecto desde `/jueces`.
  3. Poner 1 en todos los criterios y guardar; recargar. Repetir con 5.
  4. Agregar opciones 0 y 6 al selector y desactivar la validación del navegador.
  5. Probar 0, 6 y vacío, guardando y recargando cada vez.
- **Resultado esperado:** con 1 y 5 se ve «Notas guardadas.» y se conservan; con 0, 6 y vacío se ve «Las notas tienen que ser números enteros del 1 al 5.» y la nota sigue en 5.
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Las notas válidas 1 y 5 se guardan. Después de probar 0, 6 y vacío, la nota guardada sigue en 5.
  - **Limpieza o reinicio:** Si se agregaron opciones 0 y 6 al selector, recargar para restaurarlo. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si se guarda 0, 6 o vacío, o si se rechaza 1 o 5.

### E-20 · Un juez no puede abrir un borrador para calificar

- **ID:** `CP-JZ-002` · **Área:** Jueces · **Función:** borradores frente a jueces · **Fase:** abierta
- **Qué busca probar:** que un juez no vea ni califique un borrador, ni por id directo.
- **Historia relacionada:** `HU-JZ-001`, `HU-JZ-002`
- **Datos de entrada:** equipo de 3 con borrador «Borrador juez <equipo>»; juez nuevo asignado.
- **Pasos:**
  1. Crear el equipo y guardar el borrador; abrir su detalle y copiar el id.
  2. Como juez, abrir `/jueces`.
  3. Como juez, abrir `/jueces/<id del borrador>`.
- **Resultado esperado:** el borrador no aparece en la lista; el id directo muestra «No encontramos esa página» y no hay «Guardar notas».
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El borrador no aparece en la lista del juez y el id directo muestra «No encontramos esa página», sin «Guardar notas».
  - **Limpieza o reinicio:** Cerrar la sesión del juez.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si el juez ve o puede calificar el borrador.

### E-21 · Un participante no entra a jueces ni a admin

- **ID:** `CP-AU-016` y `CP-AU-015` · **Área:** Permisos · **Función:** permisos por rol · **Fase:** abierta y cierre
- **Qué busca probar:** que un participante no acceda a pantallas de juez ni de admin.
- **Historia relacionada:** `HU-AU-005`
- **Datos de entrada:** participante nuevo.
- **Pasos:**
  1. Iniciar sesión como participante.
  2. Abrir `/jueces`, `/jueces/00000000-0000-4000-8000-000000000000`, `/admin`, `/admin/proyectos`, `/admin/jueces` y `/admin/exportar`.
- **Resultado esperado:** en todas se ve «No encontramos esa página»; no hay «Guardar notas» ni «Cerrar calificación».
- **Resultado obtenido:** igual al esperado en ambas fases. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El participante sigue sin acceso a jueces ni a admin. Las pantallas muestran «No encontramos esa página».
  - **Limpieza o reinicio:** Cerrar la sesión usada antes de la siguiente prueba. Mientras siga N1, el botón «Cerrar sesión» no aparece: cerrar el contexto del navegador o borrar las cookies de `localhost`.
  - **Si falla:** Abrir una ficha nueva si el participante ve contenido de juez o de admin. Si el contenido no se muestra pero el código HTTP es 200 en compilación de producción, eso corresponde a D5, issue [#74](https://github.com/ZEEKCR/builder-passport/issues/74) (D5).

### E-22 · Un juez no entra al panel de admin ni descarga CSV de admin

- **ID:** `CP-AU-019`, `CP-AD-016` y `CP-AD-025` · **Área:** Permisos / admin · **Función:** permisos del juez · **Fase:** abierta y cierre
- **Qué busca probar:** que un juez no vea el panel, no cierre la calificación y no descargue CSV de admin.
- **Historia relacionada:** `HU-AU-005`, `HU-AD-005`, `HU-AD-006`
- **Datos de entrada:** juez de la semilla `juez.qa`.
- **Pasos:**
  1. Iniciar sesión como `juez.qa`.
  2. Abrir `/admin`, `/admin/proyectos`, `/admin/jueces` y `/admin/exportar`.
  3. Pedir `/admin/exportar/proyectos`, `/notas`, `/participantes` y `/equipos`.
- **Resultado esperado:** las pantallas muestran «No encontramos esa página», sin «Cerrar calificación» ni «Crear invitación»; los CSV responden 404 y no traen correos.
- **Resultado obtenido:** igual al esperado en ambas fases. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El juez no ve el panel de admin, no cierra la calificación y las exportaciones responden 404 sin correos.
  - **Limpieza o reinicio:** Cerrar la sesión del juez.
  - **Si falla:** Abrir una ficha nueva si el juez entra al panel o descarga un CSV (valores separados por comas) de admin.

### E-23 · Sin sesión, jueces y admin redirigen a login

- **ID:** `CP-AU-018` · **Área:** Permisos · **Función:** protección de rutas · **Fase:** abierta y cierre
- **Qué busca probar:** que un visitante sin sesión no entre a jueces ni a admin.
- **Historia relacionada:** `HU-AU-005`
- **Datos de entrada:** navegador sin sesión.
- **Pasos:**
  1. Sin sesión, abrir `/jueces`, `/admin/proyectos` y `/admin/jueces`.
  2. Pedir `/admin/exportar/notas` sin seguir redirecciones.
- **Resultado esperado:** las pantallas llevan a `/login?next=`; la descarga responde redirección o 404 y no trae correos `@zeek-qa.test`.
- **Resultado obtenido:** igual al esperado en ambas fases. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El navegador sigue sin sesión. Las pantallas de jueces y admin llevan a `/login?next=`.
  - **Limpieza o reinicio:** No iniciar sesión si la siguiente prueba debe empezar sin sesión.
  - **Si falla:** Abrir una ficha nueva si jueces o admin muestran contenido sin sesión.

### E-24 · Flujo completo: invitación, calificación, CSV y cierre de calificación

- **ID:** `CP-AU-020`, `CP-AU-022`, `CP-JZ-001`, `CP-JZ-005`, `CP-JZ-009`, `CP-AD-009`, `CP-AD-010`, `CP-AD-016` y `CP-AD-017` · **Área:** Invitaciones, jueces y admin · **Función:** flujo completo · **Fase:** abierta
- **Qué busca probar:** el recorrido completo desde invitar un juez hasta cerrar la calificación, incluidos los arreglos del #67.
- **Historia relacionada:** `HU-IN-002`, `HU-IN-003`, `HU-JZ-001`, `HU-JZ-002`, `HU-JZ-003`, `HU-JZ-005`, `HU-AD-005`, `HU-AD-006`
- **Datos de entrada:** equipo de 3 con proyecto «Proyecto Calificable <equipo>»; invitación de juez nueva; nombre «Ana Juez QA»; contraseñas distintas y luego iguales; nota 4 y comentario «Buena ejecución QA.».
- **Pasos:**
  1. Crear el equipo y enviar el proyecto.
  2. Como admin, crear la invitación de juez y copiar el link.
  3. Abrir el link, escribir el nombre y dos contraseñas distintas, y aceptar.
  4. Escribir contraseñas iguales y aceptar.
  5. Abrir el link otra vez.
  6. Entrar como el juez, abrir el proyecto desde `/jueces`, poner 4 en todos los criterios y el comentario, y guardar; recargar.
  7. Como admin, abrir `/admin/proyectos` y descargar `/admin/exportar/proyectos` y `/admin/exportar/notas`.
  8. Como líder del equipo, pedir esos dos CSV.
  9. Como admin, pulsar «Cerrar calificación» y cancelar; luego confirmar.
  10. Como juez, recargar el proyecto.
- **Resultado esperado:** el error conserva el nombre y borra las contraseñas; la aceptación llega a `/login?invitacion=1` con «Invitación aceptada. Entrá con tu correo y contraseña.»; el link usado muestra «Este link ya se usó.»; las notas se guardan y siguen en 4; la fila del admin muestra «4.00»; los CSV del admin responden 200 y contienen el proyecto (el de notas, también «Ana Juez QA»); el participante recibe 404; cancelar deja «Calificación: abierta»; confirmar muestra «Calificación: cerrada» y quita el botón; el juez ya no ve «Guardar notas».
- **Resultado obtenido:** igual al esperado. **Pasó**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** La invitación de juez queda aceptada y usada. Las notas quedan en 4. La calificación queda «cerrada» y el juez ya no ve «Guardar notas».
  - **Limpieza o reinicio:** No reiniciar la base antes de E-25, porque E-25 depende de esta calificación cerrada. Después de E-25, si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva en el registro de bugs si falla la invitación, la calificación, el CSV del admin o el cierre de calificación.

### E-25 · Con la calificación cerrada, el juez no puede guardar notas

- **ID:** `CP-JZ-009` · **Área:** Jueces · **Función:** bloqueo tras el cierre de calificación · **Fase:** abierta (calificación cerrada por el flujo E-24)
- **Qué busca probar:** que después del cierre de la calificación el juez no pueda cambiar notas desde la pantalla.
- **Historia relacionada:** `HU-JZ-003`
- **Datos de entrada:** calificación cerrada por E-24; juez nuevo asignado.
- **Pasos:**
  1. Ejecutar E-24 hasta cerrar la calificación.
  2. Crear un juez asignado y abrir `/jueces`.
  3. Abrir el primer proyecto.
- **Resultado esperado:** hay proyectos en la lista; se ve «La calificación ya cerró. Tus notas quedaron guardadas.»; no hay «Guardar notas» ni selectores de nota.
- **Resultado obtenido:** igual al esperado. **Pasó**. Depende de que E-24 se ejecute antes.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** La calificación sigue cerrada. El juez ve «La calificación ya cerró. Tus notas quedaron guardadas.» y no hay «Guardar notas».
  - **Limpieza o reinicio:** Cerrar la sesión del juez. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Abrir una ficha nueva si el juez puede guardar notas con la calificación cerrada. Si E-24 no se ejecutó, marcar E-25 como bloqueado, no como falló.

---

## Parte 2 · Casos anteriores con cambio en el resultado o en el proceso (15)

### E-26 · Login, cierre de sesión y cookie vieja

- **ID:** `CP-AU-008 / CP-AU-011` · **Área:** Login y sesión · **Función:** cerrar sesión
- **Qué busca probar:** que una persona pueda cerrar sesión y que la cookie anterior deje de servir.
- **Historia relacionada:** `HU-AU-003`, `HU-AC-003`
- **Datos de entrada:** participante con sesión.
- **Pasos:**
  1. Iniciar sesión.
  2. Buscar «Cerrar sesión» en el encabezado y pulsarlo.
  3. Abrir `/perfil`.
- **Resultado esperado:** aparece «Cerrar sesión»; al cerrar, `/perfil` lleva a `/login`.
- **Resultado obtenido:** **cambió respecto de antes**: falló porque el botón «Cerrar sesión» no aparece en el encabezado (regresión **N1** del #64); la prueba agota el tiempo de 90 s. **Falló**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Si pasa: la sesión queda cerrada y `/perfil` lleva a `/login`. Hoy falla: la sesión sigue abierta porque no aparece «Cerrar sesión».
  - **Limpieza o reinicio:** Cerrar el contexto del navegador o borrar las cookies, porque el botón no está disponible mientras siga N1.
  - **Si falla:** Si falla igual que hoy, actualizar la ficha N1 y el issue [#68](https://github.com/ZEEKCR/builder-passport/issues/68) (N1). Si aparece otra falla distinta, abrir una ficha nueva.

### E-27 · Correo duplicado en el registro

- **ID:** `CP-AU-005` · **Área:** Registro · **Función:** correo repetido
- **Qué busca probar:** que no se cree otra cuenta con un correo ya registrado y que el aviso esté en español.
- **Historia relacionada:** `HU-AU-001`
- **Datos de entrada:** correo de una cuenta existente.
- **Pasos:**
  1. Abrir `/registro`.
  2. Registrarse con un correo ya usado.
- **Resultado esperado:** no se crea la cuenta y aparece «Ya existe una cuenta con ese correo» en español.
- **Resultado obtenido:** no apareció ese mensaje (defecto previo **D2**, mensaje en inglés). **Falló**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** No se crea otra cuenta con el correo ya usado. Hoy el aviso sale en inglés y en el paso 5.
  - **Limpieza o reinicio:** No usar esa cuenta duplicada como cuenta nueva. Volver a `/registro` o reiniciar el navegador.
  - **Si falla:** Si falla igual que hoy, actualizar la ficha D2 y el issue [#70](https://github.com/ZEEKCR/builder-passport/issues/70) (D2). Si se crea una segunda cuenta, abrir una ficha nueva porque sería un fallo distinto.

### E-28 · Límite de intentos desde el formulario de login

- **ID:** `CP-AU-033` · **Área:** Login · **Función:** límite de intentos
- **Qué busca probar:** que el sexto intento fallido en un minuto se bloquee.
- **Historia relacionada:** `HU-AU-002`
- **Datos de entrada:** cuenta existente; contraseña incorrecta 6 veces.
- **Pasos:**
  1. Abrir `/login`.
  2. Intentar entrar 6 veces con contraseña incorrecta.
- **Resultado esperado:** en el sexto intento aparece «Demasiados intentos. Esperá un minuto y volvé a intentar.».
- **Resultado obtenido:** no apareció el mensaje (defecto previo **D1**). **Falló**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Si pasa: el sexto intento queda bloqueado. Hoy no se bloquea (D1).
  - **Limpieza o reinicio:** Esperar a que pase la ventana del límite o reiniciar la base y el servidor antes de otra prueba de login, para no arrastrar intentos. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Si falla igual que hoy, actualizar la ficha D1 y el issue [#69](https://github.com/ZEEKCR/builder-passport/issues/69) (D1).

### E-29 · Límite de intentos en el formulario de registro

- **ID:** `EXT-D1-REG` · **Área:** Registro · **Función:** límite de intentos
- **Qué busca probar:** que el formulario de registro respete el límite de 5 por minuto.
- **Historia relacionada:** `HU-AU-001`
- **Datos de entrada:** 6 registros desde la misma IP (dirección de red).
- **Pasos:**
  1. Enviar 6 registros desde el formulario.
  2. Consultar la API (interfaz de programación) de registro.
- **Resultado esperado:** el sexto envío se bloquea.
- **Resultado obtenido:** los 6 envíos salieron bien y la API respondió HTTP 200 (**D1**). **Falló**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Si pasa: el sexto registro se bloquea. Hoy los 6 registros se crean (D1).
  - **Limpieza o reinicio:** Las cuentas creadas por los 6 registros quedan en la base. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Si falla igual que hoy, actualizar la ficha D1 y el issue [#69](https://github.com/ZEEKCR/builder-passport/issues/69) (D1).

### E-30 · Límite de intentos en recuperar contraseña

- **ID:** `EXT-D1-REC` · **Área:** Recuperación · **Función:** límite de intentos
- **Qué busca probar:** que el cuarto pedido por el formulario se limite.
- **Historia relacionada:** `HU-AU-004`
- **Datos de entrada:** 4 pedidos de recuperación desde la misma IP.
- **Pasos:**
  1. Enviar 4 pedidos desde `/recuperar`.
  2. Consultar la API.
- **Resultado esperado:** la API responde 429 (demasiados pedidos).
- **Resultado obtenido:** la API respondió HTTP 200 (**D1**). **Falló**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Si pasa: el cuarto pedido de recuperación se limita. Hoy la API responde HTTP 200 (D1).
  - **Limpieza o reinicio:** Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Si falla igual que hoy, actualizar la ficha D1 y el issue [#69](https://github.com/ZEEKCR/builder-passport/issues/69) (D1).

### E-31 · Límite de intentos en restablecer contraseña

- **ID:** `EXT-D1-RES` · **Área:** Recuperación · **Función:** límite de intentos
- **Qué busca probar:** que el formulario de restablecer aplique el límite.
- **Historia relacionada:** `HU-AU-004`
- **Datos de entrada:** 24 envíos con token falso.
- **Pasos:**
  1. Enviar 24 veces el formulario con un token falso.
  2. Consultar la API.
- **Resultado esperado:** aparece «Demasiados intentos» o la API responde 429.
- **Resultado obtenido:** 0 de 24 envíos mostraron el aviso y la API respondió HTTP 400 (**D1**). **Falló**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Si pasa: aparece «Demasiados intentos» o la API responde 429. Hoy no hay aviso de límite (D1).
  - **Limpieza o reinicio:** Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Si falla igual que hoy, actualizar la ficha D1 y el issue [#69](https://github.com/ZEEKCR/builder-passport/issues/69) (D1).

### E-32 · Código de equipo en minúsculas y con espacios

- **ID:** `CP-EQ-026` · **Área:** Equipos · **Función:** unirse con código
- **Qué busca probar:** que el código funcione en minúsculas y con espacios alrededor.
- **Historia relacionada:** `HU-EQ-002`
- **Datos de entrada:** código válido en minúsculas y con espacios alrededor.
- **Pasos:**
  1. Como participante sin equipo, abrir `/equipo`.
  2. Escribir el código en minúsculas.
  3. Escribir el código con espacios alrededor.
- **Resultado esperado:** entra al equipo en ambos casos.
- **Resultado obtenido:** con espacios no entró; el campo corta a 8 caracteres (defecto previo **D4**). **Falló**.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Si pasa: el participante entra al equipo con el código en minúsculas y con espacios. Hoy con espacios no entra (D4). El intento en minúsculas sí une a esa persona al equipo.
  - **Limpieza o reinicio:** No reutilizar al participante que ya se unió como participante sin equipo. Si la siguiente prueba necesita datos limpios, con el servidor apagado ejecutar `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Si falla igual que hoy, actualizar la ficha D4 y el issue [#72](https://github.com/ZEEKCR/builder-passport/issues/72) (D4).

### E-33 · Aviso de cierre en el link de invitación a equipo

- **ID:** `CP-CI-019 (2)` · **Área:** Cierre · **Función:** aviso de cierre · **Fase:** cierre
- **Qué busca probar:** que el link `/equipo/unirse/[codigo]` avise que las entregas cerraron.
- **Historia relacionada:** `HU-EQ-002`, `HU-EQ-008`
- **Datos de entrada:** evento cerrado; código de un equipo.
- **Pasos:**
  1. Preparar la fase de cierre.
  2. Abrir `/equipo/unirse/<código>`.
- **Resultado esperado:** se avisa que las entregas cerraron.
- **Resultado obtenido:** el link no muestra el aviso (defecto previo **D10**). **Falló** (25 dic).
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** La fase de cierre sigue activa. Si pasa: el link avisa «Las entregas ya cerraron.». Hoy el link no avisa (D10) y no une a la persona.
  - **Limpieza o reinicio:** Antes de una prueba de fase abierta, apagar el servidor y reiniciar la base con `bash tests/e2e/scripts/reset-db.sh`.
  - **Si falla:** Si falla igual que hoy, actualizar la ficha D10 y el issue [#73](https://github.com/ZEEKCR/builder-passport/issues/73) (D10).

### E-34 · CSV de participantes

- **ID:** `CP-AD-011 / CP-AD-012` · **Área:** Admin / CSV · **Función:** exportar participantes
- **Qué busca probar:** que el admin descargue el CSV de participantes en PGlite (base local).
- **Historia relacionada:** `HU-AD-004`
- **Datos de entrada:** admin.
- **Pasos:**
  1. Iniciar sesión como admin.
  2. Descargar el CSV de participantes.
- **Resultado esperado:** se descarga `participantes-AAAA-MM-DD.csv` con UTF-8 y BOM (marca de codificación).
- **Resultado obtenido:** **cambió respecto de la corrida 2 (8 dic)**, donde fallaba en PGlite por **D3**; ahora se descargó `participantes-2026-12-26.csv`. **Pasó** (D3 resuelto).
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Se descarga `participantes-AAAA-MM-DD.csv`. No cambia datos de la aplicación.
  - **Limpieza o reinicio:** Guardar o borrar el archivo descargado para no confundirlo con otra exportación. Cerrar la sesión de admin.
  - **Si falla:** Si vuelve a fallar la exportación en PGlite, revisar D3 en el historial de resueltos y reabrirlo si se reproduce. Si es otra falla, abrir una ficha nueva.

### E-35 · CSV de equipos

- **ID:** `CP-AD-013` · **Área:** Admin / CSV · **Función:** exportar equipos
- **Qué busca probar:** columnas del CSV de equipos.
- **Historia relacionada:** `HU-AD-004`
- **Datos de entrada:** admin.
- **Pasos:**
  1. Como admin, descargar el CSV de equipos.
- **Resultado esperado:** columnas `equipo,integrantes,cantidad,estado del proyecto`.
- **Resultado obtenido:** columnas correctas; antes fallaba por **D3**. **Pasó** (D3 resuelto).
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Se descarga el CSV de equipos con las columnas `equipo,integrantes,cantidad,estado del proyecto`.
  - **Limpieza o reinicio:** Guardar o borrar el archivo descargado. Cerrar la sesión de admin.
  - **Si falla:** Si vuelve a fallar por PGlite, revisar y, si se reproduce, reabrir D3. Si es otra falla, abrir una ficha nueva.

### E-36 · CSV «solo con consentimiento»

- **ID:** `CP-AD-014` · **Área:** Admin / CSV · **Función:** filtro de consentimiento
- **Qué busca probar:** que el filtro deje fuera a quien no aceptó.
- **Historia relacionada:** `HU-AD-004`
- **Datos de entrada:** admin; opción «solo con consentimiento».
- **Pasos:**
  1. Como admin, descargar participantes con «solo con consentimiento».
- **Resultado esperado:** no aparece quien no dio consentimiento.
- **Resultado obtenido:** igual al esperado; antes fallaba por **D3**. **Pasó** (D3 resuelto).
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** El CSV filtrado no incluye a quien no dio consentimiento.
  - **Limpieza o reinicio:** Guardar o borrar el archivo descargado. Cerrar la sesión de admin.
  - **Si falla:** Si vuelve a fallar por PGlite, revisar y, si se reproduce, reabrir D3. Si aparecen personas sin consentimiento, abrir una ficha nueva.

### E-37 · Fórmulas en el CSV como texto

- **ID:** `CP-AD-015` · **Área:** Admin / CSV · **Función:** protección contra fórmulas
- **Qué busca probar:** que una celda que empieza con `=` quede como texto.
- **Historia relacionada:** `HU-AD-004`
- **Datos de entrada:** participante con dato `=1+1`.
- **Pasos:**
  1. Como admin, descargar el CSV de participantes.
  2. Buscar la celda con `=1+1`.
- **Resultado esperado:** la celda queda como texto (`'=1+1`).
- **Resultado obtenido:** se observó `'=1+1`; antes fallaba por **D3**. **Pasó** (D3 resuelto).
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** La celda con `=1+1` queda como texto (`'=1+1`).
  - **Limpieza o reinicio:** Guardar o borrar el archivo descargado. Cerrar la sesión de admin.
  - **Si falla:** Si vuelve a fallar por PGlite, revisar y, si se reproduce, reabrir D3. Si la fórmula se ejecuta, abrir una ficha nueva.

### E-38 · Exportar sin ser admin

- **ID:** `CP-AD-016` · **Área:** Admin / CSV · **Función:** permisos de exportación
- **Qué busca probar:** que quien no es admin no obtenga datos exportados.
- **Historia relacionada:** `HU-AD-004`, `HU-AD-005`
- **Datos de entrada:** participante; además, desde el 26 dic, juez (ver E-22).
- **Pasos:**
  1. Como participante, pedir la exportación por solicitud directa.
- **Resultado esperado:** 404 y ningún dato.
- **Resultado obtenido:** HTTP 404; antes fallaba por **D3**. **Pasó** (D3 resuelto). El sexto caso del grupo `CP-AD-011` a `CP-AD-016` de la corrida 2 queda cubierto por estas entradas y por E-22.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Quien no es admin recibe HTTP 404 y ningún dato exportado.
  - **Limpieza o reinicio:** Cerrar la sesión usada antes de la siguiente prueba. Mientras siga N1, el botón «Cerrar sesión» no aparece: cerrar el contexto del navegador o borrar las cookies de `localhost`.
  - **Si falla:** Si un participante o un juez obtiene el CSV, abrir una ficha nueva. Si la exportación del admin vuelve a fallar en PGlite, revisar D3.

### E-39 · Foto de perfil (cambios del #65)

- **ID:** `CP-PF-010`, `CP-PF-011`, `CP-PF-012` · **Área:** Perfil / foto · **Función:** subir foto
- **Qué busca probar:** foto válida, más de 2 MB y formato no permitido, con la validación nueva del #65 en navegador y servidor.
- **Historia relacionada:** `HU-AC-001`
- **Datos de entrada:** imagen JPG/PNG/WebP válida; imagen de más de 2 MB; GIF o PDF.
- **Pasos:**
  1. Con token de Blob configurado, subir una imagen válida en `/perfil` o `/registro`.
  2. Subir una imagen de más de 2 MB.
  3. Subir un GIF o PDF.
- **Resultado esperado:** la válida se guarda; la grande muestra «La foto no puede pesar más de 2 MB.»; el formato no permitido muestra «La foto tiene que ser JPG, PNG o WebP.». Con el #65, el aviso aparece en el navegador antes de enviar.
- **Resultado obtenido:** **no ejecutado en E2E**; en la corrida 2 quedó [BLOQUEADO] por falta de `BLOB_READ_WRITE_TOKEN`. El #65 solo tiene unitarias (141/141). **Pendiente** (ni Pasó ni Falló).
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Si se ejecuta y pasa: la foto válida queda guardada; la de más de 2 MB y el formato no permitido se rechazan y no reemplazan la foto.
  - **Limpieza o reinicio:** Todavía no ejecutado: no hay token de Blob. Cuando se ejecute, quitar la foto de prueba si la siguiente prueba necesita un perfil sin foto, y cerrar la sesión.
  - **Si falla:** Si falla, abrir una ficha nueva en el registro de bugs. Hoy no hay issue de foto porque el caso está pendiente, no fallido.

### E-40 · CSV de proyectos y notas (cambios del #66)

- **ID:** `CP-AD-017` · **Área:** Admin / CSV · **Función:** exportar proyectos y notas
- **Qué busca probar:** contenido de los CSV de proyectos y notas, con los cambios del #66.
- **Historia relacionada:** `HU-AD-005`
- **Datos de entrada:** admin; proyectos enviados y notas guardadas.
- **Pasos:**
  1. Como admin, descargar `/admin/exportar/proyectos` y `/admin/exportar/notas`.
  2. Revisar columnas, fecha de envío y nombre del archivo.
- **Resultado esperado:** proyectos con nombre, equipo, integrantes con correo, problema, solución, links, estado y fecha de envío; notas con proyecto, juez, criterio, nota, comentario y promedio. Con el #66: fecha en hora de Costa Rica, una columna por criterio y archivo `notas-AAAA-MM-DD.csv`.
- **Resultado obtenido:** en #67 la descarga del admin respondió 200 y contenía el proyecto (E-24). **Cambió el proceso:** el resultado esperado debe actualizarse con el #66, que apunta a `Builder-PassportV1.2.0` (#62). Los cambios del #66 **no se probaron en E2E** (solo unitarias, 194/194). **Pendiente** para la parte del #66.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** En #67, la descarga del admin responde 200 y contiene el proyecto. La parte del #66 sigue pendiente.
  - **Limpieza o reinicio:** Guardar o borrar los CSV descargados. Cerrar la sesión de admin. No dar por probados los cambios del #66.
  - **Si falla:** Si falla la descarga ya observada en #67, abrir una ficha nueva. La parte del #66 no se marca como bug mientras no se ejecute.

---

## Parte 3 · Casos nuevos surgidos durante las pruebas (2)

### E-41 · Invitación repetida al mismo correo (comportamiento observado)

- **ID:** `CP-AU-040` (nuevo) · **Área:** Invitaciones · **Función:** invitación duplicada
- **Qué busca probar:** definir y verificar la regla para un correo invitado dos veces.
- **Historia relacionada:** `HU-IN-001`
- **Datos de entrada:** mismo correo de E-18.
- **Pasos:**
  1. Repetir E-18.
  2. Abrir el primer link y luego el segundo.
  3. Anotar cuál funciona.
- **Resultado esperado:** por definir con Esteban.
- **Resultado obtenido:** se crean dos invitaciones con links distintos y 2 filas. **Pendiente de decisión**; surgió al ampliar el spec 11.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** Quedan dos invitaciones con links distintos para el mismo correo. Todavía no hay resultado esperado aprobado.
  - **Limpieza o reinicio:** Anotar cuál de los dos links funciona. No borrar las filas hasta que Esteban decida.
  - **Si falla:** No abrir bug mientras la decisión esté pendiente. Si después de la decisión el comportamiento no coincide, abrir una ficha nueva.

### E-42 · Código HTTP del detalle de un proyecto ajeno

- **ID:** `CP-GA-002` · **Área:** Galería · **Función:** detalle por id directo
- **Qué busca probar:** si el detalle ajeno debe responder 404 o 403 (la documentación lo deja por definir).
- **Historia relacionada:** `HU-GA-001`
- **Datos de entrada:** URL del detalle de un proyecto de otro equipo.
- **Pasos:**
  1. Repetir E-12.
  2. Revisar el código HTTP de la respuesta en las herramientas del navegador.
- **Resultado esperado:** no mostrar datos; el código 404 o 403 está por definir.
- **Resultado obtenido:** HTTP **404** y «No encontramos esa página». **Pasó** en cuanto a no mostrar datos; falta confirmar el código esperado con Esteban.
- **Postcondición y qué hacer después:**
  - **Estado final esperado:** No se muestran datos del proyecto ajeno. La respuesta observada es HTTP 404 y «No encontramos esa página».
  - **Limpieza o reinicio:** Cerrar la sesión usada antes de la siguiente prueba. Mientras siga N1, el botón «Cerrar sesión» no aparece: cerrar el contexto del navegador o borrar las cookies de `localhost`.
  - **Si falla:** Si se muestran datos, abrir una ficha nueva. Si solo el código es distinto de lo que decida Esteban, registrar esa decisión antes de abrir un bug.

---

## Resumen de resultados obtenidos

| Grupo                         | Entradas |   Pasó | Falló | Pendiente |
| ----------------------------- | -------: | -----: | ----: | --------: |
| Casos nuevos de specs 10 y 11 |       25 |     25 |     0 |         0 |
| Anteriores con cambio         |       15 |      5 |     8 |         2 |
| Nuevos surgidos               |        2 |      1 |     0 |         1 |
| **Total**                     |   **42** | **31** | **8** |     **3** |
