# Casos de prueba

Índice del plan de casos de prueba del Builder Passport. El detalle
(precondiciones, datos, pasos y resultado esperado) está en
[04 · Casos de prueba](04-casos-de-prueba/README.md).

Cada regla de negocio del plan tiene al menos un caso. Los límites pedidos en
el issue están cubiertos: equipo de 2
([CP-EQ-019](04-casos-de-prueba/EQ.md#cp-eq-019)), el séptimo integrante que no
entra ([CP-EQ-008](04-casos-de-prueba/EQ.md#cp-eq-008)) y editar después del
cierre ([CP-CI-002](04-casos-de-prueba/CI.md#cp-ci-002)).

## Por área

| Área             | Casos                                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------- |
| Registro y login | [AU · Autenticación y permisos](04-casos-de-prueba/AU.md) (`CP-AU-001` registro, `CP-AU-008` login) |
| Perfil           | [PF · Perfiles y consentimiento](04-casos-de-prueba/PF.md)                                          |
| Equipos          | [EQ · Equipos](04-casos-de-prueba/EQ.md)                                                            |
| Proyectos        | [PR · Proyectos](04-casos-de-prueba/PR.md)                                                          |
| Cierre           | [CI · Cierre de envíos](04-casos-de-prueba/CI.md)                                                   |
| Jueces           | [JZ · Jueces y calificación](04-casos-de-prueba/JZ.md)                                              |
| Admin            | [AD · Panel de admin y exportación](04-casos-de-prueba/AD.md)                                       |

También están la [galería](04-casos-de-prueba/GA.md) y la
[propuesta futura](04-casos-de-prueba/propuesta-futura.md). Los datos ficticios
compartidos están en
[datos-de-prueba-compartidos.md](04-casos-de-prueba/datos-de-prueba-compartidos.md)
y la tabla completa en
[tabla-casos-de-prueba.csv](04-casos-de-prueba/tabla-casos-de-prueba.csv).

Las pruebas que ejecutan estos casos están en
[`tests/e2e/`](../../tests/e2e/README.md).
