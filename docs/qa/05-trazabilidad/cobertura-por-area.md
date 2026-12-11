# Cobertura por área

[Volver al índice de trazabilidad](README.md)

Un requisito está **cubierto** si al menos un caso de prueba lo comprueba.

## Requisitos con caso de prueba

| Área                                          | Requisitos | Cubiertos | Sin caso | % cubierto |
| --------------------------------------------- | ---------- | --------- | -------- | ---------- |
| [AU](AU.md)                                   | 29         | 29        | 0        | 100 %      |
| [PF](PF.md)                                   | 20         | 20        | 0        | 100 %      |
| [EQ](EQ.md)                                   | 24         | 24        | 0        | 100 %      |
| [PR](PR.md)                                   | 19         | 18        | 1        | 95 %       |
| [CI](CI.md)                                   | 15         | 15        | 0        | 100 %      |
| [JZ](JZ.md)                                   | 19         | 19        | 0        | 100 %      |
| [GA](GA.md)                                   | 9          | 9         | 0        | 100 %      |
| [AD](AD.md)                                   | 23         | 23        | 0        | 100 %      |
| **Total MVP**                                 | **158**    | **157**   | **1**    | **99 %**   |
| [IN, HI y DO](propuesta-futura.md) `[FUTURO]` | 38         | 38        | 0        | 100 %      |

## Resultado de los casos por área (corrida 2)

| Área                 | Casos   | [PASO] | [FALLO] | [BLOQUEADO] | [NO-EJEC] | [NO-IMPL] |
| -------------------- | ------- | ------ | ------- | ----------- | --------- | --------- |
| AU                   | 38      | 15     | 6       | 2           | 7         | 8         |
| PF                   | 24      | 16     | 1       | 3           | 4         | 0         |
| EQ                   | 32      | 20     | 2       | 0           | 7         | 3         |
| PR                   | 21      | 0      | 0       | 0           | 0         | 21        |
| CI                   | 19      | 4      | 1       | 0           | 5         | 9         |
| JZ                   | 19      | 0      | 0       | 0           | 0         | 19        |
| GA                   | 8       | 0      | 0       | 0           | 0         | 8         |
| AD                   | 34      | 19     | 0       | 1           | 6         | 8         |
| IN, HI y DO [FUTURO] | 40      | 0      | 0       | 0           | 0         | 40        |
| **Total**            | **235** | **74** | **10**  | **6**       | **29**    | **116**   |

Los 40 casos `[FUTURO]` cuentan como `[NO-IMPL]`: pertenecen a la propuesta futura y no se construyeron. El detalle de la corrida está en [08 · Reportes y evaluaciones](../08-reportes-y-evaluaciones/README.md).
