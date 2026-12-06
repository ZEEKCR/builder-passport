# Panel de admin: equipos y asignación

- **Fecha:** 2026-12-06
- **Autor:** Katheryn Méndez (`KaMendez04`)
- **Issue:** #31 · **PR:** pendiente

## Qué se hizo

- `/admin/equipos` (enlazada desde `/admin`): equipos activos del evento con integrantes (lead primero), cantidad y estado del proyecto.
- "Mover a" en cada integrante y "Asignar a" para quienes buscan equipo y no tienen uno. Solo se ofrecen equipos con cupo.

## Archivos y rutas principales

- `src/lib/admin/teams.ts`, `src/app/admin/equipos/`
- `tests/admin/teams.test.ts`; estilo `.assign-form` en `globals.css`

## Decisiones tomadas

- Se respetan las reglas de #12 con `TEAM_MAX_MEMBERS`, `TeamError` y `syncProjectStatusAfterMembershipChange` de `src/lib/teams/service.ts`, sin modificar ese archivo.
- Al mover a un lead, el rol pasa al miembro más antiguo; si el equipo queda vacío, se archiva. El equipo destino se bloquea en la transacción para no pasarse de 6.
- El estado del proyecto muestra "—" hasta que exista la tabla `projects` (#22).

## Qué necesitan saber los demás

- Después del cierre no se puede mover a nadie: el servidor lo rechaza y la pantalla oculta los formularios.
