# Casos de prueba · CI · Cierre de envíos

[Volver al índice de casos de prueba](README.md)

Cada caso describe lo que **se espera**: precondiciones, datos, pasos y resultado esperado. Lo que realmente se ejecutó está en [`tests/e2e/`](../../../tests/e2e/README.md) y sus resultados en [08 · Reportes y evaluaciones](../08-reportes-y-evaluaciones/README.md).

## Resumen

| ID                      | Caso                                                                   | Tipo                | Prioridad |
| ----------------------- | ---------------------------------------------------------------------- | ------------------- | --------- |
| [CP-CI-001](#cp-ci-001) | Antes del cierre todo se puede editar                                  | Funcional           | [ALTA]    |
| [CP-CI-002](#cp-ci-002) | Después del cierre el proyecto no se puede editar ni enviar (pantalla) | Funcional           | [ALTA]    |
| [CP-CI-003](#cp-ci-003) | Un minuto antes del cierre todavía se puede                            | Funcional           | [ALTA]    |
| [CP-CI-004](#cp-ci-004) | Un minuto después del cierre ya no                                     | Funcional           | [ALTA]    |
| [CP-CI-005](#cp-ci-005) | En el instante exacto del cierre                                       | Funcional           | [MEDIA]   |
| [CP-CI-006](#cp-ci-006) | Crear un proyecto nuevo después del cierre                             | Negativo            | [ALTA]    |
| [CP-CI-007](#cp-ci-007) | Enviar y reenviar después del cierre (solicitud directa)               | Seguridad           | [ALTA]    |
| [CP-CI-008](#cp-ci-008) | Reloj del navegador atrasado                                           | Seguridad           | [ALTA]    |
| [CP-CI-009](#cp-ci-009) | Entrar a un equipo después del cierre                                  | Negativo            | [ALTA]    |
| [CP-CI-010](#cp-ci-010) | Salir de un equipo o sacar a un miembro después del cierre             | Negativo            | [ALTA]    |
| [CP-CI-011](#cp-ci-011) | Equipos en solo lectura después del cierre                             | Funcional           | [ALTA]    |
| [CP-CI-012](#cp-ci-012) | Admin después del cierre                                               | Funcional           | [MEDIA]   |
| [CP-CI-013](#cp-ci-013) | Un borrador al cierre no llega a los jueces                            | Funcional           | [ALTA]    |
| [CP-CI-014](#cp-ci-014) | Hora de cierre: 23:59 de Costa Rica guardado en UTC                    | Funcional           | [ALTA]    |
| [CP-CI-015](#cp-ci-015) | La fecha de cierre no está fija en el código                           | Funcional           | [ALTA]    |
| [CP-CI-016](#cp-ci-016) | Cuenta regresiva o fecha del cierre visible                            | Funcional           | [BAJA]    |
| [CP-CI-017](#cp-ci-017) | `events.status` y el cierre                                            | Funcional           | [MEDIA]   |
| [CP-CI-019](#cp-ci-019) | Después del cierre se entiende por qué ya no se puede editar           | Usabilidad (textos) | [BAJA]    |
| [CP-CI-020](#cp-ci-020) | Evento sin fecha de cierre cargada                                     | Funcional           | [MEDIA]   |

## Casos

### CP-CI-001

**Antes del cierre todo se puede editar**

> Comprobar la situación de control: abierto = permitido

- **Verifica:** [HU-CI-03](../03-historias-de-usuario/CI.md#hu-ci-03) CA-4 (camino feliz: antes del cierre sí).
- **Requisitos:** [RF-CI-04](../02-requisitos/CI.md#rf-ci-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Cierre dentro de 7 días. Team Alfa con 3 integrantes.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir que el cierre quede dentro de 7 días con `pnpm event:close-date`.
  2. Iniciar sesión en `/login` como Ana: crear, editar y enviar el proyecto de Team Alfa.
  3. Iniciar sesión como Carla: unirse a Team Alfa con el código y después presionar «Salí del equipo».
- **Resultado esperado:** Todo se acepta: crear, editar y enviar el proyecto, unirse y salir del equipo. En el código, Equipos usa `eventIsOpen` de `src/lib/events/service.ts` (el issue #25 la llamaba `isEventClosed`, ver RF-CI-09); Proyectos todavía no existe y tiene que usar la misma función.
- **Automatizable con Playwright:** Sí

### CP-CI-002

**Después del cierre el proyecto no se puede editar ni enviar (pantalla)**

> Comprobar la regla principal desde la UI

- **Verifica:** [HU-CI-01](../03-historias-de-usuario/CI.md#hu-ci-01) CA-1 (error: después del cierre se rechaza).
- **Requisitos:** [RF-CI-01](../02-requisitos/CI.md#rf-ci-01)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con proyecto en `draft`. Cierre de ayer.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir que el cierre quede en la fecha de ayer con `pnpm event:close-date`.
  2. Iniciar sesión en `/login` como Ana y abrir `/proyecto`.
  3. Intentar cambiar el nombre y presionar «Enviar».
- **Resultado esperado:** Campos en solo lectura o error claro; sin cambios.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-CI-003

**Un minuto antes del cierre todavía se puede**

> Comprobar el valor límite inferior

- **Verifica:** [HU-CI-01](../03-historias-de-usuario/CI.md#hu-ci-01) CA-3 (límite: un minuto antes se acepta); [HU-PR-03](../03-historias-de-usuario/PR.md#hu-pr-03) CA-2 (límite: un minuto antes del cierre).
- **Requisitos:** [RF-CI-01](../02-requisitos/CI.md#rf-ci-01), [RF-PR-05a](../02-requisitos/PR.md#rf-pr-05a)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 3 integrantes (Ana, Beto y Eli) y un proyecto en `draft` con los datos completos.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir a quien administra el preview que mueva la fecha de cierre con `pnpm event:close-date` a dentro de 2 minutos, y anotar la hora del servidor.
  2. Iniciar sesión en `/login` como Ana.
  3. Abrir el proyecto de Team Alfa, cambiar el nombre a «Proyecto Alfa v2» y guardar.
  4. Presionar «Enviar» antes de que se cumplan los 2 minutos.
- **Resultado esperado:** Las dos acciones se aceptan: el nombre queda cambiado y el proyecto queda `submitted`. Si la hora exacta del límite (23:59 o 23:59:59) importa, está por definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-CI-004

**Un minuto después del cierre ya no**

> Comprobar el valor límite superior

- **Verifica:** [HU-CI-01](../03-historias-de-usuario/CI.md#hu-ci-01) CA-1 (error: después del cierre se rechaza).
- **Requisitos:** [RF-CI-01](../02-requisitos/CI.md#rf-ci-01)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 3 integrantes y un proyecto en `draft`.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir a quien administra el preview que mueva la fecha de cierre con `pnpm event:close-date` a hace 1 minuto, y anotar la hora del servidor.
  2. Iniciar sesión en `/login` como Ana.
  3. Abrir el proyecto de Team Alfa, cambiar el nombre y guardar.
  4. Presionar «Enviar».
  5. Enviar la misma edición directo al servidor con la sesión de Ana.
- **Resultado esperado:** Las tres acciones se rechazan y el proyecto no cambia. El texto del rechazo está por definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-CI-005

**En el instante exacto del cierre**

> Comprobar el borde exacto

- **Verifica:** [HU-CI-01](../03-historias-de-usuario/CI.md#hu-ci-01) CA-4 (por definir: el instante exacto).
- **Requisitos:** [RF-CI-01](../02-requisitos/CI.md#rf-ci-01)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Fecha simulada igual a `submissions_close_at`.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir que el cierre quede en un minuto exacto conocido (por ejemplo, las 10:00:00 del servidor) con `pnpm event:close-date`.
  2. Iniciar sesión en `/login` como Ana con el proyecto abierto.
  3. Enviar la edición directo al servidor a las 10:00:00 (en Playwright, programar la solicitud con la hora del servidor).
  4. Anotar si se aceptó o se rechazó.
- **Resultado esperado:** Resultado oficial por definir (el plan dice «después de»). Hoy el código lo rechaza porque compara con «mayor o igual»; anotar lo que pasa.
- **Automatizable con Playwright:** Todavía no

### CP-CI-006

**Crear un proyecto nuevo después del cierre**

> Comprobar que "crear" también se bloquea

- **Verifica:** [HU-CI-01](../03-historias-de-usuario/CI.md#hu-ci-01) CA-1 (error: después del cierre se rechaza).
- **Requisitos:** [RF-CI-01](../02-requisitos/CI.md#rf-ci-01), [RNF-CI-01](../02-requisitos/CI.md#rnf-ci-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Beta con 3 integrantes y sin proyecto. Cierre ya pasado.
- **Datos de prueba:** Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir a quien administra el preview que mueva la fecha de cierre con `pnpm event:close-date` a hace 1 minuto, y anotar la hora del servidor.
  2. Iniciar sesión en `/login` como Dani.
  3. Buscar en la pantalla la opción para crear un proyecto e intentar crearlo con nombre «Proyecto Beta».
  4. Enviar la creación directo al servidor con la sesión de Dani.
- **Resultado esperado:** La pantalla no permite crear el proyecto y la solicitud directa se rechaza; Team Beta sigue sin proyecto.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-CI-007

**Enviar y reenviar después del cierre (solicitud directa)**

> Comprobar que enviar y reenviar se bloquean aunque se salte la UI

- **Verifica:** [HU-CI-01](../03-historias-de-usuario/CI.md#hu-ci-01) CA-1 (error: después del cierre se rechaza).
- **Requisitos:** [RF-CI-01](../02-requisitos/CI.md#rf-ci-01), [RNF-CI-01](../02-requisitos/CI.md#rnf-ci-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 3 integrantes y proyecto `draft` completo; Team Beta con 3 integrantes y proyecto `submitted`.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir a quien administra el preview que mueva la fecha de cierre con `pnpm event:close-date` a ayer, y anotar la hora del servidor.
  2. Iniciar sesión en `/login` como Ana y enviar directo al servidor el envío del borrador de Team Alfa.
  3. Iniciar sesión como Dani y enviar directo el reenvío del proyecto de Team Beta.
  4. Revisar `status` y `submitted_at` de los dos proyectos.
- **Resultado esperado:** Ambos rechazados; `submitted_at` y estado sin cambios.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-CI-008

**Reloj del navegador atrasado**

> Comprobar que se usa la hora del servidor

- **Verifica:** [HU-CI-01](../03-historias-de-usuario/CI.md#hu-ci-01) CA-2 (seguridad: reloj del navegador no cuenta).
- **Requisitos:** [RF-CI-02](../02-requisitos/CI.md#rf-ci-02), [RNF-CI-01](../02-requisitos/CI.md#rnf-ci-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Cierre ya pasado según el servidor. Team Alfa con proyecto.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir a quien administra el preview que mueva la fecha de cierre con `pnpm event:close-date` a hace 1 minuto, y anotar la hora del servidor.
  2. En la computadora de prueba, atrasar el reloj del sistema un día (o en Playwright, `page.clock.setFixedTime` con una fecha anterior al cierre).
  3. Iniciar sesión en `/login` como Ana.
  4. Intentar editar el proyecto o unirse a un equipo con un código válido.
- **Resultado esperado:** Igual se rechaza: manda la hora del servidor, no la del navegador.
- **Automatizable con Playwright:** Sí

### CP-CI-009

**Entrar a un equipo después del cierre**

> Comprobar la regla de equipos con cierre

- **Verifica:** [HU-CI-03](../03-historias-de-usuario/CI.md#hu-ci-03) CA-1 (error: nadie se une ni crea).
- **Requisitos:** [RF-EQ-08](../02-requisitos/EQ.md#rf-eq-08), [RF-CI-04](../02-requisitos/CI.md#rf-ci-04)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 2 integrantes (hay cupo). Se conoce su código de invitación.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir a quien administra el preview que mueva la fecha de cierre con `pnpm event:close-date` a hace 1 minuto, y anotar la hora del servidor.
  2. Iniciar sesión en `/login` como Carla.
  3. Abrir `/equipo`, escribir el código de Team Alfa en «Código de invitación» y presionar «Unirme».
  4. Abrir el link `/equipo/unirse/[código]` y presionar «Unirme».
  5. Enviar la unión directo al servidor con la sesión de Carla.
- **Resultado esperado:** Las tres formas se rechazan con «Las entregas ya cerraron: nadie puede entrar ni salir de un equipo.» y Carla sigue sin equipo.
- **Automatizable con Playwright:** Sí

### CP-CI-010

**Salir de un equipo o sacar a un miembro después del cierre**

> Comprobar que nadie sale ni es sacado

- **Verifica:** [HU-CI-03](../03-historias-de-usuario/CI.md#hu-ci-03) CA-2 (error: nadie sale ni es sacado); [HU-EQ-03a](../03-historias-de-usuario/EQ.md#hu-eq-03a) CA-4 (error: después del cierre); [HU-EQ-04b](../03-historias-de-usuario/EQ.md#hu-eq-04b) CA-4 (error: después del cierre).
- **Requisitos:** [RF-EQ-08](../02-requisitos/EQ.md#rf-eq-08), [RF-CI-04](../02-requisitos/CI.md#rf-ci-04)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 4 integrantes (Ana lead, Beto, Eli y Fer).
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir a quien administra el preview que mueva la fecha de cierre con `pnpm event:close-date` a ayer, y anotar la hora del servidor.
  2. Iniciar sesión en `/login` como Beto, abrir `/equipo` y presionar «Salí del equipo».
  3. Iniciar sesión como Ana e intentar sacar a Eli.
  4. Revisar que Team Alfa siga con 4.
- **Resultado esperado:** Las dos acciones se rechazan con «Las entregas ya cerraron: nadie puede entrar ni salir de un equipo.» y Team Alfa sigue con 4. Si el admin puede hacerlo está por definir.
- **Automatizable con Playwright:** Sí

### CP-CI-011

**Equipos en solo lectura después del cierre**

> Comprobar la pantalla `/equipo` cerrada

- **Verifica:** [HU-CI-03](../03-historias-de-usuario/CI.md#hu-ci-03) CA-1 (error: nadie se une ni crea); [HU-EQ-06](../03-historias-de-usuario/EQ.md#hu-eq-06) CA-5 (error: después del cierre).
- **Requisitos:** [RF-CI-04](../02-requisitos/CI.md#rf-ci-04), [RF-EQ-12](../02-requisitos/EQ.md#rf-eq-12)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con Ana (lead) y Beto. Cierre ya pasado.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir a quien administra el preview que mueva la fecha de cierre con `pnpm event:close-date` a hace 1 minuto, y anotar la hora del servidor.
  2. Iniciar sesión en `/login` como Ana.
  3. Abrir `/equipo` y anotar qué botones aparecen.
  4. Presionar «Salí del equipo», intentar sacar a Beto y presionar regenerar código.
  5. Iniciar sesión como Beto y presionar «Salí del equipo».
- **Resultado esperado:** Salir y sacar miembro se rechazan con «Las entregas ya cerraron: nadie puede entrar ni salir de un equipo.» y Team Alfa no cambia. Regenerar el código: el código actual lo permite y el plan no lo decide; anotar lo que pasa sin marcarlo como falla.
- **Automatizable con Playwright:** Sí

### CP-CI-012

**Admin después del cierre**

> Comprobar si el admin puede mover personas o editar proyectos después del cierre

- **Verifica:** [HU-CI-03](../03-historias-de-usuario/CI.md#hu-ci-03) CA-3 (por definir: el admin después del cierre).
- **Requisitos:** [RF-CI-04](../02-requisitos/CI.md#rf-ci-04)
- **Técnica:** Tabla de decisión · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Admin con sesión; fecha después del cierre.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Con el cierre ya pasado, iniciar sesión en `/login` como Admin de prueba.
  2. Intentar mover a Beto de Team Alfa a Team Beta desde el panel.
  3. Intentar editar el proyecto de Team Alfa.
  4. Anotar qué se permite.
- **Resultado esperado:** Resultado por definir.
- **Automatizable con Playwright:** Todavía no

### CP-CI-013

**Un borrador al cierre no llega a los jueces**

> Comprobar que los proyectos en `draft` no participan

- **Verifica:** [HU-CI-04](../03-historias-de-usuario/CI.md#hu-ci-04) CA-1 (camino feliz: draft no aparece); [HU-CI-04](../03-historias-de-usuario/CI.md#hu-ci-04) CA-2 (camino feliz: submitted aparece); [HU-CI-04](../03-historias-de-usuario/CI.md#hu-ci-04) CA-4 (límite: enviado un minuto antes).
- **Requisitos:** [RF-CI-05](../02-requisitos/CI.md#rf-ci-05)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con proyecto `submitted` y Team Beta con proyecto `draft`. Cierre ya pasado. Laura asignada.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura y abrir `/jueces`.
  2. Anotar qué proyectos aparecen.
  3. Pedir directo al servidor el detalle del proyecto de Team Beta.
- **Resultado esperado:** Solo aparece el enviado; el borrador no se puede ver.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-CI-014

**Hora de cierre: 23:59 de Costa Rica guardado en UTC**

> Comprobar la conversión de zona horaria

- **Verifica:** [HU-CI-01](../03-historias-de-usuario/CI.md#hu-ci-01) CA-5 (camino feliz: cambiar la fecha sin desplegar); [HU-CI-02](../03-historias-de-usuario/CI.md#hu-ci-02) CA-2 (límite: navegador en otra zona).
- **Requisitos:** [RF-CI-03a](../02-requisitos/CI.md#rf-ci-03a), [RF-CI-03b](../02-requisitos/CI.md#rf-ci-03b), [RF-CI-03c](../02-requisitos/CI.md#rf-ci-03c), [RF-CI-06](../02-requisitos/CI.md#rf-ci-06), [RNF-CI-02](../02-requisitos/CI.md#rnf-ci-02)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Preview con el cierre fijado con `pnpm event:close-date` en `2026-12-11 23:59` hora de Costa Rica.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Leer `submissions_close_at` del evento en la base del preview y anotarlo tal cual.
  2. Convertirlo a hora de Costa Rica (UTC−6).
  3. Abrir la página de inicio `/` y anotar la fecha y hora que muestra.
- **Resultado esperado:** La base guarda `2026-12-12 05:59:59` UTC (23:59:59 de Costa Rica) y la pantalla muestra 11 de diciembre a las 23:59 hora de Costa Rica. Si el límite es 23:59 o 23:59:59 está por definir.
- **Automatizable con Playwright:** Sí

### CP-CI-015

**La fecha de cierre no está fija en el código**

> Comprobar que cambiar la fecha en la base cambia el comportamiento

- **Verifica:** [HU-CI-01](../03-historias-de-usuario/CI.md#hu-ci-01) CA-5 (camino feliz: cambiar la fecha sin desplegar).
- **Requisitos:** [RF-CI-03a](../02-requisitos/CI.md#rf-ci-03a), [RF-CI-03b](../02-requisitos/CI.md#rf-ci-03b), [RF-CI-03c](../02-requisitos/CI.md#rf-ci-03c), [RNF-CI-04](../02-requisitos/CI.md#rnf-ci-04)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Preview propio (nunca producción) donde QA puede usar `pnpm event:close-date`. Team Alfa con 2 integrantes.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir a quien administra el preview que mueva la fecha de cierre con `pnpm event:close-date` a ayer, y anotar la hora del servidor.
  2. Iniciar sesión en `/login` como Ana. Abrir `/equipo`, presionar «Salí del equipo» y anotar el mensaje (no usar regenerar: hoy funciona aunque el evento esté cerrado, ver CP-EQ-029).
  3. Mover la fecha a dentro de 7 días, sin volver a desplegar.
  4. Recargar `/equipo` y repetir la acción.
- **Resultado esperado:** Con la fecha en el pasado aparece «Las entregas ya cerraron: nadie puede entrar ni salir de un equipo.»; con la fecha en el futuro la acción vuelve a funcionar, sin desplegar de nuevo.
- **Automatizable con Playwright:** Sí

### CP-CI-016

**Cuenta regresiva o fecha del cierre visible**

> Comprobar el dato visible en `/proyecto`

- **Verifica:** [HU-CI-02](../03-historias-de-usuario/CI.md#hu-ci-02) CA-1 (camino feliz: veo la fecha en hora de Costa Rica); [HU-CI-02](../03-historias-de-usuario/CI.md#hu-ci-02) CA-3 (camino feliz: después del cierre: solo lectura).
- **Requisitos:** [RF-CI-06](../02-requisitos/CI.md#rf-ci-06), [RF-CI-07](../02-requisitos/CI.md#rf-ci-07)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [BAJA]
- **Precondiciones:** Team Alfa con Ana. Cierre fijado con `pnpm event:close-date` en una fecha conocida, antes del cierre.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/` (inicio) y anotar la fecha y hora de cierre que muestra.
  3. Abrir `/proyecto` y anotar la fecha o cuenta regresiva que muestra.
  4. Comparar las dos con `submissions_close_at` de la base, pasado a hora de Costa Rica.
- **Resultado esperado:** Las dos pantallas muestran la misma fecha y hora de cierre, en hora de Costa Rica, y coinciden con la base. Hoy la página de inicio ya la muestra con la zona `America/Costa_Rica`; `/proyecto` todavía no existe.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-CI-017

**`events.status` y el cierre**

> Comprobar la relación entre `status` y la hora

- **Verifica:** [HU-EQ-01](../03-historias-de-usuario/EQ.md#hu-eq-01) CA-5 (por definir: evento todavía no abierto).
- **Requisitos:** [RF-CI-01](../02-requisitos/CI.md#rf-ci-01), [RF-CI-08](../02-requisitos/CI.md#rf-ci-08), [RF-EQ-01a](../02-requisitos/EQ.md#rf-eq-01a)
- **Técnica:** Tabla de decisión · **Tipo:** Funcional · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Evento con `status` `open`, `closed` y `upcoming`; hora antes y después.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir que el evento quede con `status` `open`, `closed` y `upcoming`, cada uno con la hora antes y después del cierre.
  2. En cada combinación, iniciar sesión en `/login` como Ana e intentar editar el proyecto y salir del equipo.
  3. Anotar en una tabla qué se permite en cada combinación.
- **Resultado esperado:** Resultado por definir cuando `status` y la hora no coinciden. Con `upcoming`, hoy crear un equipo se rechaza con el mensaje de «ya cerraron»; qué debe decir está por definir.
- **Automatizable con Playwright:** Todavía no

### CP-CI-019

**Después del cierre se entiende por qué ya no se puede editar**

> Comprobar RNF-CI-03: después del cierre, `/equipo` y `/proyecto` quedan en solo lectura y muestran un aviso que nombra el cierre.

- **Verifica:** [HU-CI-02](../03-historias-de-usuario/CI.md#hu-ci-02) CA-3 (camino feliz: después del cierre: solo lectura).
- **Requisitos:** [RNF-CI-03](../02-requisitos/CI.md#rnf-ci-03)
- **Técnica:** Basado en experiencia y error · **Tipo:** Usabilidad (textos) · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [BAJA]
- **Precondiciones:** Evento cerrado. Team Alfa con Ana (lead) y Beto (member).
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/equipo` y revisar si quedan botones activos para salir del equipo o sacar a Beto.
  3. Leer el aviso de la parte de arriba de la pantalla y guardar una captura.
  4. Abrir `/proyecto` y repetir la revisión (hoy no existe, issue #24).
- **Resultado esperado:** En las dos pantallas no hay botones activos para editar, salir o sacar, y hay un aviso que dice que las entregas cerraron.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-CI-020

**Evento sin fecha de cierre cargada**

> Cubrir HU-CI-01 CA-6.

- **Verifica:** [HU-CI-01](../03-historias-de-usuario/CI.md#hu-ci-01) CA-6 (por definir: sin fecha cargada).
- **Requisitos:** [RF-CI-01](../02-requisitos/CI.md#rf-ci-01), [RF-CI-02](../02-requisitos/CI.md#rf-ci-02), [RF-CI-03a](../02-requisitos/CI.md#rf-ci-03a), [RF-CI-03b](../02-requisitos/CI.md#rf-ci-03b), [RF-CI-03c](../02-requisitos/CI.md#rf-ci-03c), [RF-CI-08](../02-requisitos/CI.md#rf-ci-08), [RF-CI-09](../02-requisitos/CI.md#rf-ci-09), [RNF-CI-01](../02-requisitos/CI.md#rnf-ci-01), [RNF-CI-02](../02-requisitos/CI.md#rnf-ci-02), [RNF-CI-04](../02-requisitos/CI.md#rnf-ci-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Preview con el evento sin `submissions_close_at`.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. En `/equipo`, presionar «Salí del equipo» (no usar regenerar el código: hoy no revisa el cierre, ver CP-EQ-029).
  3. Abrir `/` y anotar qué dice sobre la fecha de cierre.
- **Resultado esperado:** Hoy la acción funciona (sin fecha, el evento nunca cierra); si es lo oficial está por definir.
- **Automatizable con Playwright:** Todavía no
