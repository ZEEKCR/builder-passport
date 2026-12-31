# QA del Builder Passport

Documentación de control de calidad (QA) del Builder Passport, la plataforma del Builder Challenge de ZEEK. Aquí están los requisitos, las historias de usuario, los casos de prueba, la trazabilidad y los reportes de las pruebas.

## Casos de prueba y pruebas ejecutadas

Son dos cosas distintas:

- **Casos de prueba** ([04-casos-de-prueba](04-casos-de-prueba/README.md)): describen lo que **se espera**. Son la referencia escrita.
- **Pruebas ejecutadas** ([`tests/e2e/`](../../tests/e2e/README.md)): el código de Playwright que abre el navegador y comprueba esos casos. Cada prueba empieza con el ID del caso que cubre (por ejemplo `CP-AU-001`).
- **Resultados** ([08-reportes-y-evaluaciones](08-reportes-y-evaluaciones/README.md)): qué pasó al correr las pruebas, con defectos y evidencias.

## Índice

| Sección                                                              | Qué tiene                                                                                                                                                             |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [01 · Glosario](01-glosario/README.md)                               | 6 archivos, actualizados el 30 dic 2026: términos del proyecto, roles, siglas, QA, stack y términos por confirmar.                                                    |
| [02 · Requisitos](02-requisitos/README.md)                           | Requisitos funcionales y no funcionales por área, reglas transversales y propuesta futura.                                                                            |
| [03 · Historias de usuario](03-historias-de-usuario/README.md)       | Qué necesita cada rol, con su prioridad y criterios de aceptación.                                                                                                    |
| [04 · Casos de prueba](04-casos-de-prueba/README.md)                 | Casos por área, datos de prueba compartidos y tabla en CSV.                                                                                                           |
| [05 · Trazabilidad](05-trazabilidad/README.md)                       | Requisito → historia → caso de prueba → resultado; cobertura y riesgo.                                                                                                |
| [06 · Mejoras](06-mejoras/README.md)                                 | 19 mejoras (M1 a M19) en «Por revisar» e «Implementadas»; 1 implementada (M14, PR #86).                                                                               |
| [07 · Estándares QA](07-estandares-qa/README.md)                     | [Plan de pruebas](07-estandares-qa/PLAN-DE-PRUEBAS-BUILDER-PASSPORT.md) v1.0 · 30 dic 2026.                                                                           |
| [08 · Reportes y evaluaciones](08-reportes-y-evaluaciones/README.md) | Corrida 2, matriz y evidencias; registro de bugs; ejecución 25–26 dic; [confirmación PR #90](08-reportes-y-evaluaciones/REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md). |

## Áreas

| Código     | Área                                                 |
| ---------- | ---------------------------------------------------- |
| AU         | Autenticación y permisos                             |
| PF         | Perfiles y consentimiento                            |
| EQ         | Equipos                                              |
| PR         | Proyectos                                            |
| CI         | Cierre de envíos                                     |
| JZ         | Jueces y calificación                                |
| GA         | Galería de proyectos                                 |
| AD         | Panel de admin y exportación                         |
| IN, HI, DO | Insignias, historial y documentos (propuesta futura) |

## Etiquetas

En lugar de íconos se usan etiquetas de texto:

| Etiqueta      | Significado                                                                                |
| ------------- | ------------------------------------------------------------------------------------------ |
| `[ALTA]`      | Prioridad o severidad alta.                                                                |
| `[MEDIA]`     | Prioridad o severidad media.                                                               |
| `[BAJA]`      | Prioridad o severidad baja.                                                                |
| `[PASO]`      | La prueba se ejecutó y el resultado fue el esperado.                                       |
| `[FALLO]`     | La prueba se ejecutó y el resultado no fue el esperado (defecto).                          |
| `[BLOQUEADO]` | No se pudo ejecutar por una causa externa (falta configuración o falta definir una regla). |
| `[NO-IMPL]`   | La función todavía no existe en la versión probada.                                        |
| `[NO-EJEC]`   | Se puede ejecutar, pero todavía no se ejecutó.                                             |
| `[FUTURO]`    | Propuesta fuera del alcance actual.                                                        |
| `[SUPUESTO]`  | Dato asumido que falta confirmar con el equipo.                                            |

## Cómo navegar

Todos los enlaces son relativos y funcionan en GitHub. Los IDs se pueden buscar en toda la carpeta: `RF-EQ-01a` (requisito), `HU-EQ-01` (historia), `CP-EQ-008` (caso), `D1` (defecto), `M4` (mejora).
