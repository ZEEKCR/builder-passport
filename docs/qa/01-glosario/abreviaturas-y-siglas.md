# Abreviaturas y siglas

> Todas las siglas que aparecen en el borrador grande de QA (Quality Assurance, aseguramiento de la calidad), en el plan y en esta carpeta. Cada fila tiene: sigla, significado en español, significado original, un ejemplo en ZEEK y la fuente.

Las definiciones de QA siguen el glosario del ISTQB (International Software Testing Qualifications Board, junta internacional de certificación en pruebas de software).

**Regla de escritura para todo el área de trabajo:** la primera vez que una sigla aparece en cada archivo, va seguida de su significado entre paréntesis. Ejemplo: "MVP (Minimum Viable Product, producto mínimo viable)".

**Cómo leer las fuentes:** `PLAN L71` = línea 71 de `docs/PLAN.md`; `Borrador §0` = sección 0 del borrador grande.

Volver al índice: [índice del glosario](README.md)

---

## Siglas que significan dos cosas

Leer esto primero: son la fuente más probable de confusión en los documentos.

| Sigla | Significado 1 (en el borrador de QA)                    | Significado 2 (en el plan o el repo)                                         | Cómo evitar la confusión                                                                     |
| ----- | ------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| PR    | Prefijo de área **Proyectos** (`RF-PR-01`, `CP-PR-003`) | **Pull request**, solicitud de cambios en GitHub ("abrir un PR hacia `dev`") | Como prefijo, siempre dentro de un ID con guiones (`CP-PR-003`). Sola, "PR" es pull request. |
| CI    | Prefijo de área **Cierre** (`RF-CI-01`, `CP-CI-004`)    | **Continuous Integration**, integración continua ("el CI de GitHub Actions") | Igual: dentro de un ID es Cierre; sola es integración continua.                              |
| AA    | Nivel **AA** de contraste de las pautas WCAG            | —                                                                            | Escribir siempre "contraste AA (nivel AA de WCAG)".                                          |
| DO    | Prefijo de área **Documentos** (propuesta futura)       | —                                                                            | Solo aparece dentro de IDs (`RF-DO-01`). No confundir con la palabra inglesa "do".           |
| IN    | Prefijo de área **Insignias** (propuesta futura)        | —                                                                            | Solo dentro de IDs (`CP-IN-001`).                                                            |

> **Ejemplo:** "CP-CI-004 falló en el CI" quiere decir: "el caso de prueba 004 del área Cierre falló en la integración continua de GitHub Actions".

---

## Gestión y proceso de QA

| Sigla | Significado en español                                                                                                                                    | Significado original                                | Ejemplo en ZEEK                                                                                                                                  | Fuente                                          |
| ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------- |
| QA    | Aseguramiento de la calidad                                                                                                                               | Quality Assurance                                   | Jeshua es el QA del Builder Passport (`Jeshua130`). En el día a día del proyecto "QA" se usa para el rol y para todas las actividades de prueba. | AGENTS.md ("Equipo"); ISTQB "quality assurance" |
| PM    | Gerente de proyecto                                                                                                                                       | Project Manager                                     | Esteban (`Psybre`) es el PM: decide alcance y responde las preguntas abiertas.                                                                   | AGENTS.md; PLAN L222                            |
| MVP   | Producto mínimo viable                                                                                                                                    | Minimum Viable Product                              | Todo lo obligatorio y comodín del 15-dic-2026: secciones 1 a 8 del borrador, 158 casos.                                                          | Borrador §0 y §13                               |
| ISTQB | Junta Internacional de Certificación en Pruebas de Software (el repaso lo traduce como "Consejo Internacional de Cualificaciones de Pruebas de Software") | International Software Testing Qualifications Board | Las definiciones de [Términos de QA y pruebas](terminos-qa-y-pruebas.md) salen de su glosario oficial.                                           | https://glossary.istqb.org/                     |
| IA    | Inteligencia artificial                                                                                                                                   | Artificial Intelligence (AI)                        | El plan permite usar IA (Cursor, Claude, Copilot) si cada quien entiende lo que sube.                                                            | PLAN L266                                       |

> **Ejemplo:** "QA propone y el PM decide" = Jeshua sugiere los criterios de salida de #41 y Esteban los aprueba.

---

## Convención de IDs del borrador

| Sigla      | Significado en español | Significado original                        | Ejemplo en ZEEK                                                      | Fuente                            |
| ---------- | ---------------------- | ------------------------------------------- | -------------------------------------------------------------------- | --------------------------------- |
| ID         | Identificador          | Identifier                                  | Cada requisito, historia, caso y pregunta tiene un ID único.         | Borrador §0                       |
| RF         | Requisito funcional    | — (sigla en español)                        | `RF-EQ-04`: lo que el sistema hace en Equipos.                       | Borrador §0 ("Convención de IDs") |
| RNF        | Requisito no funcional | — (sigla en español)                        | `RNF-AU-01`: seguridad, toda regla se valida en el servidor.         | Borrador §0 y §1.2                |
| HU         | Historia de usuario    | — (sigla en español; en inglés, user story) | `HU-PR-02`.                                                          | Borrador §0                       |
| CP         | Caso de prueba         | — (sigla en español; en inglés, test case)  | `CP-CI-004`: tres dígitos al final.                                  | Borrador §0                       |
| L + número | Línea del plan         | Line                                        | `PLAN L127` = línea 127 de `docs/PLAN.md` (versión del 24-nov-2026). | Borrador, encabezado              |
| # + número | Issue o PR de GitHub   | Issue / pull request number                 | `#36` = issue "Plan de casos de prueba".                             | GitHub ZEEKCR/builder-passport    |

**Formatos:** `RF-<área>-nn`, `RNF-<área>-nn`, `HU-<área>-nn`, `CP-<área>-nnn` (Borrador §0).

> **Ejemplo:** `CP-EQ-012` se lee "caso de prueba número 12 del área Equipos" y en la matriz de trazabilidad se conecta con `RF-EQ-06` y `HU-EQ-03`.

---

## Prefijos de área

| Prefijo | Área                                  | ¿Dentro del MVP?                                 | Sección del borrador | Ejemplo                                                   |
| ------- | ------------------------------------- | ------------------------------------------------ | -------------------- | --------------------------------------------------------- |
| AU      | Autenticación y permisos              | Sí                                               | §1                   | `CP-AU-019`: un admin abre `/jueces`                      |
| PF      | Perfiles (incluye consentimiento)     | Sí                                               | §2                   | `RF-PF-02`: bio máx. 280                                  |
| EQ      | Equipos                               | Sí                                               | §3                   | `RF-EQ-04`: máximo 6 miembros                             |
| PR      | Proyectos                             | Sí                                               | §4                   | `CP-PR-003`: equipo de 1 o 2 y el borrador                |
| CI      | Cierre (de envíos)                    | Sí                                               | §5                   | `CP-CI-004`: un minuto después del cierre ya no se edita  |
| JZ      | Jueces y calificación                 | Sí                                               | §6                   | `CP-JZ-016`: los 5 criterios oficiales                    |
| GA      | Galería de proyectos (visibilidad)    | Sí                                               | §7                   | `CP-GA-001`: galería antes del cierre                     |
| AD      | Panel de admin y exportación de datos | Sí                                               | §8                   | `CP-AD-011`: CSV (valores separados por comas) con tildes |
| IN      | Insignias                             | ⚠️ No: propuesta futura fuera del alcance actual | §9                   | `CP-IN-001` (prioridad `Futura`)                          |
| HI      | Historial                             | ⚠️ No: propuesta futura fuera del alcance actual | §10                  | `CP-HI-012` (prioridad `Futura`)                          |
| DO      | Documentos públicos y privados        | ⚠️ No: propuesta futura fuera del alcance actual | §11                  | `CP-DO-013` (prioridad `Futura`)                          |

- `EQ`, `PF`, `PR`, `JZ` y `CI` ya existían en el repaso; `AU`, `GA` y `AD` se crearon en el borrador con el mismo estilo de dos letras (Borrador §0).

> **Ejemplo:** un caso nuevo sobre exportar notas de jueces se numera `CP-AD-0nn`, no `CP-JZ`, porque la exportación vive en el panel de admin.

---

## Siglas técnicas y web

| Sigla        | Significado en español                                          | Significado original                 | Ejemplo en ZEEK                                                                                                                                                                               | Fuente                                                                                                                                     |
| ------------ | --------------------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| UI           | Interfaz de usuario                                             | User Interface                       | Nivel `UI E2E`: el caso se hace en el navegador, como una persona.                                                                                                                            | Borrador §0                                                                                                                                |
| E2E          | De punta a punta                                                | End to End                           | Issues #37, #38 y #39 piden pruebas E2E con Playwright.                                                                                                                                       | PLAN L86, L239; ISTQB "end-to-end testing"                                                                                                 |
| API          | Interfaz de programación de aplicaciones                        | Application Programming Interface    | Nivel `API` del borrador: solicitud directa al servidor, sin pasar por la pantalla.                                                                                                           | Borrador §0; ISTQB "API testing"                                                                                                           |
| HTTP         | Protocolo de transferencia de hipertexto                        | HyperText Transfer Protocol          | El 404 que ve un participante en `/admin` es un código HTTP. Los demás códigos están abiertos, pendientes de confirmar con Esteban (PM, gerente de proyecto).                                 | Borrador; https://developer.mozilla.org/es/docs/Web/HTTP/Status                                                                            |
| URL          | Dirección web (localizador uniforme de recursos)                | Uniform Resource Locator             | `repo_url`, `github_url`; la URL de la app sale de `APP_URL`.                                                                                                                                 | PLAN L91, L101, L106                                                                                                                       |
| CSV          | Valores separados por comas                                     | Comma-Separated Values               | `participantes-2026-12-15.csv` desde `/admin/exportar`.                                                                                                                                       | PLAN L200; RFC 4180                                                                                                                        |
| BOM          | Marca de orden de bytes                                         | Byte Order Mark                      | Los CSV llevan BOM para que Excel lea UTF-8 (codificación Unicode de 8 bits) y muestre bien las tildes.                                                                                       | PLAN L200; https://www.unicode.org/faq/utf_bom.html                                                                                        |
| UTF-8        | Formato de transformación Unicode de 8 bits                     | Unicode Transformation Format, 8-bit | Codificación de los CSV.                                                                                                                                                                      | PLAN L200                                                                                                                                  |
| UTC          | Tiempo universal coordinado                                     | Coordinated Universal Time           | El cierre se guarda en UTC: 23:59 de Costa Rica = 05:59 UTC del día siguiente.                                                                                                                | PLAN L92, L103; Borrador                                                                                                                   |
| CI (técnica) | Integración continua                                            | Continuous Integration               | `.github/workflows/ci.yml` corre lint, typecheck, tests, build y gitleaks en cada PR.                                                                                                         | PLAN L303, L327; README.md ("CI")                                                                                                          |
| PR (técnica) | Solicitud de cambios                                            | Pull Request                         | Todo entra a `dev` por PR con `Closes #12`; QA no abre PR reales en este trabajo.                                                                                                             | PLAN L19, L282; AGENTS.md                                                                                                                  |
| ORM          | Mapeo objeto-relacional                                         | Object-Relational Mapping            | Drizzle ORM traduce el código TypeScript a tablas de Postgres.                                                                                                                                | PLAN L80                                                                                                                                   |
| SQL          | Lenguaje de consultas estructurado                              | Structured Query Language            | Las migraciones de Drizzle quedan como archivos `.sql` en `drizzle/`.                                                                                                                         | README.md ("Migraciones")                                                                                                                  |
| CSS          | Hojas de estilo en cascada                                      | Cascading Style Sheets               | Los colores van como variables CSS desde el primer día.                                                                                                                                       | PLAN L212                                                                                                                                  |
| IDOR         | Referencia directa insegura a un objeto                         | Insecure Direct Object Reference     | Pedir `/proyectos/[id de B]` siendo de otro equipo antes del cierre y obtener el proyecto sería un IDOR.                                                                                      | Borrador CP-HI-012, CP-DO-013; https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html |
| XSS          | Secuencia de comandos en sitios cruzados                        | Cross-Site Scripting                 | El borrador prueba escribir `<script>alert(1)</script>` en la bio; debe verse como texto, no ejecutarse. El borrador no usa la sigla, pero el caso es de este tipo.                           | Borrador RNF-PF-06; https://owasp.org/www-community/attacks/xss/                                                                           |
| WCAG         | Pautas de accesibilidad para el contenido web                   | Web Content Accessibility Guidelines | El plan pide contraste AA.                                                                                                                                                                    | PLAN L216; https://www.w3.org/TR/WCAG22/                                                                                                   |
| AA           | Nivel AA (intermedio) de conformidad de WCAG                    | Level AA                             | Texto normal con contraste mínimo 4.5:1 (criterio 1.4.3 de WCAG).                                                                                                                             | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html                                                                          |
| SEO          | Optimización para buscadores                                    | Search Engine Optimization           | El código agregó `robots.ts`, `sitemap.ts` y `docs/SEO.md`; no está en el plan.                                                                                                               | README.md; `docs/SEO.md`                                                                                                                   |
| GEO          | Optimización para motores generativos (asistentes de IA)        | Generative Engine Optimization       | `llms.txt` y JSON-LD (JavaScript Object Notation for Linked Data, datos enlazados en JSON, JavaScript Object Notation) para que los asistentes de IA entiendan la página. No está en el plan. | `docs/SEO.md`; `src/lib/seo/faq.ts`                                                                                                        |
| JSON         | Notación de objetos de JavaScript                               | JavaScript Object Notation           | `issues.json`, `package.json`.                                                                                                                                                                | Repo                                                                                                                                       |
| DSN          | Nombre de la fuente de datos (dirección del proyecto en Sentry) | Data Source Name                     | Variable `SENTRY_DSN`.                                                                                                                                                                        | PLAN L90                                                                                                                                   |
| Node         | Node.js (entorno para correr JavaScript fuera del navegador)    | Node.js                              | El proyecto usa Node 22.                                                                                                                                                                      | PLAN L88                                                                                                                                   |

> **Ejemplo:** "El caso CP-AU-017 es de nivel API" = se manda una solicitud directa al servidor (sin la pantalla) para comprobar que un participante no puede crear una invitación.

---

## Formatos, unidades y fechas

| Sigla      | Significado en español             | Significado original              | Ejemplo en ZEEK                                                  | Fuente             |
| ---------- | ---------------------------------- | --------------------------------- | ---------------------------------------------------------------- | ------------------ |
| MB         | Megabyte                           | Megabyte                          | La foto de perfil puede pesar máximo 2 MB.                       | PLAN L112          |
| JPG        | Formato de imagen con compresión   | Joint Photographic Experts Group  | Formato permitido para la foto.                                  | PLAN L112          |
| PNG        | Formato de imagen sin pérdida      | Portable Network Graphics         | Formato permitido para la foto.                                  | PLAN L112          |
| WebP       | Formato de imagen web de Google    | WebP (nombre propio, no es sigla) | Formato permitido para la foto.                                  | PLAN L112          |
| GIF        | Formato de intercambio de gráficos | Graphics Interchange Format       | Formato **no** permitido: el borrador lo usa como caso negativo. | Borrador §2        |
| PDF        | Formato de documento portátil      | Portable Document Format          | Caso negativo de la foto; propuesta futura de documentos.        | Borrador §2 y §11  |
| CV         | Currículum vitae                   | Curriculum vitae (latín)          | Ejemplo de documento privado en la propuesta futura §11.         | Borrador §11       |
| px         | Píxel                              | Pixel                             | "Funciona en celular (360 px)".                                  | Borrador RNF-AU-06 |
| AAAA-MM-DD | Año, mes y día                     | ISO 8601 (formato de fecha)       | Nombres de archivo de `docs/avances/` y de los CSV.              | PLAN L200, L291    |

> **Ejemplo:** `2026-12-15` en `participantes-2026-12-15.csv` es el 15 de diciembre de 2026 en formato AAAA-MM-DD.

---

## Nombres y siglas del proyecto

| Sigla  | Significado en español            | Significado original    | Ejemplo en ZEEK                                                                                                          | Fuente                     |
| ------ | --------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| IID    | Día de la Innovación y el Impacto | Innovation & Impact Day | "Builder Challenge IID 2026". 🔮 Supuesto: la sigla se deduce del nombre; el plan no la escribe desarrollada como sigla. | PLAN L7, L39               |
| ZEEKCR | Organización de ZEEK en GitHub    | —                       | `ZEEKCR/builder-passport`. 🔮 Supuesto: "CR" = Costa Rica (no está escrito en el plan).                                  | PLAN L13                   |
| pnpm   | Gestor de paquetes de Node        | performant npm          | `pnpm seed:admin`, `pnpm test`.                                                                                          | PLAN L88; https://pnpm.io/ |

> **Ejemplo:** cuando un documento diga "IID 2026", se lee "Innovation & Impact Day 2026".

---

**Relacionados:** [Términos de QA y pruebas](terminos-qa-y-pruebas.md), [Términos técnicos del stack](terminos-tecnicos-del-stack.md), [Términos desconocidos o por confirmar](terminos-por-confirmar.md), [Personas del proyecto](roles-y-usuarios.md#personas-del-proyecto)
