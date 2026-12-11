# 02 · Requisitos

[Volver al índice de QA](../README.md)

Qué debe hacer el Builder Passport, escrito como requisitos verificables. Salen de `docs/PLAN.md` (rama `dev`) y están divididos por área.

## Cómo leer cada requisito

- **ID:** `RF-<área>-nn` (funcional) o `RNF-<área>-nn` (no funcional). Una letra al final (`RF-EQ-01a`) indica que un requisito grande se dividió en partes.
- **Enunciado:** qué debe pasar, en una o dos frases.
- **Tipo, prioridad y alcance:** prioridad `[ALTA]`, `[MEDIA]` o `[BAJA]`; alcance según el plan (por ejemplo, «Obligatorio (15 dic)»).
- **Criterios de aceptación:** ejemplos concretos en formato Dado / Cuando / Entonces.

## Archivos

| Archivo                                            | Área                                    | Requisitos | Funcionales (RF) | No funcionales (RNF) |
| -------------------------------------------------- | --------------------------------------- | ---------- | ---------------- | -------------------- |
| [AU.md](AU.md)                                     | AU · Autenticación y permisos           | 29         | 22               | 7                    |
| [PF.md](PF.md)                                     | PF · Perfiles y consentimiento          | 20         | 14               | 6                    |
| [EQ.md](EQ.md)                                     | EQ · Equipos                            | 24         | 19               | 5                    |
| [PR.md](PR.md)                                     | PR · Proyectos                          | 19         | 13               | 6                    |
| [CI.md](CI.md)                                     | CI · Cierre de envíos                   | 15         | 11               | 4                    |
| [JZ.md](JZ.md)                                     | JZ · Jueces y calificación              | 19         | 14               | 5                    |
| [GA.md](GA.md)                                     | GA · Galería de proyectos               | 9          | 6                | 3                    |
| [AD.md](AD.md)                                     | AD · Panel de admin y exportación       | 23         | 17               | 6                    |
| [propuesta-futura.md](propuesta-futura.md)         | IN, HI y DO · Propuesta futura [FUTURO] | 38         | 25               | 13                   |
| [reglas-transversales.md](reglas-transversales.md) | Reglas que aplican a todas las áreas    | 14 reglas  |                  |                      |

**Total:** 158 requisitos del MVP (producto mínimo viable) y 38 de la propuesta futura `[FUTURO]`.
