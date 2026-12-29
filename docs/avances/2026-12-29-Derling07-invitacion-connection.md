# `await connection()` en la página de invitación

- **Fecha:** 2026-12-29
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #75 · **PR:** pendiente

## Qué se hizo

- `src/app/invitacion/[token]/page.tsx`: se agrega `await connection()` al inicio de `InvitationPage`, igual que en `/u/[username]/page.tsx`.

## Archivos y rutas principales

- `src/app/invitacion/[token]/page.tsx`

## Decisiones tomadas

- Se sigue la corrección que pide el issue #75.

## Pendiente o problemas conocidos

- No se reprodujo en pantalla el error de `Date.now()`; QA tampoco lo vio en las corridas del 25 y 26 de diciembre.

## Qué necesitan saber los demás

- Va sobre `feature/proyectos-jueces` (PR #64), para la entrega del 1 de enero de 2027. La página de invitación es de Katheryn, así que conviene su revisión.
