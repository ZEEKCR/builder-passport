# Riesgo y prioridad

[Volver al índice de trazabilidad](README.md)

La prioridad de cada caso sale de **riesgo = impacto × probabilidad**, cada uno de 1 a 3:

| Puntaje | Prioridad  | Cuándo                                                     |
| ------- | ---------- | ---------------------------------------------------------- |
| 6 a 9   | `[ALTA]`   | Seguridad, datos personales o la entrega del proyecto      |
| 3 o 4   | `[MEDIA]`  | Función importante con alternativa o arreglo rápido        |
| 1 o 2   | `[BAJA]`   | Detalle visual o de texto                                  |
| -       | `[FUTURO]` | Propuesta futura, sin prioridad hasta que entre al alcance |

## Casos de prueba por área y prioridad

| Área        | [ALTA] | [MEDIA] | [BAJA] | [FUTURO] | Total   |
| ----------- | ------ | ------- | ------ | -------- | ------- |
| AU          | 16     | 18      | 4      | 0        | 38      |
| PF          | 7      | 12      | 5      | 0        | 24      |
| EQ          | 8      | 18      | 6      | 0        | 32      |
| PR          | 9      | 12      | 0      | 0        | 21      |
| CI          | 13     | 4       | 2      | 0        | 19      |
| JZ          | 9      | 9       | 1      | 0        | 19      |
| GA          | 3      | 5       | 0      | 0        | 8       |
| AD          | 13     | 20      | 1      | 0        | 34      |
| IN, HI y DO | 0      | 0       | 0      | 40       | 40      |
| **Total**   | **78** | **98**  | **19** | **40**   | **235** |

> **Ejemplo:** un caso que toca datos personales (impacto 3) en una función que ya mostró fallas (probabilidad 3) suma 9: `[ALTA]`, se ejecuta primero.
