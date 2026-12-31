# Términos de QA y pruebas

> Vocabulario de QA (Quality Assurance, aseguramiento de la calidad) que usa el borrador, alineado al glosario del ISTQB (International Software Testing Qualifications Board, junta internacional de certificación en pruebas de software). Cada término trae la definición oficial (en inglés, con traducción de QR, Quality Robot, el asistente de QA de Jeshua), cómo se usa en el Builder Passport, un ejemplo y la fuente. Las palabras que el borrador inventó para su propio uso (por ejemplo "caso en espera") se marcan como **término del borrador**.

**Cómo leer la fuente ISTQB:** cada término lleva el link a su ficha, con el formato `https://glossary.istqb.org/en_US/term/<término>`. La versión consultada es la del 5-dic-2026.

Volver al índice: [índice del glosario](README.md)

---

## Fundamentos

### Calidad

- **Definición (ISTQB, "quality"):** grado en que un producto de trabajo cumple los requisitos explícitos e implícitos.
- **Cómo aplica en ZEEK:** los requisitos explícitos están en `docs/PLAN.md`; los implícitos (por ejemplo, que la bio no ejecute código) el borrador los marca como "práctica de QA, no escrita en el plan".

> **Ejemplo:** RNF-PF-06 (texto escapado en la bio) es un requisito implícito: el plan no lo escribe, pero cualquier persona espera que su perfil no sea peligroso.

- **Fuente:** https://glossary.istqb.org/en_US/term/quality; Borrador §2.2.
- **Relacionados:** [Requisito](#requisito), [Aseguramiento de la calidad](#aseguramiento-de-la-calidad)

### Prueba

- **Definición (ISTQB, "testing"):** proceso dentro del ciclo de vida del desarrollo que evalúa la calidad de un componente o sistema y de los productos de trabajo relacionados.
- **Cómo aplica en ZEEK:** no es solo "darle clic": incluye leer el plan, escribir casos (#36), automatizar (#37 a #39), medir carga (#40) y la prueba final (#41).

> **Ejemplo:** revisar que `.env.example` no tenga claves reales (CP-AU-031) también es una prueba, aunque no se ejecute la aplicación.

- **Fuente:** https://glossary.istqb.org/en_US/term/testing.
- **Relacionados:** [Prueba estática](#prueba-estática), [Ejecución de prueba](#ejecución-de-prueba)

### Aseguramiento de la calidad

- **Definición (ISTQB, "quality assurance"):** actividades enfocadas en dar confianza de que se cumplirán los requisitos de calidad. Mira el **proceso**.
- **Cómo aplica en ZEEK:** proponer criterios de salida, la convención de IDs y la "Definición de terminado" son trabajo de aseguramiento.

> **Ejemplo:** acordar con Esteban que todo bug lleve la etiqueta `bug` y pasos para reproducirlo es aseguramiento de la calidad.

- **Fuente:** https://glossary.istqb.org/en_US/term/quality-assurance.
- **Relacionados:** [Control de calidad](#control-de-calidad), [Gestión y proceso de QA](abreviaturas-y-siglas.md#gestión-y-proceso-de-qa)

### Control de calidad

- **Definición (ISTQB, "quality control"):** actividades diseñadas para evaluar la calidad de un componente o sistema. Mira el **producto**.
- **Cómo aplica en ZEEK:** ejecutar los 158 casos del MVP (Minimum Viable Product, producto mínimo viable) y reportar fallos es control de calidad.

> **Ejemplo:** probar que un equipo de 7 se rechaza es control de calidad.

- **Fuente:** https://glossary.istqb.org/en_US/term/quality-control.
- **Relacionados:** [Aseguramiento de la calidad](#aseguramiento-de-la-calidad)

---

## Requisitos, historias y criterios

### Requisito

- **Definición (ISTQB, "requirement"):** disposición que contiene criterios que deben cumplirse.
- **Cómo aplica en ZEEK:** cada regla del plan se vuelve uno o más requisitos con ID (`RF-…`, `RNF-…`). El borrador tiene 80 RF (requisitos funcionales) y 42 RNF (requisitos no funcionales) en el MVP.

> **Ejemplo:** "Un equipo tiene máximo 6 miembros" (PLAN L142) es el requisito `RF-EQ-04`.

- **Fuente:** https://glossary.istqb.org/en_US/term/requirement; Borrador §13.
- **Relacionados:** [Requisito funcional](#requisito-funcional), [Requisito no funcional](#requisito-no-funcional)

### Requisito funcional

- **Definición:** lo que el sistema **hace**. El glosario ISTQB no tiene una ficha propia para esta frase; se usa la definición de "functional testing" (prueba de la idoneidad funcional) y la del resumen de conceptos.
- **Cómo aplica en ZEEK:** prefijo `RF-<área>-nn`.

> **Ejemplo:** `RF-AU-03`: la contraseña tiene mínimo 8 caracteres.

- **Fuente:** https://glossary.istqb.org/en_US/term/functional-testing; Resumen conceptos QA §1; Borrador §0.
- **Relacionados:** [Requisito no funcional](#requisito-no-funcional), [Prueba funcional](#prueba-funcional)

### Requisito no funcional

- **Definición:** **qué tan bien** lo hace el sistema: seguridad, rendimiento, accesibilidad, usabilidad. Igual que el anterior, se apoya en la ficha "non-functional testing".
- **Cómo aplica en ZEEK:** prefijo `RNF-<área>-nn`.

> **Ejemplo:** `RNF-AU-05`: contraste AA (nivel AA de WCAG, Web Content Accessibility Guidelines), campos con etiqueta y navegación con teclado.

- **Fuente:** https://glossary.istqb.org/en_US/term/non-functional-testing; Resumen conceptos QA §1.
- **Relacionados:** [Prueba no funcional](#prueba-no-funcional)

### Historia de usuario

- **Definición (ISTQB, "user story"):** narración corta que describe una necesidad desde la perspectiva del usuario, junto con el beneficio esperado. Formato: "Como <rol>, quiero <acción>, para <beneficio>".
- **Cómo aplica en ZEEK:** prefijo `HU-<área>-nn`; el rol siempre es uno del plan (participante, juez, admin, visitante, invitado).

> **Ejemplo:** HU-PF-01: "Como participante, quiero ver y editar mi perfil, para que mi equipo, los jueces y los patrocinadores sepan quién soy".

- **Fuente:** https://glossary.istqb.org/en_US/term/user-story; Resumen conceptos QA §3; Borrador §2.3.
- **Relacionados:** [Criterios de aceptación](#criterios-de-aceptación), [Roles y usuarios](roles-y-usuarios.md)

### Criterios de aceptación

- **Definición (ISTQB, "acceptance criteria"):** criterios que un producto de trabajo debe cumplir para que los interesados lo acepten.
- **Cómo aplica en ZEEK:** cada HU tiene 3 o más criterios en formato Dado / Cuando / Entonces. Los issues de GitHub también traen su propia lista "Criterios de aceptación" (por ejemplo #36 y #37).

> **Ejemplo:** "**Dado:** escribir una bio de 281 caracteres. **Cuando:** guardo. **Entonces:** el servidor la rechaza" (HU-PF-01).

- **Fuente:** https://glossary.istqb.org/en_US/term/acceptance-criteria; Borrador §2.3; #36.
- **Relacionados:** [Dado Cuando Entonces](#dado-cuando-entonces), [Convención de IDs del borrador](abreviaturas-y-siglas.md#convención-de-ids-del-borrador)

### Dado Cuando Entonces

- **Definición:** estructura de Gherkin (lenguaje de escenarios de Cucumber, del enfoque BDD, Behavior-Driven Development o desarrollo guiado por el comportamiento) para escribir criterios: **Dado** (Given) el punto de partida, **Cuando** (When) una sola acción, **Entonces** (Then) el resultado comprobable; **Y** (And) agrega una línea al paso anterior.
- **Cómo aplica en ZEEK:** todos los criterios de aceptación del borrador la usan; las pruebas de Playwright pueden seguir los mismos pasos.

> **Ejemplo:** Dado que Ana no tiene equipo, Cuando crea "Team Alfa", Entonces queda como `lead` y se genera un código de 8 caracteres.

- **Fuente:** https://cucumber.io/docs/gherkin/reference/; https://glossary.istqb.org/en_US/term/behavior-driven-development; Resumen conceptos QA §5.
- **Relacionados:** [Criterios de aceptación](#criterios-de-aceptación), [Caso de prueba](#caso-de-prueba)

---

## Diseño de casos

### Caso de prueba

- **Definición (ISTQB, "test case"):** conjunto de precondiciones, entradas, acciones (si aplica), resultados esperados y postcondiciones, desarrollado a partir de condiciones de prueba.
- **Cómo aplica en ZEEK:** prefijo `CP-<área>-nnn`. Columnas del borrador: ID, Título, Qué se busca comprobar, Técnica, Nivel, Prioridad, Precondiciones, Pasos, Resultado esperado, Issue. "Resultado real", "estado" y "evidencia" se agregan al ejecutar. Hay 158 casos del MVP y 39 de propuesta futura.

> **Ejemplo:** CP-AU-001 "Registro válido": precondición "correo nuevo, sin sesión"; resultado esperado "cuenta con rol `participant`, perfil con `username` único y `consents` aceptado".

- **Fuente:** https://glossary.istqb.org/en_US/term/test-case; Borrador §0, §1.4, §13.
- **Relacionados:** [Precondición](#precondición), [Resultado esperado](#resultado-esperado), [Datos de prueba](#datos-de-prueba)

### Precondición

- **Definición (ISTQB, "precondition"):** el estado necesario del elemento de prueba y de su entorno antes de ejecutar la prueba.
- **Cómo aplica en ZEEK:** columna "Precondiciones" de cada caso.

> **Ejemplo:** "Admin con sesión; dominio sin conectar" es la precondición de CP-AU-028 ("Copiar link").

- **Fuente:** https://glossary.istqb.org/en_US/term/precondition.
- **Relacionados:** [Postcondición](#postcondición), [Caso de prueba](#caso-de-prueba)

### Postcondición

- **Definición (ISTQB, "postcondition"):** el estado esperado del elemento de prueba y su entorno al terminar la prueba.
- **Cómo aplica en ZEEK:** el borrador no tiene columna propia; se escribe dentro del resultado esperado (por ejemplo, "sin cambios en los datos").

> **Ejemplo:** después de un rechazo en la API (Application Programming Interface, interfaz de programación), la postcondición es "el equipo sigue con 6 miembros".

- **Fuente:** https://glossary.istqb.org/en_US/term/postcondition; Borrador.
- **Relacionados:** [Precondición](#precondición)

### Resultado esperado

- **Definición (ISTQB, "expected result"):** el comportamiento observable que se predice para un elemento de prueba, en condiciones dadas, según su base de prueba.
- **Cómo aplica en ZEEK:** sale del plan. Si el plan no lo define, el caso dice "sin definir" y queda en espera.

> **Ejemplo:** "Rechazada y sin cambios en los datos" es el resultado esperado mientras no se confirme con Esteban el código HTTP (HyperText Transfer Protocol, protocolo de transferencia de hipertexto) exacto.

- **Fuente:** https://glossary.istqb.org/en_US/term/expected-result; Borrador §0.
- **Relacionados:** [Resultado real](#resultado-real), [Caso en espera](#caso-en-espera)

### Resultado real

- **Definición (ISTQB, "actual result"):** el comportamiento que se produce u observa al probar.
- **Cómo aplica en ZEEK:** se anota al ejecutar, junto con estado y evidencia (captura, video o traza de Playwright).

> **Ejemplo:** resultado esperado "404"; resultado real "se ve el panel de admin" → el caso falla y se abre un issue con la etiqueta `bug`.

- **Fuente:** https://glossary.istqb.org/en_US/term/actual-result; Borrador encabezado.
- **Relacionados:** [Reporte de defecto](#reporte-de-defecto), [Trace Viewer](terminos-tecnicos-del-stack.md#trace-viewer)

### Datos de prueba

- **Definición (ISTQB, "test data"):** datos necesarios para ejecutar las pruebas.
- **Cómo aplica en ZEEK:** cuentas ficticias (Ana, Beto, Carla), equipos ("Team Alfa"), textos de 280 y 281 caracteres, archivos de 2 MB (megabytes). Nunca datos reales de participantes en un preview ni en un reporte.

> **Ejemplo:** una bio de exactamente 281 caracteres es un dato de prueba preparado para el valor límite.

- **Fuente:** https://glossary.istqb.org/en_US/term/test-data; AGENTS.md ("Nunca pongas … datos personales de participantes").
- **Relacionados:** [Datos de prueba sugeridos (personas ficticias)](roles-y-usuarios.md#datos-de-prueba-sugeridos-personas-ficticias)

### Juego de pruebas

- **Definición (ISTQB, "test suite"):** conjunto de scripts o procedimientos de prueba que se ejecutan en una corrida.
- **Cómo aplica en ZEEK:** cada issue E2E (End to End, de punta a punta) agrupa un juego: #37 (registro, login y perfil), #38 (equipos), #39 (proyectos, cierre y jueces).

> **Ejemplo:** "correr el juego de #38" = correr todos los archivos de Playwright de equipos.

- **Fuente:** https://glossary.istqb.org/en_US/term/test-suite; #37–#39.
- **Relacionados:** [Script de prueba](#script-de-prueba), [Corrida de prueba](#corrida-de-prueba)

### Script de prueba

- **Definición (ISTQB, "test script"):** secuencia de instrucciones para ejecutar una prueba.
- **Cómo aplica en ZEEK:** en este proyecto, un archivo de Playwright (TypeScript) que reproduce los pasos de un caso.

> **Ejemplo:** el script de CP-AU-015 abre `/admin` con la sesión de Ana y comprueba que ve 404.

- **Fuente:** https://glossary.istqb.org/en_US/term/test-script.
- **Relacionados:** [Playwright](terminos-tecnicos-del-stack.md#playwright)

### Caso en espera

- **Término del borrador.** Caso cuyo resultado esperado depende de una pregunta abierta; dice "sin definir" y no se puede dar por pasado ni fallado hasta que Esteban responda.

> **Ejemplo:** CP-CI-004 y CP-CI-005 (los bordes del cierre) esperan que Esteban confirme: ¿en el instante exacto de `submissions_close_at` todavía se puede editar?

- **Fuente:** Borrador §0 ("Casos en espera").
- **Relacionados:** [Resultado esperado](#resultado-esperado), [Términos desconocidos o por confirmar](terminos-por-confirmar.md)

---

## Técnicas de diseño

### Técnica de prueba

- **Definición (ISTQB, "test technique"):** procedimiento para definir condiciones de prueba, diseñar casos y especificar datos de prueba.
- **Cómo aplica en ZEEK:** columna "Técnica" del borrador. Las que usa: partición de equivalencia, valores límite, tabla de decisión, transición de estados, casos negativos o de seguridad, concurrencia, idempotencia, inspección y prueba exploratoria.

> **Ejemplo:** "Valores límite (281) + negativo" en un caso de la bio combina dos técnicas.

- **Fuente:** https://glossary.istqb.org/en_US/term/test-technique; Borrador §0 ("Técnicas").

### Partición de equivalencia

- **Definición (ISTQB, "equivalence partitioning"):** técnica de caja negra en la que se divide el dominio de valores en particiones (grupos que el sistema debe tratar igual) y se prueba un representante de cada una.
- **Cómo aplica en ZEEK:** en el borrador aparece como "Equivalencia (válido)", "Equivalencia (inválido)", "(sin sesión)", "(antes del cierre)", etc.

> **Ejemplo:** para el rol en `/admin` hay tres particiones: participante, juez y admin; basta un representante de cada una.

- **Fuente:** https://glossary.istqb.org/en_US/term/equivalence-partitioning; https://glossary.istqb.org/en_US/term/equivalence-partition; Repaso §6.
- **Relacionados:** [Análisis de valores límite](#análisis-de-valores-límite)

### Análisis de valores límite

- **Definición (ISTQB, "boundary value analysis"):** técnica de caja negra en la que las condiciones de prueba son los valores límite (el mínimo o el máximo de una partición ordenada).
- **Cómo aplica en ZEEK:** de 2 valores = el límite y su vecino de afuera; de 3 valores = vecino de afuera, límite y vecino de adentro. #36 pide expresamente "equipo de 2, equipo de 7, editar después del cierre".

> **Ejemplo:** equipos de 3 a 6 → se prueban 2 y 3, y 6 y 7; no hace falta 1 ni 8 porque están en la misma partición inválida.

- **Fuente:** https://glossary.istqb.org/en_US/term/boundary-value-analysis; https://glossary.istqb.org/en_US/term/boundary-value; Resumen conceptos QA §6; #36.
- **Relacionados:** [Partición de equivalencia](#partición-de-equivalencia)

### Tabla de decisión

- **Definición (ISTQB, "decision table testing"):** técnica de caja negra en la que las condiciones de prueba son las combinaciones de condiciones y las acciones resultantes de una tabla de decisión.
- **Cómo aplica en ZEEK:** reglas = valores de la condición 1 × valores de la condición 2 × …; si son de sí o no, 2ⁿ reglas. El borrador usa "rol × ruta", "rol × estado del proyecto", "consentimiento sí/no × filtro", etc.

> **Ejemplo:** 3 roles × 2 momentos (antes y después del cierre) = 6 reglas para ver `/proyectos/[id]`.

- **Fuente:** https://glossary.istqb.org/en_US/term/decision-table-testing; Resumen conceptos QA §7.
- **Relacionados:** [Matriz de acceso por ruta](roles-y-usuarios.md#matriz-de-acceso-por-ruta)

### Transición de estados

- **Definición (ISTQB, "state transition testing"):** técnica de caja negra en la que las condiciones de prueba son transiciones entre estados o secuencias de ellas.
- **Cómo aplica en ZEEK:** estados del plan: proyecto `draft` ⇄ `submitted`; evento `upcoming` → `open` → `closed`; consentimiento aceptado ⇄ retirado; sesión iniciada ⇄ cerrada.

> **Ejemplo:** proyecto `submitted` con 3 miembros → sale uno → vuelve a `draft` (PLAN L147); con 4 → sale uno → sigue `submitted`.

- **Fuente:** https://glossary.istqb.org/en_US/term/state-transition-testing; Borrador §3–§5.
- **Relacionados:** [Borrador](terminos-proyecto-zeek.md#borrador), [Estado del evento](terminos-proyecto-zeek.md#estado-del-evento)

### Técnica basada en la experiencia

- **Definición (ISTQB, "experience-based test technique"):** técnica basada en la experiencia, el conocimiento y la intuición de quien prueba. Incluye la adivinación de errores ("error guessing": condiciones basadas en fallos que ya se conocen).
- **Cómo aplica en ZEEK:** los casos de seguridad (inyección de fórmulas, `javascript:` en un link, un PDF (Portable Document Format, formato de documento portátil) renombrado a `.jpg`) salen de errores típicos de aplicaciones web.

> **Ejemplo:** escribir `=1+1` como nombre de equipo para ver si el CSV (Comma-Separated Values, valores separados por comas) lo convierte en fórmula en Excel.

- **Fuente:** https://glossary.istqb.org/en_US/term/experience-based-test-technique; https://glossary.istqb.org/en_US/term/error-guessing.
- **Relacionados:** [Prueba exploratoria](#prueba-exploratoria), [Prueba de seguridad](#prueba-de-seguridad)

### Prueba exploratoria

- **Definición (ISTQB, "exploratory testing"):** enfoque en el que las pruebas se diseñan y ejecutan sobre la marcha, según el conocimiento de quien prueba, lo que va explorando y los resultados anteriores.
- **Cómo aplica en ZEEK:** el borrador la combina con inspección para accesibilidad y uso en celular ("Inspección + exploratoria").

> **Ejemplo:** recorrer `/registro` solo con el teclado a 360 px y anotar todo lo raro (CP-AU-030).

- **Fuente:** https://glossary.istqb.org/en_US/term/exploratory-testing.
- **Relacionados:** [Inspección](#inspección), [Accesibilidad](#accesibilidad)

### Prueba negativa

- **Definición (ISTQB, "negative testing"):** tipo de prueba en que el sistema se usa de una forma en que no está pensado usarse.
- **Cómo aplica en ZEEK:** es la técnica más usada del borrador ("Negativo", "Negativo / seguridad", "Negativo / privacidad"). Casi siempre se repite en la API para comprobar que el servidor rechaza aunque la pantalla esconda el botón.

> **Ejemplo:** mandar directo al servidor una solicitud para unirse a un equipo lleno (6 miembros) y comprobar el rechazo.

- **Fuente:** https://glossary.istqb.org/en_US/term/negative-testing; PLAN L30 (reglas en el servidor).
- **Relacionados:** [Prueba de seguridad](#prueba-de-seguridad), [Prueba de API](#prueba-de-api)

### Prueba de concurrencia

- **Definición (ISTQB, "concurrency testing"):** prueba para evaluar si un sistema con concurrencia (cosas que pasan al mismo tiempo) se comporta como se especificó.
- **Cómo aplica en ZEEK:** dos solicitudes simultáneas no deben romper una regla de unicidad o de cupo.

> **Ejemplo:** CP-PF-005: dos registros al mismo tiempo con el mismo `username`; solo uno debe tener éxito.

- **Fuente:** https://glossary.istqb.org/en_US/term/concurrency-testing; Borrador RNF-EQ-02.
- **Relacionados:** [Prueba negativa](#prueba-negativa)

### Idempotencia

- **Definición:** una operación es idempotente si hacerla una vez o varias veces deja el mismo resultado. No es término del glosario ISTQB; la definición es de MDN (Mozilla Developer Network).
- **Cómo aplica en ZEEK:** los scripts `pnpm seed:admin`, `pnpm db:seed` y el de criterios deben poder correrse dos veces sin duplicar datos. El README dice que `pnpm db:seed` es idempotente.

> **Ejemplo:** CP-JZ-016 corre el script de criterios dos veces y espera exactamente 5 criterios, no 10.

- **Fuente:** https://developer.mozilla.org/en-US/docs/Glossary/Idempotent; README.md ("Scripts"); Borrador CP-AU-027, CP-JZ-016.
- **Relacionados:** [Script de seed](terminos-tecnicos-del-stack.md#script-de-seed)

---

## Niveles y tipos de prueba

### Nivel de prueba

- **Definición (ISTQB, "test level"):** una instancia concreta del proceso de pruebas (componente, integración, sistema, aceptación).
- **Cómo aplica en ZEEK:** el borrador usa "Nivel" para la **capa** donde se ejecuta el caso: `UI E2E` (navegador), `API` (solicitud directa al servidor), `UI E2E y API`, `API (script)` y "Revisión (sin UI ni API)" (UI: User Interface, interfaz de usuario). No es exactamente el nivel ISTQB; es una simplificación del borrador.

> **Ejemplo:** CP-AU-031 (sin claves en el repo) es "Revisión": no se ejecuta la aplicación.

- **Fuente:** https://glossary.istqb.org/en_US/term/test-level; Borrador §0 ("Niveles").
- **Relacionados:** [Prueba de punta a punta](#prueba-de-punta-a-punta), [Prueba de API](#prueba-de-api), [Prueba unitaria](#prueba-unitaria)

### Prueba unitaria

- **Definición (ISTQB, "unit testing" / "component testing"):** nivel que evalúa la parte más pequeña de código que se puede probar aislada.
- **Cómo aplica en ZEEK:** las escribe el equipo de desarrollo con Vitest (`pnpm test`); QA las usa solo como referencia.

> **Ejemplo:** `tests/teams/service.test.ts` prueba la regla de un equipo por evento sin abrir el navegador.

- **Fuente:** https://glossary.istqb.org/en_US/term/unit-testing; PLAN L86; README.md ("Pruebas").
- **Relacionados:** [Vitest](terminos-tecnicos-del-stack.md#vitest)

### Prueba de integración

- **Definición (ISTQB, "integration testing"):** nivel enfocado en las interacciones entre componentes o sistemas.
- **Cómo aplica en ZEEK:** las pruebas de Vitest que usan una base PGlite real con las migraciones de `drizzle/` prueban la integración entre la lógica y la base de datos.

> **Ejemplo:** comprobar que la restricción "una persona, un equipo por evento" la aplica la base, no solo el código.

- **Fuente:** https://glossary.istqb.org/en_US/term/integration-testing; README.md ("Pruebas").
- **Relacionados:** [PGlite](terminos-tecnicos-del-stack.md#pglite)

### Prueba de sistema

- **Definición (ISTQB, "system testing"):** nivel que verifica que el sistema completo cumple los requisitos especificados.
- **Cómo aplica en ZEEK:** la mayoría de los casos del borrador son de sistema, ejecutados sobre el preview.

> **Ejemplo:** probar el flujo de equipos completo en el despliegue de prueba de `dev`.

- **Fuente:** https://glossary.istqb.org/en_US/term/system-testing.
- **Relacionados:** [Prueba de aceptación](#prueba-de-aceptación)

### Prueba de aceptación

- **Definición (ISTQB, "acceptance testing"):** nivel que determina si se acepta el sistema.
- **Cómo aplica en ZEEK:** la prueba final en producción (#41) termina con un reporte "listo o no listo para abrir" que decide Esteban.

> **Ejemplo:** "listo" si no hay defectos críticos abiertos (umbral por definir con Esteban).

- **Fuente:** https://glossary.istqb.org/en_US/term/acceptance-testing; #41.
- **Relacionados:** [Criterios de salida](#criterios-de-salida)

### Prueba de punta a punta

- **Definición (ISTQB, "end-to-end testing"):** tipo de prueba en que los procesos de negocio se prueban de inicio a fin, en condiciones parecidas a producción.
- **Cómo aplica en ZEEK:** nivel `UI E2E` del borrador; se automatiza con Playwright en #37, #38 y #39, y #37 pide Playwright corriendo en el CI (Continuous Integration, integración continua).

> **Ejemplo:** registrarse, crear equipo, unir a 2 personas más, crear y enviar el proyecto, todo en el navegador.

- **Fuente:** https://glossary.istqb.org/en_US/term/end-to-end-testing; PLAN L86, L239; #37.
- **Relacionados:** [Playwright](terminos-tecnicos-del-stack.md#playwright), [Siglas técnicas y web](abreviaturas-y-siglas.md#siglas-técnicas-y-web)

### Prueba de API

- **Definición (ISTQB, "API testing"):** enfoque que envía solicitudes al objeto de prueba usando su interfaz de programación.
- **Cómo aplica en ZEEK:** en este proyecto casi no hay rutas `/api` propias (solo `/api/auth/[...all]` de Better Auth); los cambios de datos pasan por server actions de Next.js. "Solicitud directa al servidor" significa saltarse la pantalla para llamar esa acción o ruta. 🔮 Supuesto de QR: habrá que definir con Diego cómo se hacen esas solicitudes desde Playwright.

> **Ejemplo:** con la sesión de Beto (miembro), llamar directo a la acción "sacar miembro" y comprobar que el servidor la rechaza.

- **Fuente:** https://glossary.istqb.org/en_US/term/api-testing; README.md ("Autenticación", "Rutas y roles"); https://playwright.dev/docs/api-testing.
- **Relacionados:** [Server action](terminos-tecnicos-del-stack.md#server-action), [Cómo se hace una solicitud directa al servidor](terminos-por-confirmar.md#cómo-se-hace-una-solicitud-directa-al-servidor)

### Tipo de prueba

- **Definición (ISTQB, "test type"):** grupo de actividades de prueba con un objetivo específico sobre ciertas características del sistema.
- **Cómo aplica en ZEEK:** funcional, de seguridad, de usabilidad, de accesibilidad, de rendimiento y de carga.

> **Ejemplo:** CP-AU-032 es de tipo rendimiento (carga con k6).

- **Fuente:** https://glossary.istqb.org/en_US/term/test-type.
- **Relacionados:** [Prueba funcional](#prueba-funcional), [Prueba no funcional](#prueba-no-funcional)

### Prueba funcional

- **Definición (ISTQB, "functional testing"):** tipo de prueba para determinar la idoneidad funcional (que haga lo que debe).

> **Ejemplo:** comprobar que el lead puede regenerar el código de invitación.

- **Fuente:** https://glossary.istqb.org/en_US/term/functional-testing.
- **Relacionados:** [Requisito funcional](#requisito-funcional)

### Prueba no funcional

- **Definición (ISTQB, "non-functional testing"):** tipo de prueba para evaluar que el sistema cumple los requisitos no funcionales.

> **Ejemplo:** medir tiempos de respuesta con 150 personas simultáneas (#40).

- **Fuente:** https://glossary.istqb.org/en_US/term/non-functional-testing.
- **Relacionados:** [Requisito no funcional](#requisito-no-funcional), [Prueba de carga](#prueba-de-carga)

### Prueba de seguridad

- **Definición (ISTQB, "security testing"):** tipo de prueba para determinar la seguridad de un componente o sistema.
- **Cómo aplica en ZEEK:** permisos en el servidor, IDOR (Insecure Direct Object Reference, referencia directa insegura a un objeto), texto escapado contra XSS (Cross-Site Scripting, secuencia de comandos en sitios cruzados), inyección de fórmulas en CSV (Comma-Separated Values, valores separados por comas) y que no haya claves en el repositorio.

> **Ejemplo:** un nombre de equipo `=HYPERLINK(...)` no debe convertirse en fórmula al abrir el CSV en Excel.

- **Fuente:** https://glossary.istqb.org/en_US/term/security-testing; https://owasp.org/www-community/attacks/CSV_Injection; https://owasp.org/www-community/attacks/xss/.
- **Relacionados:** [Prueba negativa](#prueba-negativa), [Siglas técnicas y web](abreviaturas-y-siglas.md#siglas-técnicas-y-web)

### Prueba de usabilidad

- **Definición (ISTQB, "usability testing"):** prueba para evaluar en qué grado el sistema lo pueden usar ciertos usuarios con eficacia, eficiencia y satisfacción en un contexto dado.
- **Cómo aplica en ZEEK:** textos en español de Costa Rica con voseo, diseño primero para celular (360 px).

> **Ejemplo:** CP-AU-029 revisa que los mensajes digan "Creá tu cuenta" y no mezclen tuteo.

- **Fuente:** https://glossary.istqb.org/en_US/term/usability-testing; PLAN L31, L173.
- **Relacionados:** [Voseo](terminos-proyecto-zeek.md#voseo)

### Accesibilidad

- **Definición (ISTQB, "accessibility"):** grado en que un sistema puede ser usado por personas con la más amplia variedad de características y capacidades para lograr un objetivo.
- **Cómo aplica en ZEEK:** el plan pide contraste AA (nivel AA de WCAG), todos los campos con etiqueta y navegación con teclado. En GitHub existe la etiqueta `accessibility`.

> **Ejemplo:** cada campo de `/registro` debe tener una etiqueta que un lector de pantalla pueda leer.

- **Fuente:** https://glossary.istqb.org/en_US/term/accessibility; PLAN L216; https://www.w3.org/TR/WCAG22/.
- **Relacionados:** [Siglas técnicas y web](abreviaturas-y-siglas.md#siglas-técnicas-y-web)

### Prueba de rendimiento

- **Definición (ISTQB, "performance testing"):** tipo de prueba para determinar la eficiencia de desempeño del sistema (tiempo de respuesta, uso de recursos, capacidad).

> **Ejemplo:** cuánto tarda `/buscar-equipo` en cargar con 150 personas registradas.

- **Fuente:** https://glossary.istqb.org/en_US/term/performance-testing.
- **Relacionados:** [Prueba de carga](#prueba-de-carga)

### Prueba de carga

- **Definición (ISTQB, "load testing"):** tipo de prueba de rendimiento que evalúa el comportamiento del sistema con distintas cargas, normalmente entre uso bajo, típico y pico.
- **Cómo aplica en ZEEK:** issue #40: k6 simulando 150 personas navegando y registrándose, contra un preview, nunca contra producción con datos reales. Los umbrales de pase o fallo están pendientes de confirmar con Esteban (PM, Project Manager o gerente de proyecto).

> **Ejemplo:** 150 usuarios virtuales de k6 registrándose durante 5 minutos; se anotan tiempos de respuesta y errores (la duración es un ejemplo, no está definida).

- **Fuente:** https://glossary.istqb.org/en_US/term/load-testing; #40; PLAN L11, L256.
- **Relacionados:** [k6](terminos-tecnicos-del-stack.md#k6)

### Prueba de regresión

- **Definición (ISTQB, "regression testing"):** prueba relacionada con cambios para detectar si se introdujeron o aparecieron defectos en partes que no cambiaron.
- **Cómo aplica en ZEEK:** antes de cada PR (pull request, solicitud de cambios) de `dev` hacia `main`, Jeshua prueba el despliegue de `dev` (PLAN L274). Las pruebas de Playwright en el CI sirven como regresión automática.

> **Ejemplo:** el rediseño visual (PR #50) no cambió reglas, pero hay que volver a probar que `/admin` sigue dando 404 a un participante.

- **Fuente:** https://glossary.istqb.org/en_US/term/regression-testing; PLAN L274.
- **Relacionados:** [Prueba de confirmación](#prueba-de-confirmación)

### Prueba de confirmación

- **Definición (ISTQB, "confirmation testing"):** prueba que se hace después de corregir un defecto para confirmar que el fallo no vuelve a ocurrir.

> **Ejemplo:** Diego corrige el bug "se acepta un séptimo miembro"; QA vuelve a correr CP-EQ con 6 → 7 y lo marca como corregido.

- **Fuente:** https://glossary.istqb.org/en_US/term/confirmation-testing.
- **Relacionados:** [Reporte de defecto](#reporte-de-defecto)

### Prueba estática

- **Definición (ISTQB, "static testing"):** enfoque que no ejecuta el elemento de prueba. Incluye la revisión ("review": evaluar la calidad de un producto de trabajo por personas).
- **Cómo aplica en ZEEK:** leer el plan buscando huecos (las 51 preguntas abiertas) es prueba estática.

> **Ejemplo:** descubrir que "cerrar la calificación" no tiene campo en el modelo de datos, sin ejecutar nada.

- **Fuente:** https://glossary.istqb.org/en_US/term/static-testing; https://glossary.istqb.org/en_US/term/review.
- **Relacionados:** [Inspección](#inspección)

### Inspección

- **Definición (ISTQB, "inspection"):** tipo de revisión formal, con roles definidos y mediciones, para encontrar defectos en un producto de trabajo.
- **Cómo aplica en ZEEK:** el borrador usa "Inspección" en un sentido más simple: **revisar con los ojos** pantallas, textos o archivos con una lista (voseo, etiquetas, `.env.example`). No es la inspección formal completa del ISTQB.

> **Ejemplo:** CP-AU-029 inspecciona títulos y botones de `/registro` buscando tuteo.

- **Fuente:** https://glossary.istqb.org/en_US/term/inspection; Borrador §1.4.
- **Relacionados:** [Prueba estática](#prueba-estática), [Prueba exploratoria](#prueba-exploratoria)

### Automatización de pruebas

- **Definición (ISTQB, "test automation"):** convertir actividades de prueba en operaciones automáticas.
- **Cómo aplica en ZEEK:** Playwright para E2E (End to End, de punta a punta), corriendo en el CI. Prioridad: casos de prioridad alta.

> **Ejemplo:** CP-AU-015 (participante en `/admin` ve 404) se automatiza porque es de seguridad y alta prioridad.

- **Fuente:** https://glossary.istqb.org/en_US/term/test-automation; #37; Borrador §13 (próximos pasos).
- **Relacionados:** [Playwright](terminos-tecnicos-del-stack.md#playwright)

---

## Ejecución, defectos y reportes

### Ejecución de prueba

- **Definición (ISTQB, "test execution"):** actividad que corre una prueba y produce resultados reales.

> **Ejemplo:** correr CP-EQ-005 en el preview y anotar el resultado real y la evidencia.

- **Fuente:** https://glossary.istqb.org/en_US/term/test-execution.
- **Relacionados:** [Resultado real](#resultado-real), [Registro de prueba](#registro-de-prueba)

### Corrida de prueba

- **Definición (ISTQB, "test run"):** ejecución de un juego de pruebas sobre una versión específica del objeto de prueba.

> **Ejemplo:** "corrida del 10-dic sobre el preview de `dev` en el commit X": siempre se anota la versión.

- **Fuente:** https://glossary.istqb.org/en_US/term/test-run.
- **Relacionados:** [Juego de pruebas](#juego-de-pruebas)

### Registro de prueba

- **Definición (ISTQB, "test log"):** registro cronológico de los detalles relevantes de la ejecución.
- **Cómo aplica en ZEEK:** carpeta de la bóveda (vault) `03 Documentos/Pruebas realizadas` y, en el repo, la entrada de `docs/avances/`.

> **Ejemplo:** "10-dic 14:05 (hora de Costa Rica), CP-EQ-005, pasó, captura adjunta".

- **Fuente:** https://glossary.istqb.org/en_US/term/test-log.
- **Relacionados:** [Informe de prueba](#informe-de-prueba)

### Evidencia

- **Término del borrador** (no tiene ficha propia en el glosario ISTQB). Prueba de lo que pasó al ejecutar un caso: captura de pantalla, video, traza de Playwright, archivo descargado o mensaje del servidor.
- **Cómo aplica en ZEEK:** es una de las columnas que se agregan al ejecutar ("resultado real", "estado" y "evidencia"). Nunca debe mostrar datos personales reales de participantes.

> **Ejemplo:** para CP-AD-011 la evidencia es el CSV descargado y una captura de Excel con "José Peña" bien escrito.

- **Fuente:** Borrador, encabezado ("Para qué sirve"); AGENTS.md ("Nunca pongas … datos personales").
- **Relacionados:** [Resultado real](#resultado-real), [Trace Viewer](terminos-tecnicos-del-stack.md#trace-viewer)

### Cuenta de prueba

- **Término del proyecto.** Cuenta creada solo para probar. En producción, #41 pide que las cuentas de prueba se "borren o marquen" al terminar; cómo se marcan está pendiente de confirmar con Esteban (PM, gerente de proyecto).

> **Ejemplo:** una cuenta `qa.prueba1@…` creada para la prueba final se borra o se marca el mismo día, para que no salga en la exportación a patrocinadores.

- **Fuente:** #41; Borrador.
- **Relacionados:** [Datos de prueba](#datos-de-prueba), [Producción](terminos-tecnicos-del-stack.md#producción)

### Error

- **Definición (ISTQB, "error"):** acción humana que produce un defecto.

> **Ejemplo:** al decidir si un equipo está lleno, alguien escribe `miembros > 6` en vez de `miembros >= 6`; así el séptimo puede entrar.

- **Fuente:** https://glossary.istqb.org/en_US/term/error.
- **Relacionados:** [Defecto](#defecto), [Fallo](#fallo)

### Defecto

- **Definición (ISTQB, "defect"):** imperfección o deficiencia en un producto de trabajo que no cumple sus requisitos o impide su uso previsto. Coloquialmente, "bug".
- **Cómo aplica en ZEEK:** se reporta como issue de GitHub con la etiqueta `bug`.

> **Ejemplo:** la validación del cupo deja entrar a un séptimo miembro: eso es un defecto en el código.

- **Fuente:** https://glossary.istqb.org/en_US/term/defect; PLAN L239; #37.
- **Relacionados:** [Fallo](#fallo), [Reporte de defecto](#reporte-de-defecto)

### Fallo

- **Definición (ISTQB, "failure"):** evento en que el sistema no cumple sus requisitos mientras se ejecuta.

> **Ejemplo:** durante CP-EQ con 6 → 7, la pantalla muestra "Te uniste al equipo" al séptimo: eso es el fallo que se observa.

- **Fuente:** https://glossary.istqb.org/en_US/term/failure.
- **Relacionados:** [Error](#error), [Defecto](#defecto), [Causa raíz](#causa-raíz)

### Causa raíz

- **Definición (ISTQB, "root cause"):** origen de un defecto que, si se elimina, reduce o elimina ese tipo de defecto.

> **Ejemplo:** si todos los fallos de cupo vienen de validar solo en la pantalla, la causa raíz es "regla no validada en el servidor".

- **Fuente:** https://glossary.istqb.org/en_US/term/root-cause.
- **Relacionados:** [Defecto](#defecto)

### Reporte de defecto

- **Definición (ISTQB, "defect report"):** documentación de la ocurrencia, naturaleza y estado de un defecto.
- **Cómo aplica en ZEEK:** issue con la etiqueta `bug`, título claro, pasos, resultado esperado, resultado real, entorno (preview o producción, navegador, celular o computadora), severidad y evidencia. Nunca datos personales de participantes.

> **Ejemplo:** "Equipos: se acepta un séptimo miembro con el link de invitación" + pasos + captura.

- **Fuente:** https://glossary.istqb.org/en_US/term/defect-report; PLAN L239; AGENTS.md; Repaso §8.
- **Relacionados:** [Severidad](#severidad), [Prioridad](#prioridad)

### Severidad

- **Definición (ISTQB, "severity"):** grado de impacto que un defecto tiene en el desarrollo, las pruebas o la operación del sistema.
- **Cómo aplica en ZEEK:** el plan no define una escala de severidad; habla de "bugs críticos corregidos" para el lanzamiento (PLAN L256). Qué es "crítico" está pendiente de confirmar con Esteban (PM, gerente de proyecto).

> **Ejemplo:** "un participante ve las notas de los jueces" es de severidad alta (privacidad), aunque se arregle rápido.

- **Fuente:** https://glossary.istqb.org/en_US/term/severity; PLAN L256.
- **Relacionados:** [Prioridad](#prioridad)

### Prioridad

- **Definición (ISTQB, "priority"):** nivel de importancia asignado a una tarea según criterios específicos. No es lo mismo que la severidad.
- **Cómo aplica en ZEEK:** prioridad de los casos (propuesta de QA, Esteban confirma): **Alta** = probabilidad × impacto de 6 a 9 (seguridad, datos personales o la entrega del proyecto); **Media** = 3 o 4; **Baja** = 1 o 2; **Futura** = casos de las secciones 9 a 11, fuera del MVP. En GitHub existe además la etiqueta `prioridad-alta`.

> **Ejemplo:** un texto con tuteo es de severidad baja y prioridad baja; un 404 que falla en `/admin` es alta en las dos.

- **Fuente:** https://glossary.istqb.org/en_US/term/priority; Borrador §0 ("Prioridad"); etiquetas de GitHub.
- **Relacionados:** [Riesgo](#riesgo), [Severidad](#severidad)

### Riesgo

- **Definición (ISTQB, "risk"):** factor que podría tener consecuencias negativas en el futuro. Se suele valorar como probabilidad × impacto.
- **Cómo aplica en ZEEK:** la prioridad de los casos se calcula con probabilidad (1 a 3) × impacto (1 a 3), según el borrador.

> **Ejemplo:** exponer correos en el perfil público: probabilidad 2 × impacto 3 = 6 → prioridad alta.

- **Fuente:** https://glossary.istqb.org/en_US/term/risk; Borrador §0.
- **Relacionados:** [Prioridad](#prioridad)

### Cobertura

- **Definición (ISTQB, "coverage"):** grado en que los elementos de cobertura se ejercitan con un juego de pruebas, en porcentaje.
- **Cómo aplica en ZEEK:** #36 pide que **cada regla de negocio** del plan tenga al menos un caso; la matriz de trazabilidad muestra los huecos.

> **Ejemplo:** si las 13 reglas de equipos (PLAN L136–148) tienen caso, la cobertura de reglas de equipos es 100 %.

- **Fuente:** https://glossary.istqb.org/en_US/term/coverage; #36.
- **Relacionados:** [Trazabilidad](#trazabilidad)

### Trazabilidad

- **Definición (ISTQB, "traceability"):** capacidad de establecer relaciones explícitas entre productos de trabajo relacionados.
- **Cómo aplica en ZEEK:** cada sección del borrador tiene una "Matriz de trazabilidad": requisito → historias → casos → hueco. La carpeta `05 Trazabilidad` la ampliará.

> **Ejemplo:** `RF-AU-08` → `HU-AU-06` → `CP-AU-015` a `CP-AU-019`.

- **Fuente:** https://glossary.istqb.org/en_US/term/traceability; Borrador §1.5.
- **Relacionados:** [Cobertura](#cobertura)

### Informe de prueba

- **Definición (ISTQB, "test report", "test progress report" y "test completion report"):** documentación que resume las pruebas y sus resultados. El de avance es periódico; el de finalización evalúa contra los criterios de salida.
- **Cómo aplica en ZEEK:** #41 pide un "reporte corto a Esteban: listo o no listo para abrir" (en la industria se le dice decisión "go / no-go").

> **Ejemplo:** "158 casos: 150 pasaron, 6 fallaron (0 críticos), 2 en espera → recomendación: listo".

- **Fuente:** https://glossary.istqb.org/en_US/term/test-report; https://glossary.istqb.org/en_US/term/test-completion-report; #41; Repaso §9.
- **Relacionados:** [Criterios de salida](#criterios-de-salida)

---

## Planificación

### Plan de pruebas

- **Definición (ISTQB, "test plan"):** documentación que describe los objetivos, medios y calendario de las pruebas.
- **Cómo aplica en ZEEK:** #36 se llama "Plan de casos de prueba" pero pide casos (`docs/qa/casos-de-prueba.md`), no un plan de pruebas completo. La bóveda tiene una carpeta `03 Documentos/Plan de pruebas`.

> **Ejemplo:** un plan de pruebas diría "QA completo el 10-dic, prueba de carga antes del 15-dic, en un preview".

- **Fuente:** https://glossary.istqb.org/en_US/term/test-plan; #36; PLAN L255–256.
- **Relacionados:** [Estrategia de prueba](#estrategia-de-prueba)

### Estrategia de prueba

- **Definición (ISTQB, "test strategy"):** descripción de cómo hacer las pruebas para lograr sus objetivos en unas circunstancias dadas.

> **Ejemplo:** "todas las reglas se prueban también en el servidor; lo de alta prioridad se automatiza; nada destructivo en producción".

- **Fuente:** https://glossary.istqb.org/en_US/term/test-strategy; Repaso §5.
- **Relacionados:** [Plan de pruebas](#plan-de-pruebas)

### Criterios de entrada

- **Definición (ISTQB, "entry criteria"):** condiciones para empezar oficialmente una tarea.

> **Ejemplo:** para empezar #38 (E2E de equipos) hace falta que #12 (lógica) y #18 (pantallas) estén en `dev`.

- **Fuente:** https://glossary.istqb.org/en_US/term/entry-criteria; dependencias de los issues.
- **Relacionados:** [Criterios de salida](#criterios-de-salida)

### Criterios de salida

- **Definición (ISTQB, "exit criteria"):** condiciones para terminar oficialmente una tarea.
- **Cómo aplica en ZEEK:** QA propone y Esteban decide cuándo es "listo" o "no listo"; todavía no hay umbrales: está pendiente de confirmar con Esteban (PM, gerente de proyecto). Para cada tarea de desarrollo, el equivalente es la "Definición de terminado".

> **Ejemplo:** propuesta: "0 defectos críticos abiertos y 100 % de los casos de prioridad alta ejecutados".

- **Fuente:** https://glossary.istqb.org/en_US/term/exit-criteria; Borrador §0; PLAN L296–307.
- **Relacionados:** [Definición de terminado](terminos-proyecto-zeek.md#definición-de-terminado), [Informe de prueba](#informe-de-prueba)

### Entorno de prueba

- **Definición (ISTQB, "test environment"):** entorno con hardware, herramientas y otros elementos necesarios para probar.
- **Cómo aplica en ZEEK:** local (PGlite en `.data/pglite`), el despliegue de prueba (preview) de `dev` en Vercel y producción (`main`). Las fechas simuladas y la carga solo en preview.

> **Ejemplo:** nunca se cambia `submissions_close_at` en producción para probar el cierre.

- **Fuente:** https://glossary.istqb.org/en_US/term/test-environment; README.md; Borrador §0 ("Fechas simuladas").
- **Relacionados:** [Despliegue de prueba](terminos-tecnicos-del-stack.md#despliegue-de-prueba)
