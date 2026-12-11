# Abreviaturas y siglas

[Volver al índice del glosario](README.md)

## Convención de IDs

| Sigla | Significa                                                          | Formato                        | Ejemplo                                          |
| ----- | ------------------------------------------------------------------ | ------------------------------ | ------------------------------------------------ |
| RF    | Requisito funcional                                                | `RF-<área>-nn`                 | `RF-EQ-04`: máximo 6 miembros por equipo         |
| RNF   | Requisito no funcional (seguridad, accesibilidad, rendimiento…)    | `RNF-<área>-nn`                | `RNF-AU-01`: toda regla se valida en el servidor |
| RN    | Regla de negocio transversal (vale para todas las áreas)           | `RN-nn`                        | `RN-01`                                          |
| HU    | Historia de usuario                                                | `HU-<área>-nn`                 | `HU-PR-02`                                       |
| CA    | Criterio de aceptación (Dado / Cuando / Entonces) dentro de una HU | `HU-<área>-nn CA-n`            | `HU-EQ-01 CA-2`                                  |
| CP    | Caso de prueba                                                     | `CP-<área>-nnn` (tres dígitos) | `CP-CI-004`                                      |
| D     | Defecto encontrado en la ejecución                                 | `Dn`                           | `D1`: límite de intentos solo en la API          |
| M     | Posible mejora (no es defecto)                                     | `Mn`                           | `M13`: tamaño del recuadro de la bio             |

Una letra al final del ID (`RF-EQ-01a`, `RF-EQ-01b`) indica que un requisito o historia grande se dividió en partes.

## Prefijos de área

| Prefijo | Área                           | Alcance    |
| ------- | ------------------------------ | ---------- |
| AU      | Autenticación y permisos       | MVP        |
| PF      | Perfiles y consentimiento      | MVP        |
| EQ      | Equipos                        | MVP        |
| PR      | Proyectos                      | MVP        |
| CI      | Cierre de envíos               | MVP        |
| JZ      | Jueces y calificación          | MVP        |
| GA      | Galería de proyectos           | MVP        |
| AD      | Panel de admin y exportación   | MVP        |
| IN      | Insignias                      | `[FUTURO]` |
| HI      | Historial del pasaporte        | `[FUTURO]` |
| DO      | Documentos públicos y privados | `[FUTURO]` |

MVP = producto mínimo viable: lo que entra en el lanzamiento.

## Siglas que significan dos cosas

| Sigla | Dentro de un ID                         | Sola                                                   |
| ----- | --------------------------------------- | ------------------------------------------------------ |
| PR    | Área **Proyectos** (`CP-PR-003`)        | **Pull request** de GitHub («abrir un PR hacia `dev`») |
| CI    | Área **Cierre de envíos** (`CP-CI-004`) | **Integración continua** («el CI de GitHub Actions»)   |

> **Ejemplo:** «CP-CI-004 falló en el CI» quiere decir: el caso 004 del área Cierre falló en la integración continua de GitHub Actions.

## Etiquetas de texto

Las etiquetas que se usan en lugar de íconos están en el [índice de QA](../README.md#etiquetas).
