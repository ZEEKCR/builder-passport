# Plan de pruebas · ZEEK Builder Passport

**Tipo:** plan de pruebas oficial del área de QA (control de calidad).
**Estado:** **Documento oficial (versión 1.0 · 30 dic 2026)**. Los puntos marcados como supuesto o dependencia siguen sin confirmar.
**Preparado por:** QR (Quality Robot, bot de QA, control de calidad) para Jeshua Venegas.
**Origen:** borrador del lunes 28 de diciembre de 2026, revisado por Jeshua y publicado como oficial el 30 de diciembre de 2026 (hora de Costa Rica, UTC-6).
**Base actual:** rama `dev` de `ZEEKCR/builder-passport`, commit `d9935b0`, después de unir el PR (pull request, solicitud de cambio) #64, la entrega final consolidada, el 29 de diciembre de 2026. Al 30 de diciembre siguen abiertos el PR #90 (hacia `dev`) y el PR #89 (de `dev` hacia `main`).
**Resultados citados:** corridas del 25 y 26 de diciembre de 2026, hechas en local sobre la rama `qa/local-e2e-update-2026-12-25`, commit `d8b840d`. La repetición de los casos corregidos en el despliegue de `dev` todavía está pendiente.

> Marcas usadas: **🔮 Supuesto** (dato asumido que falta confirmar) y **❓ Dependencia / por confirmar con Esteban (PM, gerente de proyecto)**. Ningún umbral marcado así está aprobado.

## Índice

| #   | Sección                                                                                   | Qué encontrarás                                      |
| --- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| —   | [Índice](#índice)                                                                         | Esta tabla de contenidos.                            |
| —   | [De qué trata este documento y cada sección](#de-qué-trata-este-documento-y-cada-sección) | Guía breve para ubicarse.                            |
| —   | [Glosario breve de siglas y abreviaturas](#glosario-breve-de-siglas-y-abreviaturas)       | Significado de las siglas usadas.                    |
| 1   | [Qué ya existía antes de este plan](#1-qué-ya-existía-antes-de-este-plan)                 | Revisión de carpetas y documentos previos.           |
| 2   | [Objetivo y alcance](#2-objetivo-y-alcance)                                               | Qué se prueba y qué queda fuera.                     |
| 3   | [Elementos a probar](#3-elementos-a-probar)                                               | Áreas del producto y casos documentados.             |
| 4   | [Enfoque, niveles y tipos de prueba](#4-enfoque-niveles-y-tipos-de-prueba)                | Cómo se prueba, con ejemplos.                        |
| 5   | [Criterios de entrada](#5-criterios-de-entrada)                                           | Condiciones para empezar una corrida.                |
| 6   | [Criterios de salida](#6-criterios-de-salida)                                             | Resumen y enlace al borrador de criterios de salida. |
| 7   | [Ambiente, datos y herramientas](#7-ambiente-datos-y-herramientas)                        | Dónde y con qué se prueba.                           |
| 8   | [Roles y responsabilidades](#8-roles-y-responsabilidades)                                 | Quién hace qué.                                      |
| 9   | [Calendario](#9-calendario)                                                               | Fechas del plan técnico y estado actual.             |
| 10  | [Riesgos de producto y de proyecto](#10-riesgos-de-producto-y-de-proyecto)                | Riesgos que afectan las pruebas.                     |
| 11  | [Entregables de QA](#11-entregables-de-qa)                                                | Documentos que deja el trabajo de pruebas.           |
| 12  | [Supuestos y preguntas abiertas](#12-supuestos-y-preguntas-abiertas)                      | Lo que Jeshua o Esteban deben confirmar.             |

## De qué trata este documento y cada sección

Este es el plan de pruebas de ZEEK Builder Passport. En pocas palabras, dice **qué se va a probar, cómo, dónde, quién lo hace, cuándo y qué tiene que cumplirse para empezar y para terminar**. Sirve para que cualquier persona del equipo, aunque no conozca el proyecto, entienda cómo se organizan las pruebas. No reemplaza los casos de prueba ni el registro de bugs: los ordena y explica cómo se usan.

> **Ejemplo:** si alguien pregunta «¿ya podemos probar el despliegue de `dev`?», la sección 5 dice qué tiene que estar listo antes, y la sección 7 dice qué ambiente usar.

| Bloque                      | De qué trata                                                                      |
| --------------------------- | --------------------------------------------------------------------------------- |
| **Encabezado**              | Tipo, estado, autor, origen y base actual del documento.                          |
| **Índice, guía y glosario** | Navegación y significado de siglas.                                               |
| **1. Qué ya existía**       | Confirma que antes no había un plan de pruebas escrito, solo carpetas con README. |
| **2 a 4**                   | Objetivo, alcance, elementos y enfoque de prueba.                                 |
| **5 y 6**                   | Cuándo se puede empezar y cuándo se puede dar por terminada una etapa de pruebas. |
| **7 a 11**                  | Ambiente, roles, calendario, riesgos y entregables.                               |
| **12**                      | Supuestos y preguntas que faltan confirmar.                                       |

## Glosario breve de siglas y abreviaturas

Aquí está el significado de las palabras cortas y siglas del documento, para no tener que buscarlas en otro lado.

| Sigla      | Significado                                                                                                       |
| ---------- | ----------------------------------------------------------------------------------------------------------------- |
| **QA**     | Control o aseguramiento de la calidad.                                                                            |
| **ISTQB**  | International Software Testing Qualifications Board: junta internacional de certificación en pruebas de software. |
| **E2E**    | End-to-end: prueba de punta a punta, desde la pantalla como lo haría una persona.                                 |
| **CI**     | Integración continua: ejecución automática de revisiones y pruebas en cada cambio.                                |
| **BD**     | Base de datos.                                                                                                    |
| **PR**     | Pull request: solicitud de cambio en GitHub.                                                                      |
| **HU**     | Historia de usuario.                                                                                              |
| **CP**     | Caso de prueba.                                                                                                   |
| **PM**     | Gerente de proyecto (en este proyecto, Esteban).                                                                  |
| **MVP**    | Producto mínimo viable: lo obligatorio del lanzamiento.                                                           |
| **CSV**    | Valores separados por comas, formato de las exportaciones.                                                        |
| **UI**     | Interfaz de usuario.                                                                                              |
| **PGlite** | Base de datos PostgreSQL embebida usada en local.                                                                 |
| **Blob**   | Almacenamiento de archivos de Vercel, usado para guardar la foto de perfil.                                       |

## 1. Qué ya existía antes de este plan

Esta sección cuenta de dónde sale el plan: revisa qué documentos había antes para dejar claro que este es el primer plan de pruebas escrito del proyecto.

| Lugar revisado                                                                                                   | Qué hay                                                                                                                                         |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `builder-passport/docs/qa/07-documentos/README.md`                                                               | Dice que ahí se guardarán el plan de pruebas, los criterios de salida y los informes de cierre, y que «por ahora no hay documentos publicados». |
| Segundo Cerebro en `DESKTOP-S5HG93A`, carpeta de plan de pruebas dentro de `03 Archivos` (antes `03 Documentos`) | Solo `README del plan de pruebas.md` (1 dic 2026): «Carpeta vacía: todavía no hay un plan de pruebas en este baúl.»                             |
| `docs/PLAN.md`                                                                                                   | Plan técnico del proyecto, no plan de pruebas. Tiene alcance, calendario, roles y la «Definición de terminado» de desarrollo.                   |
| `docs/qa/04-casos-de-prueba/`, `05-trazabilidad/` y reportes del 25 y 26 dic                                     | Casos, trazabilidad, riesgo y resultados. Son insumos de este plan, no el plan.                                                                 |

Conclusión: antes del 28 de diciembre de 2026 no había un plan de pruebas escrito. Lo que sí estaba avanzado era la documentación de casos, historias, trazabilidad y resultados. Ese día se preparó el primer borrador, que Jeshua revisó y que el 30 de diciembre de 2026 quedó como este documento oficial.

## 2. Objetivo y alcance

Esta sección responde dos preguntas: **para qué se prueba** y **qué partes del producto entran en las pruebas**. Lo que queda fuera se dice de forma explícita para que nadie espere pruebas que no están planeadas.

**Objetivo.** Comprobar que Builder Passport cumple los requisitos del MVP (producto mínimo viable) antes de pasar a producción, y dejar evidencia de qué pasó, qué falló y qué sigue abierto.

> **Ejemplo:** antes de unir `dev` a `main`, QA (control de calidad) debe poder decir qué casos se ejecutaron y qué bugs P1 siguen abiertos.

**Dentro del alcance** (obligatorio según `docs/PLAN.md`): registro, login y recuperación; perfil y perfil público; consentimiento; equipos; proyectos (borrador, envío y cierre); galería; invitación y calificación de jueces; panel de admin y exportación de participantes y equipos.

**Comodín u opcional:** exportación de proyectos y notas de jueces (comodín, meta 20 dic) y modo oscuro (opcional).

**Fuera de alcance del producto:** insignias, historial entre eventos, chat, notificaciones push, login con Google, subida de videos y el resto de la lista «Fuera de alcance» de `docs/PLAN.md`.

**Fuera de esta etapa de pruebas, hasta que se decida:** preview de Vercel y base real, mientras no se confirme qué BD (base de datos) usa el preview.

❓ Dependencia / por confirmar con Esteban (PM): qué BD usa el preview de Vercel y cuándo habrá una BD real o estándar para pruebas.

## 3. Elementos a probar

Esta sección es la lista de las partes del producto que se prueban y cuántos casos de prueba escritos tiene cada una. Sirve para ver de un vistazo el tamaño del trabajo y qué áreas tienen más casos.

| Área                          | Qué se prueba                                                                    | Casos documentados del MVP |
| ----------------------------- | -------------------------------------------------------------------------------- | -------------------------: |
| AU · Autenticación y permisos | Registro, login, cierre de sesión, recuperación, invitaciones y permisos por rol |                         38 |
| PF · Perfil                   | Ver y editar perfil, perfil público, foto                                        |                         24 |
| EQ · Equipos                  | Crear, unirse, salir, buscar equipo                                              |                         32 |
| PR · Proyectos                | Borrador, envío, límites y privacidad                                            |                         21 |
| CI · Cierre                   | Modo lectura y bloqueos después del cierre                                       |                         19 |
| JZ · Jueces                   | Calificación y cierre de calificación                                            |                         19 |
| GA · Galería                  | Visibilidad y detalle                                                            |                          8 |
| AD · Admin                    | Panel y exportaciones CSV                                                        |                         34 |
| **Total MVP**                 |                                                                                  |                    **195** |

Además hay 40 casos de propuesta futura, fuera del MVP. Hay 46 HU (historias de usuario) del MVP en `docs/qa/03-historias-de-usuario/`.

> **Ejemplo:** el área AD (panel de admin) tiene 34 casos, por ejemplo descargar el CSV de participantes; el área GA (galería) tiene 8, por ejemplo quién puede ver un proyecto enviado.

## 4. Enfoque, niveles y tipos de prueba

Esta sección explica **cómo** se prueba. El enfoque es probar primero lo que más riesgo tiene, y las pruebas se hacen en varios niveles: desde piezas pequeñas del código hasta recorridos completos en el navegador.

El enfoque es basado en riesgo: `docs/qa/05-trazabilidad/riesgo-y-prioridad.md` calcula prioridad = impacto × probabilidad. Hay 78 casos [ALTA], 98 [MEDIA], 19 [BAJA] y 40 [FUTURO].

> **Ejemplo:** un caso de datos personales con impacto 3 y probabilidad 3 suma 9 y se ejecuta primero.

| Nivel         | Qué significa                                                               | Qué hay hoy                                                                                            | Qué propone este plan                                                                          |
| ------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| Componente    | Probar una pieza pequeña del código por separado                            | Pruebas unitarias en Vitest, por ejemplo reglas y validación de perfil                                 | Seguir usándolas y, más adelante, medir cobertura de caja blanca                               |
| Integración   | Probar que varias piezas funcionan juntas, por ejemplo con la base de datos | Pruebas de servicio con PGlite en memoria                                                              | Mantenerlas para reglas de negocio                                                             |
| Sistema (E2E) | Probar la aplicación completa desde el navegador, como lo haría una persona | Playwright, specs 01 a 11. El 26 dic: 120 pruebas E2E distintas, 112 pasaron y 8 fallaron              | Regresión completa antes de cada entrega a `dev` o a `main`                                    |
| Aceptación    | Comprobar que el producto cumple lo que pidió quien lo necesita             | Las HU tienen criterios de aceptación, pero no hay pruebas de aceptación registradas como nivel aparte | 🔮 Supuesto: registrar la aceptación contra los criterios de las HU, sin crear una suite nueva |

| Tipo                    | Qué revisa                                                                     | Estado conocido                                                                                                                                                          |
| ----------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Funcional               | Que cada función haga lo que debe                                              | Cubierto en las áreas antiguas y, desde el 26 dic, en proyectos, galería, jueces e invitaciones (25 pruebas nuevas, todas pasaron en su fase)                            |
| Seguridad               | Que nadie entre o vea lo que no le corresponde                                 | Fuerte en solicitud directa (`08-seguridad.spec.ts` 10/10). D1 (límite de intentos) quedó cerrado en GitHub con el #64; falta que QA lo repita en el despliegue de `dev` |
| Accesibilidad y celular | Que la aplicación se pueda usar con lector de pantalla o en pantallas pequeñas | Casi sin ejecutar. Solo `CP-AU-030` parcial a 360 px en pantallas de acceso                                                                                              |
| Rendimiento             | Que la aplicación responda rápido con uso real                                 | `CP-AU-032` y `CP-AD-018` sin ejecutar                                                                                                                                   |
| Compatibilidad          | Que funcione en distintos navegadores                                          | Playwright corre solo Chromium de escritorio                                                                                                                             |
| Caja blanca             | Revisar el código por dentro                                                   | Vitest no mide cobertura de sentencias ni de ramas                                                                                                                       |

Técnicas ya usadas en los specs 10 y 11: partición (datos válidos e inválidos), valores límite (nombre 100/101, textos 3000/3001, notas 0, 1, 5, 6 y vacío) y casos negativos.

> **Ejemplo:** en E-07 se guarda un nombre de 100 caracteres y se rechaza uno de 101.

**Regresión y confirmación.** La regresión (volver a probar lo que ya funcionaba para ver si algo se rompió) detectó N1. La confirmación es volver a correr el caso de un bug después de corregirlo.

> **Ejemplo:** después de la corrección de N1, correr `CP-AU-008 / CP-AU-011` en el despliegue de `dev` y revisar «Cerrar sesión» también como juez y como admin.

## 5. Criterios de entrada

Los criterios de entrada son la lista de lo que tiene que estar listo **antes** de empezar una corrida de pruebas. Evitan perder tiempo probando sobre una versión que no se sabe cuál es o con datos incompletos.

Para empezar una corrida de pruebas:

1. La rama o el PR (pull request, solicitud de cambio) a probar está identificado, con commit anotado.
2. La app levanta en local (`pnpm dev`) y la base se puede reiniciar con `bash tests/e2e/scripts/reset-db.sh`.
3. Existen las cuentas de prueba de `tests/e2e/test-data/datos-qa.json`.
4. Los casos a ejecutar tienen resultado esperado definido, o están marcados «por definir».
5. Si la corrida es de fase de cierre, el servidor está apagado antes de `pnpm event:close-date`.

🔮 Supuesto: no empezar una corrida sobre un preview si no se sabe qué BD usa.

> **Ejemplo:** si se va a probar `dev` en el commit `d9935b0`, primero se anota ese commit y se confirma que la aplicación levanta; si no levanta, la corrida no empieza.

## 6. Criterios de salida

Los criterios de salida son las condiciones que deben cumplirse para decir que una etapa de pruebas **terminó** o que el producto está listo para producción. Aquí solo se resumen; el detalle está en un documento aparte que sigue en borrador.

Los criterios de salida propuestos están en `BORRADOR-CRITERIOS-DE-SALIDA-BUILDER-PASSPORT.md`, guardado solo en el Segundo Cerebro como **BORRADOR (pendiente revisión y respuesta de Esteban, PM)**. En resumen, y todos como propuesta:

- Cero bugs de prioridad P1 abiertos antes de producción.
- Los casos [ALTA] ejecutados, o bloqueados con motivo escrito.
- Regresión E2E corrida sobre la combinación final de cambios.
- Informe de cierre que compare resultados contra estos criterios.

🔮 Supuesto: los umbrales exactos se aprueban en ese borrador, no aquí.

> **Ejemplo:** aunque llegue la fecha de entrega, si queda un bug P1 abierto, la salida a producción no se da por cumplida.

## 7. Ambiente, datos y herramientas

Esta sección dice **dónde** se prueba, con qué datos y con qué herramientas, y qué no se pudo probar todavía.

| Elemento                        | Uso actual                                                      |
| ------------------------------- | --------------------------------------------------------------- |
| Local `http://localhost:3000`   | Único ambiente usado en las corridas del 25 y 26 dic            |
| `pnpm dev` + PGlite             | Modo de esas corridas. D5 solo aparece con `pnpm build`         |
| Compilación de producción local | Usada en la corrida 2 del 8 dic, con Postgres local             |
| Despliegue de `dev` en Vercel   | Pendiente: ahí QA debe repetir los casos de los bugs corregidos |
| Playwright                      | E2E en Chromium                                                 |
| Vitest                          | Pruebas unitarias. 246/246 en #67 + #63 el 25 dic               |
| Datos                           | `tests/e2e/test-data/datos-qa.json`, correos `@zeek-qa.test`    |

Limitaciones conocidas: no se probaron correos reales; la foto real quedó bloqueada por falta de `BLOB_READ_WRITE_TOKEN` y sigue pendiente; D9 impide cambiar la fecha de cierre mientras el servidor mantiene abierta PGlite.

Sincronización: Jeshua pidió sincronizar el repositorio con el Segundo Cerebro solo cuando se vaya a empezar a probar, no en cada cambio.

> **Ejemplo:** para repetir un caso en local, se reinicia la base con `reset-db.sh`, se levanta la app con `pnpm dev` y se entra con una cuenta de `datos-qa.json`.

## 8. Roles y responsabilidades

Esta sección dice quién hace qué en las pruebas, para que cada tarea tenga una persona responsable.

Según `docs/PLAN.md`:

| Persona                                                 | Rol           | Relación con las pruebas                                            |
| ------------------------------------------------------- | ------------- | ------------------------------------------------------------------- |
| Jeshua Venegas                                          | QA            | Casos de prueba, reportes de bugs, prueba de carga                  |
| Esteban                                                 | PM            | Prioridades, fechas y decisiones, incluidos los criterios de salida |
| Diego Díaz                                              | Líder técnico | Revisión de PR, despliegue, CI                                      |
| Derling Torres, José Julián Gutiérrez y Katheryn Méndez | Desarrollo    | Corrigen los bugs de su área                                        |

🔮 Supuesto: QA propone los criterios y Esteban los aprueba. Así lo plantea la pregunta PA-40 del Segundo Cerebro.

> **Ejemplo:** si hay que decidir si un bug P3 se acepta sin corregir, QA lo propone y Esteban decide.

## 9. Calendario

Esta sección compara las fechas que puso el plan técnico con la situación de hoy, para ver qué metas ya pasaron y qué falta antes de la entrega final.

| Hito del plan técnico | Fecha                | Qué decía                                                                          |
| --------------------- | -------------------- | ---------------------------------------------------------------------------------- |
| Semana 2              | 10 dic               | QA completo                                                                        |
| Lanzamiento           | 15 dic               | Todo lo obligatorio en producción, bugs críticos corregidos, prueba de carga hecha |
| Comodín               | 20 dic               | Exportación de proyectos y notas, y modo oscuro                                    |
| Entrega obligatoria   | Antes del 1 ene 2027 | Fecha límite final                                                                 |

Hoy es 30 de diciembre de 2026. Las metas del 10, 15 y 20 de diciembre ya pasaron. El 29 de diciembre se unió a `dev` la entrega final consolidada (PR #64, commit `d9935b0`), que todavía no está en `main`. El significado de «QA completo» quedó unido a la pregunta PA-40 sobre criterios de salida.

❓ Dependencia / por confirmar con Esteban (PM): qué fecha queda para la prueba final y para la prueba de carga antes del 1 de enero de 2027.

## 10. Riesgos de producto y de proyecto

Un riesgo es algo que podría salir mal y afectar las pruebas o la entrega. Esta sección los lista con el efecto que tendrían, para atenderlos antes de que se conviertan en problemas.

| Riesgo                                                                                                                      | Efecto en las pruebas                                                              |
| --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Los issues #68 a #78 se cerraron como completados en GitHub, pero QA todavía no repitió los casos en el despliegue de `dev` | Un bug podría darse por corregido sin confirmación de QA                           |
| PR #90 (seguimiento del QA local) abierto hacia `dev`                                                                       | Si se une, cambia `dev` y hay que repetir las pruebas afectadas                    |
| PR #89 (de `dev` hacia `main`) abierto                                                                                      | La versión que llegue a producción todavía puede cambiar                           |
| Specs que fallaban siempre por D1, D2, D4 y D10                                                                             | Mientras no se repitan, no se sabe si la suite queda en verde en la versión actual |
| Foto de perfil sin probar con Blob (`BLOB_READ_WRITE_TOKEN`)                                                                | La subida de foto sigue sin probarse de punta a punta (E-39)                       |
| Preview o despliegue sin BD confirmada                                                                                      | No se sabe qué datos usa el ambiente publicado                                     |
| Playwright fuera del CI                                                                                                     | Una regresión como N1 no se detecta sola en cada PR                                |

El riesgo anterior de integración entre #64, #65 y #66 (N3) quedó superado: esos cambios entraron juntos en la entrega consolidada #64, unida a `dev` el 29 de diciembre de 2026.

## 11. Entregables de QA

Los entregables son los documentos que deja el trabajo de pruebas. Esta sección muestra cuáles existen y cuáles faltan.

| Entregable                                       | Estado                                                                                                         |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Casos de prueba, HU y trazabilidad en `docs/qa/` | Existen                                                                                                        |
| Registro de bugs y errores                       | Existe; oficial desde el 30 dic, con la actualización del cierre de #68 a #78 en GitHub                        |
| Issues #68 a #78                                 | Creados en GitHub y cerrados como completados el 29 dic; falta la confirmación de QA en el despliegue de `dev` |
| Valoración y evaluación del 26 dic               | Existen                                                                                                        |
| Registro de ejecución de pruebas (25 al 26 dic)  | Existe; oficial desde el 30 dic con nombre nuevo y explicación inicial                                         |
| Plan de pruebas                                  | Este documento, oficial (versión 1.0)                                                                          |
| Criterios de salida                              | Borrador, pendiente de la respuesta de Esteban                                                                 |
| Informe de cierre                                | Todavía no existe                                                                                              |

## 12. Supuestos y preguntas abiertas

Esta sección junta todo lo que todavía no está decidido, para que Jeshua o Esteban lo confirmen. Mientras no se confirme, no se toma como aprobado.

**🔮 Supuestos**

1. La aceptación se registra contra los criterios de las HU, sin una suite aparte.
2. No se prueba un preview si no se sabe qué BD usa.
3. QA propone los criterios de salida y Esteban los aprueba.
4. Los umbrales numéricos se deciden en el borrador de criterios de salida.

**❓ Dependencias / por confirmar con Esteban (PM)**

1. ¿Qué BD usa el preview y cuándo habrá una BD real o estándar?
2. ¿Qué fecha queda para la prueba final y la prueba de carga?
3. Las 10 preguntas de la valoración del 26 dic, en especial D5 (HTTP 200 en producción), `CP-AU-040` y `CP-GA-002`.
4. ¿Se puede integrar Playwright en el CI de GitHub Actions?
5. Los criterios de salida, que Jeshua compartirá con Esteban antes de publicarlos.
