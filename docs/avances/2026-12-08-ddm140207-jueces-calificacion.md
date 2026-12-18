# Jueces, calificación y promedios

- **Fecha:** 2026-12-08
- **Autor:** Diego Díaz (`ddm140207`)
- **Issue:** #27, #28, #34 — **PR:** por abrir (rama `Builder-PassportV1.2.0`)

## Qué se hizo

- `/jueces` lista solo proyectos `submitted` del evento asignado e indica cuántos criterios faltan por calificar.
- `/jueces/[projectId]` permite nota de 1 a 5 por criterio y comentario opcional.
- El juez solo ve sus propias notas y puede cambiarlas hasta que un admin cierre la calificación.
- `/admin/proyectos` muestra estado, integrantes, promedio general, cantidad de jueces y promedio por criterio.
- Botón para cerrar la calificación del evento.
- Pruebas de permisos, validación de notas, promedios y cierre en `tests/judging/service.test.ts`.

## Decisiones tomadas

- La calificación se cierra con `events.scoring_closed_at`.
- `getProjectAverages` y `getProjectCriteriaAverages` calculan todo en SQL.
- El listado de jueces marca quién está asignado al evento (`listJudgesForEvent`).

## Pendiente o problemas conocidos

- Coordinar revisión con José Julián (`josejulian1604`), dueño de la lógica de jueces.
- Falta probar el flujo completo con datos reales en producción.

## Qué necesitan saber los demás

- Un juez sin `judge_assignments` no ve proyectos, aunque tenga rol `judge`.
- Solo un admin puede asignar jueces y cerrar la calificación.
