# Invitaciones de jueces y exportación de proyectos/notas

- **Fecha:** 2026-12-08
- **Autor:** Diego Díaz (`ddm140207`)
- **Issue:** #32, #35 (apoya #43 y #44) — **PR:** por abrir (rama `Builder-PassportV1.2.0`)

## Qué se hizo

- `/admin/jueces` permite invitar jueces y admins, copiar el link y ver pendientes, aceptadas y vencidas.
- `/invitacion/[token]` crea la cuenta con contraseña o cambia el rol de una cuenta existente.
- Al aceptar como juez se crea su `judge_assignments` del evento.
- Si la persona está en un equipo, la invitación se bloquea con un aviso.
- Exportaciones nuevas en `/admin/exportar`: proyectos y notas de jueces, con el mismo filtro de consentimiento.
- Pruebas de servicio de invitaciones y de las nuevas exportaciones.

## Decisiones tomadas

- Los links vencen a los 7 días y se pueden mandar por WhatsApp mientras el dominio no esté conectado.
- El correo con Resend se intenta, pero un fallo no impide crear la invitación.
- El CSV de proyectos deja la columna "Notas" vacía como plan B para jueces.

## Pendiente o problemas conocidos

- Coordinar revisión con Katheryn (`KaMendez04`), dueña de `invitations`, `/admin` y exportaciones.
- Falta confirmar con ZEEK la lista de correos de jueces (#44).
- En producción hay que cargar los admins con `pnpm seed:admin` (#43).

## Qué necesitan saber los demás

- Los criterios deben existir antes de invitar jueces a calificar.
- Si el correo ya tiene cuenta de participante en un equipo, un admin debe sacarla primero.
