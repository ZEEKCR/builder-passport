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

| Archivo                                                                      | Qué tiene                                                                                                                                |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| [reporte-corrida-2.md](reporte-corrida-2.md)                                 | Reporte completo: resumen y evaluación, entorno, cómo reproducir, resultados por área, defectos D1 a D11, casos bloqueados y evidencias. |
| [matriz-resultados.csv](matriz-resultados.csv)                               | Resultado de cada caso (separado por `;`, UTF-8, se abre en Excel).                                                                      |
| [evidencias/DESCRIPCION-EVIDENCIAS.md](evidencias/DESCRIPCION-EVIDENCIAS.md) | 28 capturas de pantalla con su descripción accesible.                                                                                    |
