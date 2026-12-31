# 08 · Reportes y evaluaciones

[Volver al índice de QA](../README.md)

Resultados de las pruebas que se ejecutaron. Los casos de prueba (lo que se espera) están en [04 · Casos de prueba](../04-casos-de-prueba/README.md); las pruebas automatizadas que se corrieron están en [`tests/e2e/`](../../../tests/e2e/README.md).

## Resumen ejecutivo (corrida 2, 8 de diciembre de 2026, commit `92e4e3b`)

| Resultado   | Casos                          |
| ----------- | ------------------------------ |
| [PASO]      | 74                             |
| [FALLO]     | 10                             |
| [BLOQUEADO] | 6                              |
| [NO-IMPL]   | 116 (76 del MVP + 40 [FUTURO]) |
| [NO-EJEC]   | 29                             |
| **Total**   | **235**                        |

Aparte, en Playwright: **95 pruebas distintas, 82 pasan y 13 fallan**.

Defecto principal: **D1 [ALTA] / P1**, el límite de intentos no protege los formularios de acceso. Detalle en el reporte.

## Archivos

| Archivo                                                                                                      | Qué tiene                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [reporte-corrida-2.md](reporte-corrida-2.md)                                                                 | Reporte completo: resumen y evaluación, entorno, cómo reproducir, resultados por área, defectos D1 a D11, casos bloqueados y evidencias.                                                                                                                            |
| [matriz-resultados.csv](matriz-resultados.csv)                                                               | Resultado de cada caso (separado por `;`, UTF-8, se abre en Excel). Incluye las corridas 3 (25–26 dic) y 4 (30 dic, PR #90).                                                                                                                                        |
| [evidencias/DESCRIPCION-EVIDENCIAS.md](evidencias/DESCRIPCION-EVIDENCIAS.md)                                 | 28 capturas de pantalla con su descripción accesible.                                                                                                                                                                                                               |
| [REGISTRO-BUGS-ERRORES-BUILDER-PASSPORT.md](REGISTRO-BUGS-ERRORES-BUILDER-PASSPORT.md)                       | Registro de bugs y errores, versión oficial con la actualización del 30 de diciembre de 2026: actualizado con la confirmación del 30 dic sobre el PR #90: 10 bugs corregidos en el PR #90, pendientes de fusión a `dev`; D7 corregido en parte; N4 nuevo y abierto. |
| [REGISTRO-EJECUCION-PRUEBAS-2026-12-25-al-26.md](REGISTRO-EJECUCION-PRUEBAS-2026-12-25-al-26.md)             | Registro de ejecución de pruebas del 25 al 26 de diciembre de 2026: 42 entradas con pasos, resultados y postcondiciones para repetirlas.                                                                                                                            |
| [REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md](REGISTRO-PRUEBAS-CONFIRMACION-2026-12-30.md)                   | Confirmación de los 11 bugs y regresión sobre el PR #90 (`80b4a1c`), 30 dic 2026.                                                                                                                                                                                   |
| [DOCUMENTO-EJECUCION-PRUEBAS-2026-12-26.md](DOCUMENTO-EJECUCION-PRUEBAS-2026-12-26.md)                       | Versión anterior del registro de ejecución, conservada como referencia.                                                                                                                                                                                             |
| [DOCUMENTO-EVALUACION-PRUEBAS-2026-12-26.md](DOCUMENTO-EVALUACION-PRUEBAS-2026-12-26.md)                     | Evaluación de las pruebas del 25 y 26 de diciembre de 2026.                                                                                                                                                                                                         |
| [VALORACION-PRUEBAS-E-HISTORIAS-USUARIO-2026-12-26.md](VALORACION-PRUEBAS-E-HISTORIAS-USUARIO-2026-12-26.md) | Valoración de pruebas e historias de usuario del 26 de diciembre de 2026.                                                                                                                                                                                           |
