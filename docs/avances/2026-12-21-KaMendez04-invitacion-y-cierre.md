# Ajustes a invitación y cierre de calificación

- **Fecha:** 2026-12-21
- **Autor:** Katheryn Méndez (`KaMendez04`)
- **Issue:** #32 y #34 (revisión del #62) · **PR:** pendiente

## Qué se hizo

- `/invitacion/[token]`: si hay un error, el nombre ya no se borra (las contraseñas sí se vuelven a escribir). El campo Nombre no tenía estilo por faltarle `type="text"`.
- `/login?invitacion=1` muestra "Invitación aceptada. Entrá con tu correo y contraseña."
- `/admin/proyectos`: "Cerrar calificación" pide confirmación antes de cerrar.

## Archivos y rutas principales

- `src/app/invitacion/[token]/actions.ts` y `accept-form.tsx`, `src/app/login/page.tsx`, `src/app/admin/proyectos/close-scoring-form.tsx`
- `tests/invitations/accept-action.test.ts`

## Decisiones tomadas

- No se agregó "reabrir calificación" porque no está en el plan. La confirmación avisa que no se deshace desde el panel.

## Pendiente o problemas conocidos

- A `/invitacion/[token]/page.tsx` le sigue faltando `await connection()` (error de `Date.now()`). No es parte de este PR.
- `src/app/login/page.tsx` es de Diego: el cambio solo agrega el aviso.
