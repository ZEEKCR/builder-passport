# Registro de bugs y errores · ZEEK Builder Passport

**Tipo:** documento vivo de registro de errores/bugs.
**Fecha de creación:** sábado 26 de diciembre de 2026 (hora de Costa Rica, UTC-6).
**Preparado por:** QR (Quality Robot, bot de QA, control de calidad) para Jeshua Venegas.
**Rama local de referencia:** `qa/local-e2e-update-2026-12-25`, commit local `d8b840d` (specs 10 y 11 ampliados), sobre `25c95d6` (PR —pull request, solicitud de cambio— #67, que incluye el #64, más la suite del #63).
**Estado del documento:** actualizado el lunes 28 de diciembre de 2026 con la mejora ISTQB (International Software Testing Qualifications Board, junta internacional de certificación en pruebas de software) de separar severidad y prioridad, y con ambiente, fecha de detección, issue (tarea) de GitHub y evidencia en cada ficha. Los 11 bugs abiertos ya están registrados en GitHub como issues #68 a #78, y este registro se subió como respaldo en el PR (pull request, solicitud de cambio) #79.

**Estado del documento (30 de diciembre de 2026):** documento oficial. El historial de cambios anterior se conserva en la línea «Estado del documento» de arriba.

> **Actualización del 30 de diciembre de 2026 (hora de Costa Rica).** El 29 de diciembre de 2026, al unir a `dev` el PR (pull request, solicitud de cambio) #64, la entrega final consolidada, en el commit `d9935b0`, GitHub cerró como completados los issues (tareas) #68 a #78, que corresponden a los 11 bugs de la sección 3. Ese cierre lo hizo el equipo de desarrollo en GitHub. Todavía falta la confirmación de QA (control de calidad): repetir en el despliegue de `dev` los casos de cada bug corregido. Hasta que esa repetición pase, ningún bug de este registro se marca como verificado por QA. Por eso las fichas y la tabla de la sección 2 conservan el estado observado el 25 y 26 de diciembre de 2026, y las correcciones del equipo llegaron a `dev` dentro del #64: los PR #80 a #87 (de Derling07) corrigieron #68, #70, #71, #72, #73, #75, #76 y #77; D5 (#74) se corrigió con `src/proxy.ts` y D1 (#69) con el límite de intentos en `src/lib/auth/http.ts`, ambos dentro del #64. El PR #79, que subió este registro como respaldo, se cerró sin unirse porque su contenido quedó incluido en el #64. El PR #90, abierto hacia `dev`, agrega un seguimiento del límite de intentos.
>
> **Ejemplo:** el issue #68 (N1, el botón «Cerrar sesión») figura cerrado en GitHub, pero N1 solo pasará a «verificado por QA» cuando se repita `CP-AU-008 / CP-AU-011` en el despliegue de `dev` y el botón aparezca para participante, juez y admin.
>
> **Confirmación del 30 de diciembre de 2026 (hora de Costa Rica).** QA (control de calidad) repitió los 11 bugs sobre el PR #90 (commit `80b4a1c`, compilación de producción local con Postgres 17). 10 ya no se reproducen: N1, N2, D1, D2, D4, D5, D6, D8, D10 y D11 quedan como «Corregido en el PR #90, pendiente de fusión a `dev`». D7 quedó corregido en la tarjeta del pasaporte de `/perfil`, pero el perfil público `/u/[username]` todavía desborda con una bio sin espacios; esa parte se separó como bug nuevo N4. Detalle en el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). La confirmación en el despliegue de `dev` sigue pendiente hasta que el PR #90 se fusione.

## Índice

| # | Sección | Qué encontrarás |
| --- | --- | --- |
| — | [Índice](#índice) | Esta tabla de contenidos, con enlaces a cada sección y a cada bug. |
| — | [De qué trata este documento y cada sección](#de-qué-trata-este-documento-y-cada-sección) | Guía breve para ubicarse rápido dentro del archivo. |
| — | [Glosario de siglas, acrónimos, códigos y abreviaturas](#glosario-de-siglas-acrónimos-códigos-y-abreviaturas) | Significado de cada sigla, código o abreviatura usada en el documento. |
| 1 | [Propósito](#1-propósito) | Para qué existe el registro, [fuentes usadas](#fuentes-usadas) y [cómo mantenerlo actualizado](#cómo-mantenerlo-actualizado). |
| 2 | [Resumen rápido (tabla índice)](#2-resumen-rápido-tabla-índice) | Tabla con los 11 bugs revisados en la confirmación del 30 dic (10 corregidos en el PR #90 y D7 corregido en parte), el bug nuevo N4 y los 2 resueltos, con severidad y prioridad por separado, issue de GitHub, área, caso de prueba e historia de usuario. |
| 3 | [Bugs abiertos verificados](#3-bugs-abiertos-verificados) | [Preparación común para reproducir](#preparación-común-para-reproducir-igual-para-todos-los-bugs) y la ficha completa de cada bug abierto. |
| 3.1 | [N1 · Desapareció el botón «Cerrar sesión» del encabezado para todos los roles](#n1--desapareció-el-botón-cerrar-sesión-del-encabezado-para-todos-los-roles) | Alta / P1 · Login y sesión / encabezado |
| 3.2 | [D1 · El límite de intentos no protege los formularios de autenticación](#d1--el-límite-de-intentos-no-protege-los-formularios-de-autenticación) | Alta / P1 · Registro, login y recuperación |
| 3.3 | [D2 · Correo duplicado en registro muestra mensaje en inglés y en el paso 5](#d2--correo-duplicado-en-registro-muestra-mensaje-en-inglés-y-en-el-paso-5) | Media / P2 · Registro |
| 3.4 | [D4 · El campo de código de equipo corta a 8 caracteres y rechaza códigos pegados con espacios](#d4--el-campo-de-código-de-equipo-corta-a-8-caracteres-y-rechaza-códigos-pegados-con-espacios) | Baja / P3 · Equipos |
| 3.5 | [D5 · Rutas protegidas responden HTTP 200 en compilación de producción](#d5--rutas-protegidas-responden-http-200-en-compilación-de-producción) | Baja / P3 · Permisos y rutas |
| 3.6 | [D6 · El error de bio de más de 280 caracteres aparece arriba del formulario y no junto al campo Bio](#d6--el-error-de-bio-de-más-de-280-caracteres-aparece-arriba-del-formulario-y-no-junto-al-campo-bio) | Baja / P4 · Perfil |
| 3.7 | [D7 · Bio larga sin espacios desborda la tarjeta del pasaporte](#d7--bio-larga-sin-espacios-desborda-la-tarjeta-del-pasaporte) | Baja / P4 · Perfil / accesibilidad |
| 3.8 | [D8 · El perfil público sin bio ni links muestra textos de ejemplo (descripción del perfil)](#d8--el-perfil-público-sin-bio-ni-links-muestra-textos-de-ejemplo-descripción-del-perfil) | Baja / P3 · Perfil público |
| 3.9 | [D10 · El link de invitación `/equipo/unirse/[codigo]` no avisa que el evento cerró](#d10--el-link-de-invitación-equipounirsecodigo-no-avisa-que-el-evento-cerró) | Baja / P3 · Cierre / equipos |
| 3.10 | [D11 · Salir o sacar integrante tras el cierre por solicitud directa responde HTTP 500](#d11--salir-o-sacar-integrante-tras-el-cierre-por-solicitud-directa-responde-http-500) | Baja / P4 · Cierre / equipos |
| 3.11 | [N2 · Falta `await connection()` en `/invitacion/[token]/page.tsx`](#n2--falta-await-connection-en-invitaciontokenpagetsx) | Baja / P3 · Invitaciones de jueces y admins |
| 3.12 | [N4 · Bio larga sin espacios desborda el perfil público `/u/[username]`](#n4--bio-larga-sin-espacios-desborda-el-perfil-público-uusername) | Baja / P4 · Perfil público / accesibilidad |
| 4 | [Historial de bugs resueltos](#4-historial-de-bugs-resueltos) | D3 y D9, con la verificación de que ya no se reproducen. |
| 5 | [Plantilla para registrar nuevos bugs](#5-plantilla-para-registrar-nuevos-bugs) | Bloque listo para copiar con cada bug nuevo. |

---

## De qué trata este documento y cada sección

Este es el registro vivo de bugs (errores o defectos) de ZEEK Builder Passport: reúne en un solo lugar cada error encontrado durante las pruebas, con su ID (identificador), caso de prueba, historia de usuario, área, explicación y pasos para reproducirlo y comprobar que existe. Sirve para que cualquier compañero del equipo, o alguien que lo lea en el futuro, entienda qué falla, dónde, qué tan grave es y cómo comprobarlo, sin tener que revisar todos los reportes anteriores.

> **Ejemplo:** un compañero que va a corregir el cierre de sesión abre el índice, entra a la ficha **N1**, lee la causa (archivo y línea) y sigue los pasos para ver el error con sus propios ojos.

| Bloque | De qué trata |
| --- | --- |
| **Encabezado y metadatos** | Tipo de documento, fecha, autor, rama y commit de referencia, y estado del documento. |
| **Índice** | Tabla de contenidos con enlaces directos a cada sección y a cada bug. |
| **De qué trata este documento y cada sección** | Esta guía: explica para qué sirve cada bloque del archivo. |
| **Glosario** | Significado de las siglas, acrónimos, códigos, prefijos y abreviaturas del documento (por ejemplo `CP`, `HU`, `P1` o `E2E`). |
| **1. Propósito** | Objetivo del registro, lista de fuentes de donde salen los datos y reglas para mantenerlo al día (bug nuevo, corregido, reabierto, datos faltantes y GitHub). |
| **2. Resumen rápido (tabla índice)** | Vista general en tabla: los 11 bugs revisados en la confirmación del 30 dic (10 corregidos en el PR #90 y D7 corregido en parte), el bug nuevo N4 y los 2 resueltos, con severidad y prioridad por separado, área, caso(s) de prueba, historia(s) de usuario, estado y rama o PR (pull request, solicitud de cambio). También indica el issue de GitHub de cada bug abierto y aclara qué hallazgos no se incluyen como bugs (N3, `CP-AU-040`, `CP-GA-002`). |
| **3. Bugs abiertos verificados** | Primero, la preparación común para reproducir cualquier bug en local. Después, una ficha por cada bug abierto (N1, D1, D2, D4, D5, D6, D7, D8, D10, D11, N2 y N4) con ID, título, estado, severidad y prioridad en campos separados, ambiente, fecha de detección, issue de GitHub, evidencia, caso de prueba, historia de usuario, área, explicación (qué ocurre, causa e impacto, con ejemplo) y pasos para ejecutarlo, con precondiciones, datos, resultado esperado y resultado obtenido. |
| **4. Historial de bugs resueltos** | Bugs que ya no se reproducen (D3) o que no son defectos del producto (D9), con la verificación hecha, para conservar la trazabilidad sin mezclarlos con los abiertos. |
| **5. Plantilla para registrar nuevos bugs** | Formato vacío para copiar y completar con cada bug nuevo que aparezca en próximas pruebas, usando solo datos observados. |

---

## Glosario de siglas, acrónimos, códigos y abreviaturas

### Siglas y términos de QA (control de calidad) y tecnología

| Sigla / término | Significado |
| --- | --- |
| **QA** | Quality assurance: control o aseguramiento de la calidad. |
| **QR** | Quality Robot: el bot de QA que preparó este registro para Jeshua Venegas. |
| **E2E** | End-to-end: prueba de punta a punta, que recorre un flujo completo desde la pantalla como lo haría una persona real. |
| **PR** | Pull request: solicitud de cambio en GitHub. Dentro de un ID (identificador), `PR` significa el área **Proyectos** (ver prefijos de área). |
| **PR #61 a #67** | Números de los PR abiertos en `ZEEKCR/builder-passport`. #63 es la documentación y suite E2E de QA; #64 trae proyectos, galería y jueces; #65, fotos y revisión responsive; #66, cambios en la exportación CSV; #67 incluye el #64 y corrige la invitación y el cierre de calificación. |
| **Issue** | Tarea o reporte registrado en GitHub (por ejemplo, el issue #57 sobre PGlite). |
| **CI** | Integración continua: ejecución automática de pruebas en cada cambio (por ejemplo, en GitHub Actions). Dentro de un ID, `CI` significa el área **Cierre de envíos**. |
| **UI** | User interface: interfaz de usuario, lo que la persona ve y usa en pantalla. |
| **CSV** | Comma-separated values: archivo de valores separados por comas, usado en las exportaciones del panel de admin. |
| **HTTP** | Hypertext transfer protocol: protocolo de transferencia de hipertexto. Sus códigos indican el resultado de una respuesta: 200 (éxito), 307 (redirección), 400 (pedido inválido), 403 (prohibido), 404 (no encontrado), 429 (demasiados pedidos) y 500 (error del servidor). |
| **API** | Application programming interface: interfaz de programación que permite a un programa comunicarse con otro (por ejemplo, la API de autenticación). |
| **BD** | Base de datos. |
| **PM** | Project manager: gerente de proyecto (en este proyecto, Esteban). |
| **MVP** | Minimum viable product: producto mínimo viable, lo que entra en el lanzamiento. |
| **ISTQB** | International Software Testing Qualifications Board: junta internacional de certificación en pruebas de software. |
| **Spec** | Specification: archivo de especificación de pruebas automatizadas (por ejemplo, `tests/e2e/specs/02-registro-login.spec.ts`). |
| **Playwright** | Herramienta que automatiza el navegador para correr las pruebas E2E. |
| **pnpm** | Gestor de paquetes y comandos del proyecto (`pnpm dev`, `pnpm build`, `pnpm event:close-date`). |
| **npx** | Ejecutor de paquetes de Node.js; se usa para correr Playwright (`npx playwright test`). |
| **`pnpm dev`** | Levanta la app en modo desarrollo. |
| **`pnpm build`** | Genera la compilación de producción de la app. |
| **`dev`** | Rama principal de desarrollo del repositorio, donde se integran los PR. |
| **`main`** | Rama principal y estable del repositorio. |
| **Rama** | Línea de trabajo independiente en Git. |
| **Commit** | Cambio guardado en Git, identificado por un código corto (por ejemplo, `d8b840d`). |
| **Merge** | Fusión: integrar los cambios de un PR o una rama en otra. |
| **Preview** | Versión de prueba publicada en línea (por ejemplo, en Vercel) antes de producción. |
| **Producción** | Versión real de la app que usan las personas. |
| **PGlite** | Base de datos PostgreSQL embebida que se usa en local para las pruebas. |
| **Postgres** | PostgreSQL: sistema de base de datos real usado fuera del entorno local. |
| **Neon** | Servicio de base de datos PostgreSQL en la nube usado en el despliegue. |
| **Rate limit** | Límite de intentos: cantidad máxima de intentos permitidos en un tiempo (por ejemplo, en el login). |
| **Server action** | Acción del servidor: función del servidor que procesa lo que se envía desde un formulario. |
| **Solicitud directa** | Pedido enviado directo al servidor, sin usar los botones de la pantalla. |
| **Better Auth** | Librería de autenticación (registro, login y recuperación de contraseña) que usa la app. |
| **Next.js** | Framework (marco de trabajo) con el que está construida la app. |
| **Streaming** | Renderizado por partes: el servidor empieza a enviar la página antes de terminar de decidir la respuesta. |
| **Prerenderizado** | Generación anticipada de una página antes de que alguien la pida. |
| **Login / logout** | Inicio de sesión / cierre de sesión. |
| **Cookie** | Dato que el navegador guarda para mantener la sesión iniciada. |
| **Token** | Código único y temporal de un enlace (por ejemplo, de invitación o de restablecer contraseña). |
| **Username** | Nombre de usuario que aparece en la dirección del perfil público `/u/[username]`. |
| **IP** | Internet protocol: dirección de red desde la que se conecta una persona. |
| **Bio** | Biografía o descripción corta del perfil (máximo 280 caracteres). |
| **Link** | Enlace. |
| **Admin** | Administrador. |
| **Header / `<header>`** | Encabezado o barra de navegación superior de la página. |
| **`cta`** | Call to action: marca de estilo de un enlace del encabezado; en N1, `cta: "ghost"`. |
| **`maxlength` / `maxLength`** | Límite máximo de caracteres de un campo. |
| **`default`** | Caso por defecto de una condición, usado cuando no coincide ningún caso conocido. |
| **`safeParse` / `fieldErrors`** | Funciones y datos de validación: revisar un formulario y guardar los errores de cada campo. |
| **`connection()`** | Función de Next.js que marca que la página debe esperar la solicitud real antes de ejecutarse. |
| **`Date.now()`** | Función que devuelve la fecha y hora actual. |
| **`TeamError`** | Error propio de la lógica de equipos. |
| **`BP_FASE_CIERRE=1`** | Variable que indica a las pruebas que corran en la fase de cierre del evento. |
| **Corrida** | Ejecución completa de las pruebas (por ejemplo, la corrida 2 del 8 de diciembre). |
| **Regresión** | Falla que reaparece o aparece en algo que antes funcionaba, después de un cambio. |
| **Fase abierta / fase de cierre** | Evento sin fecha de cierre / evento con las entregas ya cerradas. |
| **Asistente** | Formulario dividido en pasos (por ejemplo, el registro en 5 pasos). |
| **Voseo** | Uso de «vos» en los mensajes (por ejemplo, «Esperá un minuto»). |
| **UTC-6** | Hora de Costa Rica. |
| **`AAAA-MM-DD`** | Formato de fecha: año, mes y día (por ejemplo, 2026-12-26). |

### Códigos de bugs, severidad y prioridad

| Código | Significado |
| --- | --- |
| **ID** | Identificador único de un bug, caso o historia. |
| **D1 a D11** | Defectos previos, encontrados en corridas anteriores (corrida 2). Al 30 dic 2026: D1, D2, D4, D5, D6, D8, D10 y D11 corregidos en el PR #90, pendientes de fusión a `dev`; D7 corregido en parte (el perfil público se separó como N4). Resueltos: D3 y D9. |
| **N1 a N3** | Defectos o hallazgos nuevos encontrados al revisar los PR recientes. N1 y N2 quedaron corregidos en el PR #90, pendientes de fusión a `dev`; N3 es un riesgo de integración entre PR, no un bug de código. N4 ya se usa (bio sin espacios que desborda el perfil público `/u/[username]`, detectado el 30 dic 2026). N5 es el siguiente ID libre. |
| **Severidad** | Impacto **técnico** del bug sobre el sistema o sobre las personas: Alta, Media o Baja. Según ISTQB (International Software Testing Qualifications Board, junta internacional de certificación en pruebas de software), responde a «¿qué tanto daño hace?». |
| **Prioridad** | Urgencia de **negocio** para corregirlo: **P1** (urgente), **P2** (alta), **P3** (media) y **P4** (baja). Según ISTQB, responde a «¿qué tan pronto hay que corregirlo?». |
| **Diferencia entre severidad y prioridad** | Son independientes: un bug puede tener severidad baja y prioridad alta, o al revés. En este registro se anotan en dos campos separados. |
| **Alta / P1** | Combinación actual de N1 y D1: severidad alta y prioridad P1. |
| **Media / P2** | Combinación actual de D2: severidad media y prioridad P2. |
| **Baja / P3** | Combinación actual de D4, D5, D8, D10 y N2: severidad baja y prioridad P3. |
| **Baja / P4** | Combinación actual de D6, D7 y D11: severidad baja y prioridad P4. |
| **Ambiente** | Dónde se observó el bug: equipo local, modo (`pnpm dev` o compilación de producción), base de datos (PGlite o Postgres), navegador y rama o commit. |
| **Fecha de detección** | Día en que el bug se registró por primera vez en una corrida o reporte. Si la fuente no da el día exacto, se indica la corrida y se aclara. |
| **Evidencia** | Captura, traza o archivo de resultados que muestra el bug. Si no hay un archivo concreto, se escribe «Pendiente de adjuntar». |
| **Abierto / Reabierto / Resuelto** | Estados de un bug: sigue ocurriendo / volvió a aparecer después de corregido / ya no se reproduce. |
| **EXT-\*** | Pruebas extendidas agregadas para un defecto. `EXT-D1-REG`, `EXT-D1-REC` y `EXT-D1-RES`: pruebas extendidas de D1 para registro, recuperación y restablecimiento de contraseña. |
| **E-26 a E-38** | Número de entrada de cada caso en `REGISTRO-EJECUCION-PRUEBAS-2026-12-25-al-26.md` (antes `DOCUMENTO-EJECUCION-PRUEBAS-2026-12-26.md`). |
| **`[PASO]`** | Etiqueta de resultado: la prueba se ejecutó y dio el resultado esperado. |
| **Exploratorio** | Hallazgo encontrado revisando la app o el código sin un caso de prueba con ID. |
| **M** | Posible mejora (no es un defecto). |

### Prefijos de casos de prueba, historias de usuario y criterios

| Prefijo | Significado | Formato / ejemplo |
| --- | --- | --- |
| **CP** | Caso de prueba. | `CP-<área>-nnn`, por ejemplo `CP-AU-008`. |
| **HU** | Historia de usuario. | `HU-<área>-nnn`, por ejemplo `HU-AU-003`. |
| **CA** | Criterio de aceptación dentro de una historia de usuario. | `CA-1`, `CA-3`. |
| **RF / RNF** | Requisito funcional / requisito no funcional (usados en `docs/qa/`). | `RF-EQ-01a`. |

### Prefijos de área

| Prefijo | Área |
| --- | --- |
| **AU** | Autenticación y permisos (registro, login, cierre de sesión, recuperación y permisos por rol). |
| **PF** | Perfiles y consentimiento. Es el prefijo de `docs/qa/` para perfil (por ejemplo, `CP-PF-003`). |
| **PE** | Perfil del participante y perfil público. Es el prefijo usado en las historias de usuario de la valoración del 26 dic (por ejemplo, `HU-PE-001`), equivalente a `PF`. |
| **EQ** | Equipos. |
| **PR** | Proyectos (dentro de un ID). |
| **GA** | Galería de proyectos. |
| **IN** | En la valoración del 26 dic y en este registro: invitaciones de jueces y administradores (por ejemplo, `HU-IN-002`). En `docs/qa/`, `IN` se usa para insignias de la propuesta futura. |
| **JZ** | Jueces y calificación. |
| **AD** | Panel de administración y exportación. |
| **CI** | Cierre de envíos (dentro de un ID). |
| **AC** | Accesibilidad, navegación y carga de archivos o fotos (por ejemplo, `HU-AC-002`). |

> **Ejemplo:** `CP-CI-019` es el caso de prueba 019 del área Cierre de envíos, y `HU-PE-002` es la historia de usuario 002 del área Perfil.

> **Ejemplo de severidad y prioridad:** un texto de ejemplo en la portada puede tener severidad baja, porque no rompe el sistema, y prioridad alta si mañana hay una presentación pública. Al revés, un error interno grave en una pantalla que nadie usa antes del lanzamiento puede tener severidad alta y prioridad baja.

---

## 1. Propósito

Este documento reúne en un solo lugar cada bug (error o defecto) encontrado durante las pruebas de ZEEK Builder Passport. Para cada bug guarda su ID (identificador), su caso de prueba correspondiente, su historia de usuario, su área, la explicación del error y los pasos para ejecutar el error y comprobar que sí existe.

También sirve como formato reutilizable para proyectos futuros: la plantilla de la sección 5 se puede copiar tal cual en otro proyecto.

> **Ejemplo:** si en la próxima corrida vuelve a fallar el cierre de sesión, se abre la ficha **N1**, se siguen sus pasos y se compara el resultado con el «Resultado obtenido actual» para saber si el bug sigue o ya se corrigió.

### Fuentes usadas

| Fuente | Qué aporta al registro |
| --- | --- |
| `REPORTE-QA-LOCAL-2026-12-25.md` | Estado de D1 a D11 en #67/#64 y #65, defectos nuevos N1, N2 y N3, archivos y líneas de código |
| `BORRADOR-ISSUES-2026-12-25.md` | Severidad y prioridad, PR afectados, resultado esperado de cada defecto |
| `DOCUMENTO-EVALUACION-PRUEBAS-2026-12-26.md` | Resultados de las 120 pruebas E2E (end-to-end, de punta a punta) del 26 dic |
| `REGISTRO-EJECUCION-PRUEBAS-2026-12-25-al-26.md` (antes `DOCUMENTO-EJECUCION-PRUEBAS-2026-12-26.md`) | Pasos, datos, resultado esperado y resultado obtenido de los casos que fallan (E-26 a E-33) y de los CSV (valores separados por comas) que antes fallaban por D3 (E-34 a E-38) |
| `VALORACION-PRUEBAS-E-HISTORIAS-USUARIO-2026-12-26.md` | Historias de usuario `HU-...` y sus criterios de aceptación que hoy fallan por cada defecto |
| `builder-passport/docs/qa/08-reportes-y-evaluaciones/reporte-corrida-2.md` (solo lectura) | Pasos, casos afectados y esperado vs. real de D1 a D11 en la corrida 2 |
| `/workspace/Pruebas para el Builder Passport/qa-reportes/REPORTE.md` (solo lectura) | Casos afectados y confirmación de D4 a D11 |
| Specs de `builder-passport/tests/e2e/specs/` (solo lectura) | Archivo de spec y datos de entrada exactos de cada caso automatizado |

### Cómo mantenerlo actualizado

1. **Bug nuevo:** copiar la plantilla de la sección 5, darle el siguiente ID libre (por ejemplo `N5`, porque `N1` a `N4` ya existen), completar todos los campos solo con datos observados y agregarlo a la tabla de la sección 2 y a las fichas de la sección 3.
2. **Bug corregido:** después de una prueba de confirmación que pase, mover su ficha a la sección 4 (historial de resueltos), anotar la fecha, la rama o el PR que lo corrigió y el caso con el que se confirmó, y tachar su fila en la tabla de la sección 2.
3. **Bug que vuelve a aparecer:** si un bug resuelto se reproduce otra vez, devolverlo a la sección 3 con el estado «Reabierto» y la fecha.
4. **Sin datos:** si falta el caso de prueba, la historia de usuario o un paso, escribir «Sin caso documentado» o «Sin dato registrado» en vez de inventarlo.
5. **GitHub:** no subir este documento ni crear issues sin la aprobación de Jeshua. Cuando se cree el issue, anotar su número y enlace en el campo «Issue en GitHub» de la ficha.

---

## 2. Resumen rápido (tabla índice)

**Estado al 30 de diciembre de 2026, según la confirmación sobre el PR #90** (commit `80b4a1c`): **10 corregidos en el PR #90, pendientes de fusión a `dev`** (N1, N2, D1, D2, D4, D5, D6, D8, D10 y D11); **1 corregido en parte** (D7: `/perfil` corregido, el perfil público se separó como N4); **1 abierto** (N4). Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md).

| ID | Título | Severidad | Prioridad | Issue en GitHub | Área | Caso(s) de prueba | Historia(s) de usuario | Estado | Rama / PR de referencia |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **N1** | Desapareció el botón «Cerrar sesión» del encabezado para todos los roles | Alta | P1 | [#68](https://github.com/ZEEKCR/builder-passport/issues/68) | Login y sesión / encabezado | `CP-AU-008 / CP-AU-011` | `HU-AU-003` · Cierre de sesión; `HU-AC-003` · Navegación por rol en el encabezado | Corregido en el PR #90, pendiente de fusión a `dev`; ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md) | #64 y #67; rama local `qa/local-e2e-update-2026-12-25` |
| **D1** | El límite de intentos no protege los formularios de autenticación | Alta | P1 | [#69](https://github.com/ZEEKCR/builder-passport/issues/69) | Registro, login y recuperación | `CP-AU-033`, `EXT-D1-REG`, `EXT-D1-REC`, `EXT-D1-RES` | `HU-AU-002` · Inicio de sesión; `HU-AU-001` · Registro de participante; `HU-AU-004` · Recuperar contraseña | Corregido en el PR #90, pendiente de fusión a `dev`; ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md) | `dev`, #64, #65, #66, #67 |
| **D2** | Correo duplicado en registro muestra mensaje en inglés y en el paso 5 | Media | P2 | [#70](https://github.com/ZEEKCR/builder-passport/issues/70) | Registro | `CP-AU-005` | `HU-AU-001` · Registro de participante | Corregido en el PR #90, pendiente de fusión a `dev`; ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md) | `dev`, #64, #65, #66, #67 |
| **D4** | El campo de código de equipo corta a 8 caracteres y rechaza códigos pegados con espacios | Baja | P3 | [#72](https://github.com/ZEEKCR/builder-passport/issues/72) | Equipos | `CP-EQ-026` | `HU-EQ-002` · Unirse con código o link | Corregido en el PR #90, pendiente de fusión a `dev`; ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md) | `dev`, #64, #65, #66, #67 |
| **D5** | Rutas protegidas responden HTTP (protocolo de transferencia de hipertexto) 200 en compilación de producción | Baja | P3 | [#74](https://github.com/ZEEKCR/builder-passport/issues/74) | Permisos y rutas | `CP-AU-015`, `CP-AU-016`, `CP-AU-018`, `CP-PF-017`, `CP-EQ-021`, `CP-AU-007` (fallaron solo en la corrida 2, con `pnpm build`) | `HU-AU-005` · Permisos por rol; `HU-PE-002` · Perfil público sin correo; `HU-EQ-007` · Buscar equipo | Corregido en el PR #90, pendiente de fusión a `dev`; ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md) | `dev`, #64, #65, #66, #67 |
| **D6** | El error de bio de más de 280 caracteres aparece arriba del formulario y no junto al campo Bio | Baja | P4 | [#76](https://github.com/ZEEKCR/builder-passport/issues/76) | Perfil | `CP-PF-003` (asociado en la corrida 2; el caso automatizado no revisa la ubicación del mensaje) | `HU-PE-001` · Ver y editar mi perfil | Corregido en el PR #90, pendiente de fusión a `dev`; ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md) | `dev`, #64, #65, #67 |
| **D7** | Bio larga sin espacios desborda la tarjeta del pasaporte | Baja | P4 | [#77](https://github.com/ZEEKCR/builder-passport/issues/77) | Perfil / accesibilidad | `CP-PF-003` (asociado en la corrida 2; sin caso automatizado propio del desborde) | `HU-AC-002` · Accesibilidad y uso en celular; `HU-PE-001` · Ver y editar mi perfil | Corregido en parte en el PR #90 (`/perfil`); el perfil público se separó como N4; ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md) | `dev`, #64, #65, #67 |
| **D8** | El perfil público sin bio ni links muestra textos de ejemplo (descripción del perfil) | Baja | P3 | [#71](https://github.com/ZEEKCR/builder-passport/issues/71) | Perfil público | Sin caso con ID: la corrida 2 lo marca como «Exploratorio» | `HU-PE-002` · Perfil público sin correo | Corregido en el PR #90, pendiente de fusión a `dev`; ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md) | `dev`, #64, #65, #67 |
| **D10** | El link de invitación `/equipo/unirse/[codigo]` no avisa que el evento cerró | Baja | P3 | [#73](https://github.com/ZEEKCR/builder-passport/issues/73) | Cierre / equipos | `CP-CI-019 (2)` | `HU-EQ-002` · Unirse con código o link; `HU-EQ-008` · Ver mi equipo y cuántos faltan | Corregido en el PR #90, pendiente de fusión a `dev`; ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md) | `dev`, #64, #65, #66, #67 |
| **D11** | Salir o sacar integrante tras el cierre por solicitud directa responde HTTP 500 | Baja | P4 | [#78](https://github.com/ZEEKCR/builder-passport/issues/78) | Cierre / equipos | `CP-CI-010`, `CP-CI-011` (parte de servidor) | `HU-EQ-003` · Salir del equipo; `HU-EQ-006` · Sacar a un miembro | Corregido en el PR #90, pendiente de fusión a `dev`; ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md) | `dev`, #64, #65, #66, #67 |
| **N2** | Falta `await connection()` en `/invitacion/[token]/page.tsx` | Baja | P3 | [#75](https://github.com/ZEEKCR/builder-passport/issues/75) | Invitaciones de jueces y admins | Sin caso E2E automatizado | `HU-IN-002` · Aceptar invitación (la más directa) | Corregido en el PR #90, pendiente de fusión a `dev`; ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md) | #64 / #67 |
| **N4** | Bio larga sin espacios desborda el perfil público `/u/[username]` | Baja | P4 | Pendiente (no creado) | Perfil público / accesibilidad | `CP-PF-003` (asociado; sin caso automatizado propio del desborde) | `HU-AC-002` · Accesibilidad y uso en celular; `HU-PE-001` · Ver y editar mi perfil | Abierto | PR (pull request, solicitud de cambio) #90, commit `80b4a1c`; separado de D7; ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md) |

**Bugs resueltos: 2** (D3 y D9), detallados en la sección 4.

| ID | Título | Estado | Verificación |
| --- | --- | --- | --- |
| ~~D3~~ | Fallo de PGlite (base de datos local embebida) con doble instancia en la exportación CSV local (issue #57) | Resuelto | `05-admin.spec.ts` pasó 13/13, incluidos los 6 CSV |
| ~~D9~~ | `pnpm event:close-date` falla sobre PGlite mientras corre el servidor | No es defecto del producto (limitación local) | Con el servidor apagado funciona |

**No incluidos como bugs:**
- **N3** (riesgo de integración entre #64, #65 y #66): el reporte del 25 dic lo describe como riesgo de coordinación de PR, no como bug de código. #64 y #65 comparten 15 archivos (7 con conflicto directo) y #66 apunta a `Builder-PassportV1.2.0` (#62).
- **`CP-AU-040`** (invitar dos veces el mismo correo): comportamiento observado, pendiente de decisión de Esteban (PM, gerente de proyecto). En la confirmación del 30 dic sobre el PR #90 se repitió lo mismo que el 26 dic (E-41): se crean 2 invitaciones con links distintos. ❓ Pregunta abierta para Esteban: ¿invitar dos veces el mismo correo debe rechazarse?
- **`CP-GA-002`** (detalle ajeno responde HTTP 404): pasó en cuanto a no mostrar datos; falta confirmar con Esteban si debe ser 404 o 403. En la confirmación del 30 dic sobre el PR #90, el detalle de un proyecto ajeno no mostró datos y mostró «No encontramos esa página», pero la respuesta fue HTTP 200; el 26 dic (E-42) se observó HTTP 404. ❓ Pregunta abierta para Esteban: ¿el código esperado es 404? No se abrió bug porque el contenido protegido no se muestra.

---

## 3. Bugs abiertos verificados

### Preparación común para reproducir (igual para todos los bugs)

Sale de la sección «Preparación» del documento de ejecución del 26 dic:

1. Trabajar solo en local: `http://localhost:3000`. No usar el preview ni producción.
2. Desde la raíz del repositorio, con el servidor apagado, reiniciar la base local: `bash tests/e2e/scripts/reset-db.sh` (siembra también los 5 criterios de calificación).
3. Levantar la app: `pnpm dev`.
4. Cuentas de prueba: `tests/e2e/test-data/datos-qa.json` (admin `admin.qa`, juez `juez.qa` y participantes). Las personas nuevas se registran con correos `@zeek-qa.test`.
5. **Fase abierta:** evento sin fecha de cierre. **Fase de cierre:** con el servidor apagado, `pnpm event:close-date 2026-12-01` y volver a levantar.
6. **Automático (opcional):** `cd tests/e2e && npx playwright test`; para la fase de cierre, anteponer `BP_FASE_CIERRE=1`.

---

### N1 · Desapareció el botón «Cerrar sesión» del encabezado para todos los roles

- **ID (identificador):** N1
- **Título:** Desapareció el botón «Cerrar sesión» del encabezado para todos los roles con sesión iniciada.
- **Estado:** Corregido en el PR #90, pendiente de fusión a `dev`. Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). Estado anterior (25 y 26 dic): Abierto. Regresión nueva introducida por el PR #64. El borrador de issues recomienda bloquear el merge de #64 hasta corregirla. Afecta a #64 (`feature/proyectos-jueces`) y por herencia a #67.
- **Severidad:** Alta (regresión bloqueante de autenticación: ninguna persona con sesión puede cerrarla desde el encabezado).
- **Prioridad:** P1 (urgente para salida a producción; bloquea la fusión de #64 y #67).
- **Ambiente:** Local, `http://localhost:3000`, con `pnpm dev` y PGlite (base de datos local embebida), Chromium. Rama local `qa/local-e2e-update-2026-12-25`, commit `d8b840d`, sobre `25c95d6` (PR #67, que incluye el #64).
- **Fecha de detección:** Viernes 25 de diciembre de 2026 (`REPORTE-QA-LOCAL-2026-12-25.md`, donde aparece como regresión nueva). Se volvió a confirmar el 26 de diciembre de 2026.
- **Issue en GitHub:** [#68](https://github.com/ZEEKCR/builder-passport/issues/68)
- **Evidencia:** Captura de la falla del 26 dic: `builder-passport/tests/e2e/resultados/test-results/02-registro-login-Login-y--60adf-la-cookie-vieja-ya-no-sirve-chromium/test-failed-1.png`, con su `error-context.md` en la misma carpeta. También `builder-passport/tests/e2e/resultados/resultados.json`.
- **Caso(s) de prueba correspondiente(s):** `CP-AU-008 / CP-AU-011` · «Login válido, logout, y la cookie vieja ya no sirve», en `tests/e2e/specs/02-registro-login.spec.ts`. Entrada E-26 del documento de ejecución. La prueba agota el tiempo de 90 s. Solo cubre al participante: no hay prueba E2E propia que cierre sesión como juez o como admin.
- **Historia(s) de usuario correspondiente(s):** `HU-AU-003` · Cierre de sesión (CA-1: «Hoy falla: N1»); `HU-AC-003` · Navegación por rol en el encabezado (CA-3: «Hoy falla: N1»).
- **Área:** Login y sesión / encabezado y navegación por rol.
- **Explicación del error:**
  - **Qué ocurre:** al iniciar sesión como participante, juez o admin, el botón «Cerrar sesión» ya no aparece en el encabezado de navegación, así que ninguna persona con sesión puede cerrarla desde la interfaz (UI, interfaz de usuario).
  - **Causa raíz confirmada:** en el PR #64, `src/components/site-header-client.tsx:91` cambió la condición de `links.some((item) => item.href === "/perfil")` a `links.some((item) => item.cta === "ghost")`, pero `src/components/site-header.tsx:9-28` filtra `item.label !== "Cerrar sesión"` para participantes y devuelve arreglos fijos sin `cta: "ghost"` para jueces y admins. Como ningún enlace trae esa marca, el botón nunca se muestra.
  - **Impacto:** en un equipo compartido, la persona no puede cerrar su sesión al terminar. Es el bloqueo principal antes de fusionar #64 o #67.
  > **Ejemplo:** un juez usa una computadora compartida, termina de calificar y no encuentra «Cerrar sesión»; la siguiente persona que use esa computadora entra a su cuenta.
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** preparación común, fase abierta. Tener una cuenta de participante (por ejemplo `libre2`, usada por la prueba), y si se quiere revisar por rol, una de juez y una de admin.
  - **Datos de entrada:** participante con sesión (correo y contraseña de la cuenta de prueba).
  - **Pasos:**
    1. Iniciar sesión en `/login` como participante.
    2. Observar la barra de navegación superior (`<header>`) y buscar «Cerrar sesión».
    3. Repetir los pasos 1 y 2 con una cuenta de juez y con una de admin.
    4. Opcional, automático: correr `CP-AU-008 / CP-AU-011` en `tests/e2e/specs/02-registro-login.spec.ts`.
  - **Resultado esperado:** el botón «Cerrar sesión» aparece visible para todo usuario autenticado y cierra la sesión al pulsarlo; después, `/perfil` lleva a `/login`.
  - **Resultado obtenido actual:** no se muestra el botón «Cerrar sesión» para ningún rol. Falla la prueba E2E `CP-AU-008 / CP-AU-011` (26 dic: **Falló**).

---

### D1 · El límite de intentos no protege los formularios de autenticación

- **ID (identificador):** D1
- **Título:** El límite de intentos (rate limit) no aplica a los formularios de login, registro, recuperación y restablecimiento de contraseña.
- **Estado:** Corregido en el PR #90, pendiente de fusión a `dev`. Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). Estado anterior (25 y 26 dic): Abierto (sigue abierto en #67/#64 y en #65). Afecta a `dev`, #64, #65, #66 y #67.
- **Severidad:** Alta (riesgo de seguridad: los formularios de autenticación permiten intentos ilimitados).
- **Prioridad:** P1 (urgente; la corrida 2 recomienda corregirlo antes de abrir inscripciones).
- **Ambiente:** Local. Corrida 2: compilación de producción (`pnpm build`) con Postgres local, rama `dev`, commit `92e4e3b`. Reconfirmado el 25 y el 26 dic con `pnpm dev` y PGlite, rama local `qa/local-e2e-update-2026-12-25`.
- **Fecha de detección:** Martes 8 de diciembre de 2026 (corrida 2, `reporte-corrida-2.md`).
- **Issue en GitHub:** [#69](https://github.com/ZEEKCR/builder-passport/issues/69)
- **Evidencia:** Capturas de la corrida 2 en `builder-passport/docs/qa/08-reportes-y-evaluaciones/evidencias/`: `CP-AU-033_fallo_sexto-intento-sin-bloqueo.png`, `EXT-D1-REG_fallo_registro-sin-limite.png`, `EXT-D1-REC_fallo_recuperar-sin-limite.png` y `EXT-D1-RES_fallo_restablecer-sin-limite.png`. Capturas del 26 dic en `builder-passport/tests/e2e/resultados/test-results/` (carpetas de `CP-AU-033` y del spec 09).
- **Caso(s) de prueba correspondiente(s):** `CP-AU-033` en `tests/e2e/specs/02-registro-login.spec.ts`; `EXT-D1-REG`, `EXT-D1-REC` y `EXT-D1-RES` en `tests/e2e/specs/09-limites-intentos.spec.ts`. Entradas E-28 a E-31 del documento de ejecución. Los 4 fallaron el 25 y el 26 dic.
- **Historia(s) de usuario correspondiente(s):** `HU-AU-002` · Inicio de sesión (CA-3: «Hoy falla: D1»); `HU-AU-001` · Registro de participante (trazabilidad con `EXT-D1-REG`); `HU-AU-004` · Recuperar contraseña (CA-5: «Hoy falla: D1»).
- **Área:** Registro, login y recuperación de contraseña (límites de intentos).
- **Explicación del error:**
  - **Qué ocurre:** los formularios permiten intentos ilimitados: el 6.º intento de login no se bloquea, se crean 6 cuentas seguidas en el registro, se aceptan 4 pedidos seguidos de recuperación y 24 envíos seguidos de restablecimiento.
  - **Causa raíz confirmada:** las server actions (acciones del servidor) en `src/app/actions/auth.ts` llaman a `auth.api.*` directamente, sin pasar por el límite de intentos de la API (interfaz de programación), que solo protege la API HTTP. La API directa sí bloquea (login y registro en el 6.º, recuperación en el 4.º).
  - **Impacto:** riesgo de seguridad: se pueden probar contraseñas o crear cuentas en masa desde los formularios. La corrida 2 recomienda corregirlo antes de abrir inscripciones.
  > **Ejemplo:** alguien prueba 50 contraseñas seguidas en `/login` desde el formulario y nunca ve «Demasiados intentos».
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** preparación común, fase abierta. Usar la misma IP (dirección de red) en todos los envíos de cada formulario.
  - **Datos de entrada:** login: cuenta existente (la prueba usa `libre8`) y contraseña incorrecta 6 veces (`ClaveMala-1` a `ClaveMala-6`); registro: 6 registros desde la misma IP; recuperación: 4 pedidos desde la misma IP; restablecimiento: 24 envíos con token falso.
  - **Pasos:**
    1. **Login:** abrir `/login` e intentar entrar 6 veces con contraseña incorrecta.
    2. **Registro:** enviar 6 registros desde el formulario de `/registro` y consultar la API de registro.
    3. **Recuperación:** enviar 4 pedidos desde `/recuperar` y consultar la API.
    4. **Restablecimiento:** enviar 24 veces el formulario de nueva contraseña con un token falso y consultar la API.
  - **Resultado esperado:** al pasar el límite aparece un aviso de «demasiados intentos» y no se procesa el envío. Login: en el sexto intento aparece «Demasiados intentos. Esperá un minuto y volvé a intentar.». Registro: el sexto envío se bloquea. Recuperación: la API responde 429 (demasiados pedidos). Restablecimiento: aparece «Demasiados intentos» o la API responde 429.
  - **Resultado obtenido actual:** ningún formulario se bloquea. Login: no apareció el mensaje. Registro: los 6 envíos salieron bien y la API respondió HTTP 200. Recuperación: la API respondió HTTP 200. Restablecimiento: 0 de 24 envíos mostraron el aviso y la API respondió HTTP 400. Los 4 casos **Fallaron**.

---

### D2 · Correo duplicado en registro muestra mensaje en inglés y en el paso 5

- **ID (identificador):** D2
- **Título:** Al registrarse con un correo ya usado, el aviso sale en inglés y en el paso 5 del asistente.
- **Estado:** Corregido en el PR #90, pendiente de fusión a `dev`. Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). Estado anterior (25 y 26 dic): Abierto (sigue abierto en #67/#64 y en #65). Afecta a `dev`, #64, #65, #66 y #67.
- **Severidad:** Media (no crea otra cuenta, pero el aviso sale en inglés y lejos del campo Correo).
- **Prioridad:** P2 (alta: afecta la experiencia de registro de forma notoria).
- **Ambiente:** Local. Corrida 2: compilación de producción con Postgres local, rama `dev`, commit `92e4e3b`. Reconfirmado el 25 y el 26 dic con `pnpm dev` y PGlite.
- **Fecha de detección:** Martes 8 de diciembre de 2026 (corrida 2, `reporte-corrida-2.md`).
- **Issue en GitHub:** [#70](https://github.com/ZEEKCR/builder-passport/issues/70)
- **Evidencia:** Captura de la corrida 2: `builder-passport/docs/qa/08-reportes-y-evaluaciones/evidencias/CP-AU-005_fallo_correo-duplicado-mensaje-ingles.png`. Captura del 26 dic: `builder-passport/tests/e2e/resultados/test-results/02-registro-login-Registro-81f89--rechazado-sin-crear-cuenta-chromium/test-failed-1.png`.
- **Caso(s) de prueba correspondiente(s):** `CP-AU-005` · «Correo duplicado rechazado sin crear cuenta», en `tests/e2e/specs/02-registro-login.spec.ts`. Entrada E-27 del documento de ejecución. **Falló**.
- **Historia(s) de usuario correspondiente(s):** `HU-AU-001` · Registro de participante (CA-2: «Hoy falla: D2»).
- **Área:** Registro.
- **Explicación del error:**
  - **Qué ocurre:** no se crea otra cuenta (eso está bien), pero el aviso sale como `"User already exists. Use another email."`, en inglés, y aparece en el paso 5 del asistente, lejos del campo Correo.
  - **Causa raíz confirmada:** `authErrorMessage` en `src/app/actions/auth.ts:66-68` no traduce el código `USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL` de Better Auth 1.7.29, por lo que cae en `default` y muestra el texto en inglés. Además, el correo solo se valida al enviar todo el formulario.
  - **Impacto:** la persona no entiende el aviso o no sabe qué campo corregir. La corrida 2 anota además que deja saber qué correos ya tienen cuenta (por definir si se acepta).
  > **Ejemplo:** una persona completa los 5 pasos del registro y al final ve un mensaje en inglés, sin saber que el problema es el correo del paso 1.
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** preparación común, fase abierta. Debe existir una cuenta registrada (la prueba usa el correo de `libre2`).
  - **Datos de entrada:** correo de una cuenta existente (`libre2`); la prueba usa el nombre «Duplicado QA».
  - **Pasos:**
    1. Abrir `/registro`.
    2. Registrarse con un correo ya usado y completar los 5 pasos.
    3. Observar el texto y la ubicación del aviso.
  - **Resultado esperado:** no se crea la cuenta y aparece «Ya existe una cuenta con ese correo» en español, con voseo, junto al campo de correo (paso 1).
  - **Resultado obtenido actual:** no apareció ese mensaje; el aviso sale en inglés («User already exists. Use another email.») y en el paso 5. **Falló**.

---

### D4 · El campo de código de equipo corta a 8 caracteres y rechaza códigos pegados con espacios

- **ID (identificador):** D4
- **Título:** El campo de código de invitación de equipo corta a 8 caracteres.
- **Estado:** Corregido en el PR #90, pendiente de fusión a `dev`. Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). Estado anterior (25 y 26 dic): Abierto (sigue abierto en #67/#64 y en #65). Afecta a `dev`, #64, #65, #66 y #67.
- **Severidad:** Baja (el código en minúsculas funciona; falla solo si se pega con espacios alrededor).
- **Prioridad:** P3 (media: molestia que impide unirse a quien copia el código con espacios).
- **Ambiente:** Local. Corrida 2: compilación de producción con Postgres local, rama `dev`, commit `92e4e3b`. Reconfirmado el 25 y el 26 dic con `pnpm dev` y PGlite.
- **Fecha de detección:** Martes 8 de diciembre de 2026 (corrida 2, `reporte-corrida-2.md`).
- **Issue en GitHub:** [#72](https://github.com/ZEEKCR/builder-passport/issues/72)
- **Evidencia:** Captura de la corrida 2: `builder-passport/docs/qa/08-reportes-y-evaluaciones/evidencias/CP-EQ-026_fallo_codigo-con-espacios.png`. Capturas del 26 dic: `builder-passport/tests/e2e/resultados/test-results/04-equipos-Equipos-CP-EQ-0-e2373-as-y-con-espacios-alrededor-chromium/test-failed-1.png` (y `test-failed-2.png`, `test-failed-3.png`).
- **Caso(s) de prueba correspondiente(s):** `CP-EQ-026` · «El código vale en minúsculas y con espacios alrededor», en `tests/e2e/specs/04-equipos.spec.ts`. Entrada E-32 del documento de ejecución. **Falló**.
- **Historia(s) de usuario correspondiente(s):** `HU-EQ-002` · Unirse con código o link (CA-4: «Hoy falla: D4»).
- **Área:** Equipos.
- **Explicación del error:**
  - **Qué ocurre:** si la persona pega el código con espacios alrededor, el navegador recorta el texto a 8 caracteres antes de quitar los espacios, el código queda incompleto y no entra al equipo. En minúsculas sí funciona.
  - **Causa raíz confirmada:** `src/components/forms/team-forms.tsx:62` tiene `maxLength={8}`, que se aplica antes de normalizar.
  - **Impacto:** quien copia el código con un espacio no puede unirse y no sabe por qué.
  > **Ejemplo:** se copia `« ABCD2345 »` desde un chat; el campo guarda `« ABCD234»` y al enviar el código no es válido.
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** preparación común, fase abierta. Crear un equipo de 1 persona: registrar al líder, crear el equipo en `/equipo` y copiar el código. Tener participantes nuevos sin equipo.
  - **Datos de entrada:** código válido en minúsculas (`codigo.toLowerCase()`) y el mismo código con espacios alrededor (`  ${codigo} `, dos espacios antes y uno después, como en la prueba).
  - **Pasos:**
    1. Como participante sin equipo, abrir `/equipo`.
    2. Escribir el código en minúsculas y unirse.
    3. Con otro participante sin equipo, abrir `/equipo`, pegar el código con espacios alrededor en «Unite con un código» y presionar «Unirme».
  - **Resultado esperado:** entra al equipo en ambos casos; los espacios se ignoran.
  - **Resultado obtenido actual:** en minúsculas entra; con espacios no entró porque el campo corta a 8 caracteres. **Falló**.

---

### D5 · Rutas protegidas responden HTTP 200 en compilación de producción

- **ID (identificador):** D5
- **Título:** En la compilación de producción, rutas protegidas o inexistentes responden HTTP 200.
- **Estado:** Corregido en el PR #90, pendiente de fusión a `dev`. Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). Estado anterior (25 y 26 dic): Abierto (sigue abierto en #67/#64 y en #65). Afecta a `dev`, #64, #65, #66 y #67. Pendiente de confirmar con Esteban/equipo si se acepta o se fuerza 307/404.
- **Severidad:** Baja (el contenido protegido no se muestra; solo cambia el código HTTP).
- **Prioridad:** P3 (media; depende de la decisión pendiente con Esteban).
- **Ambiente:** Local, compilación de producción (`pnpm build`), corrida 2 con Postgres local, rama `dev`, commit `92e4e3b`. Con `pnpm dev` no se reproduce.
- **Fecha de detección:** Martes 8 de diciembre de 2026 (corrida 2, `reporte-corrida-2.md`).
- **Issue en GitHub:** [#74](https://github.com/ZEEKCR/builder-passport/issues/74)
- **Evidencia:** Capturas de la corrida 2 en `builder-passport/docs/qa/08-reportes-y-evaluaciones/evidencias/`: `CP-AU-015_fallo_admin-http-200.png`, `CP-AU-016_fallo_jueces-http-200.png`, `CP-PF-017_fallo_usuario-inexistente-http-200.png`, `CP-EQ-021_fallo_buscar-equipo-juez-http-200.png` y `CP-AU-007_fallo_rol-extra-http-200.png`.
- **Caso(s) de prueba correspondiente(s):** `CP-AU-015`, `CP-AU-016` y `CP-AU-018` (`tests/e2e/specs/01-permisos.spec.ts`), `CP-PF-017` (`01-permisos.spec.ts`), `CP-EQ-021` (`tests/e2e/specs/04-equipos.spec.ts`) y `CP-AU-007` (`tests/e2e/specs/08-seguridad.spec.ts`). En la corrida 2 (compilación de producción) fallaron solo por el código HTTP. El 25 y el 26 dic, con `pnpm dev`, `01-permisos.spec.ts` pasó 16/16 porque en ese modo responde 307/404.
- **Historia(s) de usuario correspondiente(s):** `HU-AU-005` · Permisos por rol (CA-1 menciona D5); `HU-PE-002` · Perfil público sin correo (CA-3: «D5 afecta el código HTTP en producción»); `HU-EQ-007` · Buscar equipo (CA-3: «D5 en producción»).
- **Área:** Permisos y rutas.
- **Explicación del error:**
  - **Qué ocurre:** con `pnpm build`, rutas como `/admin`, `/jueces`, `/buscar-equipo` para juez y `/u/inexistente` responden HTTP 200 con la pantalla 404 o con la redirección hecha en el navegador. El contenido protegido no se muestra.
  - **Causa:** renderizado por partes (streaming) de Next.js: la respuesta empieza con 200 antes de decidir el 404 o la redirección. El reporte de la carpeta de pruebas indica que esta causa dejó de ser «supuesto» porque aparece con `pnpm build`.
  - **Impacto:** bajo para las personas, porque el contenido sigue protegido; afecta a quienes revisan códigos HTTP (monitoreo, buscadores o pruebas automáticas).
  > **Ejemplo:** un participante abre `/admin` en producción, ve «No encontramos esa página», pero la respuesta del servidor dice 200 (éxito) en vez de 404.
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** compilación de producción (`pnpm build`), no `pnpm dev`. Con `pnpm dev` el bug no se ve.
  - **Datos de entrada:** sesión de participante para `/admin` y `/jueces`; sesión de juez para `/buscar-equipo`; un `username` inexistente para `/u/<inexistente>`; sin sesión para una ruta protegida.
  - **Pasos:**
    1. Con la compilación de producción, abrir `/admin` o `/jueces` como participante, `/buscar-equipo` como juez, `/u/<inexistente>`, o una ruta protegida sin sesión.
    2. Revisar el código HTTP de la respuesta en las herramientas del navegador (pestaña de red).
  - **Resultado esperado:** 404 (o 307 hacia `/login`).
  - **Resultado obtenido actual:** HTTP 200 con la pantalla 404 o con la redirección hecha en el navegador. El contenido protegido no se muestra.

---

### D6 · El error de bio de más de 280 caracteres aparece arriba del formulario y no junto al campo Bio

- **ID (identificador):** D6
- **Título:** El error de bio de más de 280 caracteres sale arriba del formulario.
- **Estado:** Corregido en el PR #90, pendiente de fusión a `dev`. Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). Estado anterior (25 y 26 dic): Abierto (sigue abierto en #67/#64 y en #65; el #65 no lo corrige). Afecta a `dev`, #64, #65 y #67.
- **Severidad:** Baja (la bio sí se rechaza; solo cambia dónde aparece el mensaje).
- **Prioridad:** P4 (baja: detalle de usabilidad).
- **Ambiente:** Local. La corrida 2 lo registra con captura de la corrida 1 (`pnpm dev` y PGlite). Revisado por código el 25 dic sobre #67/#64.
- **Fecha de detección:** Martes 8 de diciembre de 2026 (la corrida 1 y la corrida 2 están fechadas ese día).
- **Issue en GitHub:** [#76](https://github.com/ZEEKCR/builder-passport/issues/76)
- **Evidencia:** Pendiente de adjuntar. La corrida 2 dice «Captura de la corrida 1 (no incluida aquí)» y no hay un archivo de captura de D6 en `docs/qa/08-reportes-y-evaluaciones/evidencias/`.
- **Caso(s) de prueba correspondiente(s):** `CP-PF-003` · «Bio de 281 caracteres rechazada (pantalla y servidor)», en `tests/e2e/specs/03-perfil.spec.ts`, asociado a D6 en la corrida 2. El caso automatizado comprueba que la bio se rechaza, pero no dónde aparece el mensaje; por eso `03-perfil.spec.ts` pasó 11/11 el 25 dic aunque D6 sigue abierto. No hay caso E2E automatizado que revise la ubicación del mensaje.
- **Historia(s) de usuario correspondiente(s):** `HU-PE-001` · Ver y editar mi perfil (CA-2 menciona D6).
- **Área:** Perfil.
- **Explicación del error:**
  - **Qué ocurre:** con una bio de 281 caracteres, la bio sí se rechaza, pero el error se muestra arriba del formulario (`#perfil-error`) y no junto al campo Bio (`#p-bio-error`).
  - **Causa raíz confirmada:** en `src/app/perfil/actions.ts:25-54`, `profileSchema.safeParse` falla con `optionalText(280)` antes de armar `fieldErrors`.
  - **Impacto:** de usabilidad: cuesta saber qué campo tiene el error.
  > **Ejemplo:** la persona guarda una bio muy larga y ve un aviso general arriba, sin que el campo Bio quede marcado.
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** preparación común, fase abierta. Participante con sesión, en «Mi perfil» (`/perfil`).
  - **Datos de entrada:** bio de 281 caracteres. La prueba `CP-PF-003` usa `"c".repeat(281)` (la letra «c» repetida 281 veces). Nota: en la pantalla el campo tiene `maxlength` 280, así que la prueba desactiva la validación del navegador (`sinValidacionNavegador()`) antes de escribir los 281 caracteres.
  - **Pasos:**
    1. En «Mi perfil», escribir una bio de 281 caracteres (sin la validación del navegador).
    2. Guardar.
    3. Observar dónde aparece el mensaje de error.
  - **Resultado esperado:** el error aparece junto al campo Bio (`#p-bio-error`).
  - **Resultado obtenido actual:** el error sale arriba del formulario (`#perfil-error`); la bio sí se rechaza.

---

### D7 · Bio larga sin espacios desborda la tarjeta del pasaporte

- **ID (identificador):** D7
- **Título:** Una bio larga sin espacios se sale de la tarjeta del pasaporte.
- **Estado:** Corregido en parte en el PR #90 (`/perfil`); el perfil público se separó como N4. Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). Estado anterior (25 y 26 dic): Abierto (sigue abierto en #67/#64 y en #65; el #65 no lo corrige). Afecta a `dev`, #64, #65 y #67.
- **Severidad:** Baja (defecto visual: el texto se sale de la tarjeta).
- **Prioridad:** P4 (baja: detalle visual).
- **Ambiente:** Local. Confirmado en la corrida 1 (`pnpm dev` y PGlite) y por código el 25 dic.
- **Fecha de detección:** Martes 8 de diciembre de 2026 (confirmado en la corrida 1, fechada ese día).
- **Issue en GitHub:** [#77](https://github.com/ZEEKCR/builder-passport/issues/77)
- **Evidencia:** Pendiente de adjuntar. La corrida 2 dice «Captura de la corrida 1 (no incluida aquí)» y no hay un archivo de captura de D7 en `docs/qa/08-reportes-y-evaluaciones/evidencias/`.
- **Caso(s) de prueba correspondiente(s):** `CP-PF-003`, asociado a D7 en la corrida 2. No hay caso E2E automatizado propio que revise el desborde; la valoración del 26 dic indica que falta verificar el desborde de D7.
- **Historia(s) de usuario correspondiente(s):** `HU-AC-002` · Accesibilidad y uso en celular (CA-4: «Hoy falla: D7»); `HU-PE-001` · Ver y editar mi perfil (su trazabilidad indica que falta verificar el desborde de D7).
- **Área:** Perfil / accesibilidad y diseño.
- **Explicación del error:**
  - **Qué ocurre:** una bio larga escrita sin espacios no se parte en varias líneas y se sale de la tarjeta del pasaporte.
  - **Causa raíz confirmada:** en `src/app/globals.css:1890-1894`, `.passport-bio` no tiene `overflow-wrap: anywhere` ni `word-break: break-word`.
  - **Impacto:** visual: la tarjeta se ve rota y el texto puede salirse de la pantalla.
  > **Ejemplo:** alguien pone como bio un link muy largo sin espacios y el texto cruza el borde de la tarjeta.
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** preparación común, fase abierta. Participante con sesión.
  - **Datos de entrada:** una bio larga sin espacios. Los documentos no registran el texto exacto usado.
  - **Pasos:**
    1. Guardar una bio larga sin espacios.
    2. Ver la tarjeta del pasaporte (perfil público).
  - **Resultado esperado:** el texto se corta en varias líneas y no desborda la tarjeta.
  - **Resultado obtenido actual:** la bio desborda la tarjeta. Confirmado en la corrida 1 con captura, y por código el 25 dic.
- **Actualización del 30 de diciembre de 2026:** en la confirmación sobre el PR (pull request, solicitud de cambio) #90 (commit `80b4a1c`, compilación de producción local con Postgres 17), la tarjeta del pasaporte de `/perfil` ya parte la bio sin espacios en varias líneas: `.passport-bio` tiene `overflow-wrap: anywhere` (`src/app/globals.css:1918`, cambio que llegó a `dev` en el commit `d9935b0` del PR #64). Esa parte de D7 quedó corregida. El perfil público `/u/[username]` muestra la bio con otra clase y todavía desborda; esa parte se separó como bug nuevo [N4](#n4--bio-larga-sin-espacios-desborda-el-perfil-público-uusername). Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md).

---

### D8 · El perfil público sin bio ni links muestra textos de ejemplo (descripción del perfil)

- **ID (identificador):** D8
- **Título:** El perfil público sin bio ni links muestra textos de plantilla.
- **Estado:** Corregido en el PR #90, pendiente de fusión a `dev`. Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). Estado anterior (25 y 26 dic): Abierto (sigue abierto en #67/#64 y en #65; el #65 no lo corrige). Afecta a `dev`, #64, #65 y #67.
- **Severidad:** Baja (muestra textos de plantilla; no rompe el flujo).
- **Prioridad:** P3 (media: el perfil público muestra información de prototipo a otras personas).
- **Ambiente:** Local, corrida 2 (compilación de producción con Postgres local, rama `dev`, commit `92e4e3b`). Confirmado leyendo el código.
- **Fecha de detección:** Martes 8 de diciembre de 2026 (corrida 2, `reporte-corrida-2.md`).
- **Issue en GitHub:** [#71](https://github.com/ZEEKCR/builder-passport/issues/71)
- **Evidencia:** Pendiente de adjuntar captura del perfil vacío. La corrida 2 indica que se confirmó leyendo el código y remite a `CP-PF-022_paso_codigo-en-bio-como-texto.png`, que es una prueba que pasó y no muestra D8.
- **Caso(s) de prueba correspondiente(s):** sin caso con ID. La corrida 2 lo marca como «Exploratorio» y lo confirmó leyendo el código. La valoración del 26 dic indica que falta un caso que revise el perfil público vacío (D8) desde la pantalla. No tiene caso E2E automatizado todavía.
- **Historia(s) de usuario correspondiente(s):** `HU-PE-002` · Perfil público sin correo (CA-5: «Hoy falla: D8»).
- **Área:** Perfil público `/u/[username]`.
- **Explicación del error:**
  - **Qué ocurre:** cuando un participante no tiene bio ni links configurados, su perfil público muestra el texto de plantilla `"La bio del participante aparece aquí (máximo 280 caracteres)."` y las etiquetas de ejemplo `GitHub · LinkedIn · Portafolio` en gris.
  - **Causa raíz confirmada:** `src/app/u/[username]/page.tsx:71-74` y `85-95` siguen mostrando esos textos cuando los datos están vacíos.
  - **Impacto:** el perfil público muestra información falsa o de prototipo a otras personas.
  > **Ejemplo:** otra persona abre el perfil de un participante nuevo y ve «GitHub · LinkedIn · Portafolio», aunque esa persona no cargó ningún link.
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** preparación común, fase abierta.
  - **Datos de entrada:** una cuenta nueva sin bio ni links.
  - **Pasos:**
    1. Crear una cuenta sin bio ni links.
    2. Con sesión iniciada, abrir su perfil público `/u/[username]`.
    3. Revisar la zona de la bio y la de los links.
  - **Resultado esperado:** ocultar la sección o mostrar un estado limpio sin textos de plantilla de prototipo.
  - **Resultado obtenido actual:** aparecen los textos de ejemplo `"La bio del participante aparece aquí (máximo 280 caracteres)."` y `GitHub · LinkedIn · Portafolio` en gris.

---

### D10 · El link de invitación `/equipo/unirse/[codigo]` no avisa que el evento cerró

- **ID (identificador):** D10
- **Título:** Con el evento cerrado, el link de invitación a un equipo no avisa que las entregas cerraron.
- **Estado:** Corregido en el PR #90, pendiente de fusión a `dev`. Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). Estado anterior (25 y 26 dic): Abierto (sigue abierto en #67/#64 y en #65). Afecta a `dev`, #64, #65, #66 y #67.
- **Severidad:** Baja (el servidor rechaza unirse después del cierre; falta el aviso previo).
- **Prioridad:** P3 (media: la persona intenta unirse sin saber que ya cerró).
- **Ambiente:** Local, fase de cierre. Corrida 2 en compilación de producción con Postgres local; reconfirmado el 25 dic.
- **Fecha de detección:** Martes 8 de diciembre de 2026 (corrida 2, `reporte-corrida-2.md`).
- **Issue en GitHub:** [#73](https://github.com/ZEEKCR/builder-passport/issues/73)
- **Evidencia:** Captura de la corrida 2: `builder-passport/docs/qa/08-reportes-y-evaluaciones/evidencias/CP-CI-019_fallo_link-invitacion-sin-aviso.png`. También `/workspace/Pruebas para el Builder Passport/qa-reportes/evidencias/test-results-cierre/07-cierre-Después-del-cier-f6e84-abrir-un-link-de-invitación-chromium/test-failed-1.png`.
- **Caso(s) de prueba correspondiente(s):** `CP-CI-019 (2)` · «El aviso de cierre también se entiende al abrir un link de invitación», en `tests/e2e/specs/07-cierre.spec.ts`. Entrada E-33 del documento de ejecución. **Falló** (25 dic).
- **Historia(s) de usuario correspondiente(s):** `HU-EQ-002` · Unirse con código o link (CA-6: «Hoy falla: D10»); `HU-EQ-008` · Ver mi equipo y cuántos faltan (CA-3: con el evento cerrado, `/equipo` muestra «Las entregas ya cerraron.»; la entrada E-33 la relaciona con este caso).
- **Área:** Cierre / equipos.
- **Explicación del error:**
  - **Qué ocurre:** con el evento cerrado, `/equipo/unirse/[codigo]` dice «Si el equipo tiene cupo y las entregas siguen abiertas, podés unirte» y deja pulsar el botón; recién al enviar rechaza. La pantalla `/equipo` sí avisa bien.
  - **Causa raíz confirmada:** `src/app/equipo/unirse/[codigo]/page.tsx:31-35` no verifica el estado de cierre antes de mostrar el botón.
  - **Impacto:** la persona intenta unirse sin saber que ya no se puede y recibe el rechazo tarde.
  > **Ejemplo:** alguien recibe el link del equipo después del cierre, lo abre, ve que «podés unirte», pulsa el botón y recién ahí se entera de que cerró.
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** preparación común y **fase de cierre**: con el servidor apagado, `pnpm event:close-date 2026-12-01` y volver a levantar. Tener el código de un equipo con cupo.
  - **Datos de entrada:** evento cerrado; código de un equipo (la prueba entra como `libre3` y abre `/equipo/unirse/${equipos[1].inviteCode}`).
  - **Pasos:**
    1. Preparar la fase de cierre.
    2. Iniciar sesión como participante sin equipo.
    3. Abrir `/equipo/unirse/<código>` de un equipo con cupo.
    4. Comparar con la pantalla `/equipo`.
  - **Resultado esperado:** se muestra el aviso «Las entregas ya cerraron.» y se deshabilita u oculta la acción de unirse, igual que en `/equipo`.
  - **Resultado obtenido actual:** el link no muestra el aviso; dice «si el equipo tiene cupo y las entregas siguen abiertas, podés unirte» y deja presionar el botón. **Falló**.

---

### D11 · Salir o sacar integrante tras el cierre por solicitud directa responde HTTP 500

- **ID (identificador):** D11
- **Título:** Después del cierre, salir del equipo o sacar a un integrante por solicitud directa responde HTTP 500 sin mensaje.
- **Estado:** Corregido en el PR #90, pendiente de fusión a `dev`. Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). Estado anterior (25 y 26 dic): Abierto (sigue abierto en #67/#64 y en #65). Afecta a `dev`, #64, #65, #66 y #67.
- **Severidad:** Baja (la operación se bloquea y nada cambia; la respuesta es HTTP 500 sin mensaje).
- **Prioridad:** P4 (baja: solo ocurre por solicitud directa).
- **Ambiente:** Local, fase de cierre, corrida 2 (compilación de producción con Postgres local, rama `dev`, commit `92e4e3b`).
- **Fecha de detección:** Martes 8 de diciembre de 2026 (corrida 2, `reporte-corrida-2.md`).
- **Issue en GitHub:** [#78](https://github.com/ZEEKCR/builder-passport/issues/78)
- **Evidencia:** Resultados en `builder-passport/docs/qa/08-reportes-y-evaluaciones/matriz-resultados.csv` (así lo indica la corrida 2). No hay captura de fallo de D11: la prueba quedó [PASO] parcial. Captura pendiente de adjuntar.
- **Caso(s) de prueba correspondiente(s):** `CP-CI-010 / CP-CI-011 (servidor)` · «Salir, sacar, regenerar y unirse por solicitud directa se rechazan», en `tests/e2e/specs/07-cierre.spec.ts`. En la corrida 2 quedó [PASO] (parcial): las acciones no cambian nada, pero salir y sacar responden HTTP 500. La prueba comprueba que el equipo no cambió y anota los códigos HTTP como observación.
- **Historia(s) de usuario correspondiente(s):** `HU-EQ-003` · Salir del equipo (CA-4: «D11: por solicitud directa responde HTTP 500 sin mensaje»); `HU-EQ-006` · Sacar a un miembro (CA-3: «D11: HTTP 500 por solicitud directa»).
- **Área:** Cierre / equipos.
- **Explicación del error:**
  - **Qué ocurre:** con el evento cerrado, si se repite por solicitud directa al servidor la acción «salir del equipo» o «sacar del equipo», la respuesta es HTTP 500 sin mensaje. La operación sí se bloquea y nada cambia. «Regenerar código» muestra el mensaje correcto.
  - **Causa raíz confirmada:** en `src/app/equipo/actions.ts:70-84`, `leaveTeamAction` y `removeMemberAction` no capturan `TeamError`, por lo que el error no se convierte en mensaje para la persona.
  - **Impacto:** bajo, porque el cambio no ocurre; pero un error 500 indica una falla del servidor y no explica el motivo.
  > **Ejemplo:** alguien reenvía desde las herramientas del navegador la acción de salir después del cierre y recibe «500 Internal Server Error» en vez de «Las entregas ya cerraron».
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** preparación común. Primero, en fase abierta, capturar las acciones del servidor de «salir» y «sacar» (la prueba las lee de las acciones capturadas y exige haber corrido antes la fase abierta). Luego preparar la **fase de cierre**. La prueba usa el equipo «Equipo Lleno QA» con `lleno1` (líder) y `lleno2` (miembro).
  - **Datos de entrada:** evento cerrado; acciones capturadas «dejar» (salir) y «sacar» (con `targetUserId` del miembro).
  - **Pasos:**
    1. Con el evento cerrado, repetir por solicitud directa al servidor la acción «salir del equipo» con la sesión de un miembro.
    2. Repetir por solicitud directa la acción «sacar del equipo» con la sesión del líder.
    3. Revisar el código HTTP y el mensaje de cada respuesta.
    4. Comprobar que el equipo no cambió.
  - **Resultado esperado:** rechazo con el mensaje «Las entregas ya cerraron».
  - **Resultado obtenido actual:** HTTP 500 sin mensaje; el servidor sí rechaza y no cambia nada. «Regenerar código» muestra el mensaje correcto.

---

### N2 · Falta `await connection()` en `/invitacion/[token]/page.tsx`

- **ID (identificador):** N2
- **Título:** La página de invitación no llama a `await connection()` antes de consultar la invitación.
- **Estado:** Corregido en el PR #90, pendiente de fusión a `dev`. Ver el [registro de confirmación y regresión del 30 dic](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). Estado anterior (25 y 26 dic): Abierto. Pendiente conocido en PR #64 / #67, dejado explícitamente fuera del PR #67 por su autor.
- **Severidad:** Baja (riesgo de error de `Date.now()`; no se registró una falla visible en pantalla).
- **Prioridad:** P3 (media: pendiente conocido que conviene corregir, sin bloqueo observado).
- **Ambiente:** Revisión de código en la copia local de la rama `qa/local-e2e-update-2026-12-25`, commit `d8b840d`.
- **Fecha de detección:** Viernes 25 de diciembre de 2026 (`REPORTE-QA-LOCAL-2026-12-25.md`). La revisión del código se repitió el 26 de diciembre de 2026.
- **Issue en GitHub:** [#75](https://github.com/ZEEKCR/builder-passport/issues/75)
- **Evidencia:** Pendiente de adjuntar. No hay captura ni traza: el hallazgo es de revisión de código (`src/app/invitacion/[token]/page.tsx`).
- **Caso(s) de prueba correspondiente(s):** sin caso E2E automatizado. Los flujos de invitación del spec 11 (`tests/e2e/specs/11-invitaciones-jueces-admin.spec.ts`) pasaron; ninguno revisa este punto.
- **Historia(s) de usuario correspondiente(s):** `HU-IN-002` · Aceptar invitación (la más directa: abrir `/invitacion/[token]` y crear la contraseña). No hay una historia que mencione N2 de forma explícita.
- **Área:** Invitaciones de jueces y admins.
- **Explicación del error:**
  - **Qué ocurre:** `src/app/invitacion/[token]/page.tsx` lee la invitación y valida el vencimiento sin llamar a `await connection()`.
  - **Causa:** falta esa llamada al inicio de `InvitationPage`. El autor de #67 lo dejó anotado como pendiente por un error de `Date.now()` en desarrollo.
  - **Impacto:** riesgo de error de `Date.now()` en desarrollo o en el prerenderizado dinámico. No se registró una falla visible en pantalla en las corridas del 25 y 26 dic.
  > **Ejemplo:** al abrir un link de invitación en desarrollo, la validación de vencimiento podría usar una hora calculada antes de la solicitud y mostrar un error.
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** copia local de la rama `qa/local-e2e-update-2026-12-25` (commit `d8b840d`).
  - **Datos de entrada:** archivo `src/app/invitacion/[token]/page.tsx`.
  - **Pasos:**
    1. Abrir `src/app/invitacion/[token]/page.tsx`.
    2. Revisar el inicio de `InvitationPage`: lee `params` y llama a `getInvitation(token)`.
    3. Buscar `await connection()` en el archivo.
    4. Comparar con `src/app/u/[username]/page.tsx`, que sí llama a `await connection()` (línea 22).
  - **Resultado esperado:** agregar `await connection();` al inicio de `InvitationPage`, igual que en `/u/[username]/page.tsx`.
  - **Resultado obtenido actual:** el archivo no contiene `await connection()`. Revisión hecha sobre el código el 26 dic; los documentos no registran pasos de reproducción desde la pantalla.

---


---

### N4 · Bio larga sin espacios desborda el perfil público `/u/[username]`

- **ID (identificador):** N4
- **Título:** Una bio larga sin espacios se sale del perfil público `/u/[username]` y genera desplazamiento horizontal.
- **Estado:** Abierto. Separado de D7 el 30 de diciembre de 2026: D7 quedó corregido en la tarjeta del pasaporte de `/perfil`, pero el perfil público sigue desbordando.
- **Severidad:** Baja (defecto visual: el texto se sale del área del perfil y ensancha la página).
- **Prioridad:** P4 (baja: detalle visual, igual que D7).
- **Ambiente:** Local, `http://localhost:3000`, compilación de producción (`pnpm build` + `pnpm start`) con Postgres 17 local, Chromium de Playwright. PR (pull request, solicitud de cambio) #90, commit `80b4a1c`.
- **Fecha de detección:** Miércoles 30 de diciembre de 2026, en las pruebas de confirmación y regresión del PR #90.
- **Issue en GitHub:** Pendiente (no creado).
- **Evidencia:** [`evidencias/N4_fallo_bio-sin-espacios-perfil-publico.png`](evidencias/N4_fallo_bio-sin-espacios-perfil-publico.png) (ancho de escritorio, 1280 px) y [`evidencias/N4_fallo_bio-sin-espacios-perfil-publico-360.png`](evidencias/N4_fallo_bio-sin-espacios-perfil-publico-360.png) (celular, 360 px). Medidas: la bio ocupa 1975 px de ancho de contenido contra 640 px visibles; la página completa mide 2087 px contra 1280 px, y 1991 px contra 360 px en celular.
- **Caso(s) de prueba correspondiente(s):** `CP-PF-003`, asociado igual que en D7. No hay caso E2E (End to End, de punta a punta) automatizado propio que revise el desborde del perfil público.
- **Historia(s) de usuario correspondiente(s):** `HU-AC-002` · Accesibilidad y uso en celular; `HU-PE-001` · Ver y editar mi perfil.
- **Área:** Perfil público / accesibilidad y diseño.
- **Explicación del error:**
  - **Qué ocurre:** en el perfil público `/u/[username]`, una bio larga escrita sin espacios no se parte en varias líneas: sale del área del perfil, cruza la página y aparece desplazamiento horizontal.
  - **Causa raíz confirmada:** en `src/app/u/[username]/page.tsx:75`, la bio se muestra con `<p className="lead">{profile.bio}</p>`. La clase `.lead` (`src/app/globals.css:548-552`) no tiene `overflow-wrap: anywhere` ni `word-break`. La corrección de D7 solo agregó `overflow-wrap: anywhere` a `.passport-bio` (`src/app/globals.css:1914-1918`), que se usa en la tarjeta del pasaporte de `/perfil`, no en el perfil público.
  - **Impacto:** visual y de accesibilidad: en celular la página se ensancha y hay que desplazarse de lado para leer.
  > **Ejemplo:** alguien pone como bio un link muy largo sin espacios; en `/perfil` la tarjeta lo parte en varias líneas, pero en `/u/[username]` el texto sigue en una sola línea y se sale de la pantalla.
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** app local en compilación de producción con la base local. Participante con sesión y una bio guardada.
  - **Datos de entrada:** bio de 250 caracteres sin espacios: `abcdefghij` repetido 25 veces.
  - **Pasos:**
    1. En «Mi perfil», guardar la bio sin espacios.
    2. Abrir el perfil público `/u/[username]` de esa persona.
    3. Revisar la bio y si la página tiene desplazamiento horizontal, a 1280 px y a 360 px de ancho.
    4. Comparar con la tarjeta del pasaporte de `/perfil`.
  - **Resultado esperado:** la bio se parte en varias líneas dentro del perfil público y la página no tiene desplazamiento horizontal, igual que la tarjeta del pasaporte.
  - **Resultado obtenido actual:** la bio sigue en una sola línea y se sale del perfil; la página mide 2087 px de ancho contra 1280 px visibles, y 1991 px contra 360 px en celular. En `/perfil`, la tarjeta del pasaporte sí parte el texto. **Falló** en el perfil público.

## 4. Historial de bugs resueltos

| ID | Título | Por qué se considera resuelto | Verificación | Casos relacionados | Historia de usuario |
| --- | --- | --- | --- | --- | --- |
| **D3** | Fallo de PGlite con doble instancia en la exportación CSV local (issue #57) | Resuelto en #64 / #67, que absorbió el #61 (corrige `src/lib/db/index.ts`). En la corrida 2 ya pasaba con Postgres real. | `05-admin.spec.ts` pasó 13/13, incluidos los 6 CSV, sobre PGlite local (25 dic). El 26 dic, E-34 a E-38 pasaron: se descargó `participantes-2026-12-26.csv`, columnas correctas, filtro de consentimiento correcto, `'=1+1` como texto y HTTP 404 para quien no es admin. | `CP-AD-011 / CP-AD-012`, `CP-AD-013`, `CP-AD-014`, `CP-AD-015`, `CP-AD-016` | `HU-AD-004` · Exportar participantes y equipos; `HU-AD-005` · Exportar proyectos y notas de jueces |
| **D9** | `pnpm event:close-date` sobre PGlite mientras corre el servidor | No es defecto del producto: es una limitación del entorno local PGlite cuando el servidor mantiene el bloqueo de la base (relacionado con el issue #57). | Con el servidor apagado funciona correctamente (verificado en la fase 2 del 25 dic). | Preparación de la fase de cierre | Sin historia de usuario (entorno local) |

> **Ejemplo:** si una exportación CSV vuelve a fallar en PGlite, se revisa primero D3 en esta tabla y se corre `05-admin.spec.ts` para confirmar si reapareció.

---

## 5. Plantilla para registrar nuevos bugs

Copiar este bloque por cada bug nuevo y completar solo con datos observados.

```markdown
### <ID> · <Título corto del bug>

- **ID (identificador):** <N4, N5... o el ID que corresponda>
- **Título:** <qué falla, en una línea>
- **Estado:** <Abierto / Reabierto / Resuelto>
- **Severidad:** <Alta / Media / Baja> (<impacto técnico observado>)
- **Prioridad:** <P1 / P2 / P3 / P4> (<urgencia de negocio>)
- **Ambiente:** <local PGlite / compilación de producción / preview> · <modo> · <navegador> · <rama> · <commit>
- **Fecha de detección:** <AAAA-MM-DD> (o «Sin dato registrado»)
- **Issue en GitHub:** <#número y enlace, o «Todavía no creado»>
- **Caso(s) de prueba correspondiente(s):** <CP-...> · archivo <tests/e2e/specs/...spec.ts> (o «Sin caso E2E automatizado todavía»)
- **Historia(s) de usuario correspondiente(s):** <HU-...> · <nombre> (o «Sin historia de usuario documentada»)
- **Área:** <registro, perfil, equipos, proyectos, galería, invitaciones, jueces, admin, cierre...>
- **Fecha y rama / PR donde se encontró:** <AAAA-MM-DD> · <rama> · <commit> · <PR>
- **Explicación del error:**
  - **Qué ocurre:** <descripción>
  - **Causa raíz confirmada:** <archivo:líneas y motivo, o «Sin confirmar»>
  - **Impacto:** <a quién afecta y cómo>
  > **Ejemplo:** <situación concreta de una persona usando la app>
- **Pasos para ejecutar el error y comprobar que sí existe:**
  - **Precondiciones:** <fase abierta o de cierre, cuentas, datos preparados>
  - **Datos de entrada:** <datos exactos>
  - **Pasos:**
    1. <paso>
    2. <paso>
    3. <paso>
  - **Resultado esperado:** <lo que debería pasar>
  - **Resultado obtenido actual:** <lo que pasó> · <Pasó / Falló>
- **Evidencia:** <captura, log o archivo de resultados, o «Pendiente de adjuntar»>
```
