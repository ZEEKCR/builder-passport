# 04 · Casos de prueba

[Volver al índice de QA](../README.md)

Un **caso de prueba** (CP) describe lo que **se espera** que pase: precondiciones, datos, pasos y resultado esperado. No dice si pasó o falló.

- Lo que se **ejecutó** de verdad (las pruebas automatizadas) está en [`tests/e2e/`](../../../tests/e2e/README.md).
- Los **resultados** de cada caso están en [05 · Trazabilidad](../05-trazabilidad/README.md) y en [08 · Reportes y evaluaciones](../08-reportes-y-evaluaciones/README.md).

## Cómo leer cada caso

- **ID:** `CP-<área>-nnn`, por ejemplo `CP-EQ-008`.
- **Verifica:** la historia y el criterio de aceptación que comprueba (`HU-EQ-01 CA-2`) y los requisitos relacionados.
- **Técnica, tipo y nivel:** cómo se diseñó (valores límite, casos de uso…), si es funcional, negativo o de seguridad, y en qué nivel se prueba.
- **Prioridad:** `[ALTA]`, `[MEDIA]`, `[BAJA]` o `[FUTURO]`.
- **Precondiciones, datos, pasos y resultado esperado.**
- **Automatizable:** si se puede convertir en prueba automática.

## Archivos

| Archivo                                    | Área                                    | Casos |
| ------------------------------------------ | --------------------------------------- | ----- |
| [AU.md](AU.md)                             | AU · Autenticación y permisos           | 38    |
| [PF.md](PF.md)                             | PF · Perfiles y consentimiento          | 24    |
| [EQ.md](EQ.md)                             | EQ · Equipos                            | 32    |
| [PR.md](PR.md)                             | PR · Proyectos                          | 21    |
| [CI.md](CI.md)                             | CI · Cierre de envíos                   | 19    |
| [JZ.md](JZ.md)                             | JZ · Jueces y calificación              | 19    |
| [GA.md](GA.md)                             | GA · Galería de proyectos               | 8     |
| [AD.md](AD.md)                             | AD · Panel de admin y exportación       | 34    |
| [propuesta-futura.md](propuesta-futura.md) | IN, HI y DO · Propuesta futura [FUTURO] | 40    |

**Total:** 195 casos del MVP y 40 de la propuesta futura `[FUTURO]`.

## Archivos de apoyo

- [datos-de-prueba-compartidos.md](datos-de-prueba-compartidos.md): personas, equipos y datos ficticios que usan los casos.
- [tabla-casos-de-prueba.csv](tabla-casos-de-prueba.csv): todos los casos en una tabla (separada por `;`, UTF-8) para abrir en Excel.
