# Código de equipo pegado con espacios

- **Fecha:** 2026-12-29
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #72 · **PR:** pendiente

## Qué se hizo

- `src/components/forms/team-forms.tsx`: se quitó `maxLength={8}` del campo «Código de invitación» en «Unite con un código».

## Archivos y rutas principales

- `src/components/forms/team-forms.tsx`

## Decisiones tomadas

- El navegador aplicaba `maxLength` antes de quitar los espacios, así que un código pegado con espacios llegaba cortado. El servidor ya normaliza con `normalizeInviteCode()` (quita espacios y pasa a mayúsculas) y rechaza lo que no tenga 8 caracteres, así que la validación sigue en el servidor.

## Pendiente o problemas conocidos

- Ninguno conocido.

## Qué necesitan saber los demás

- Va sobre `feature/proyectos-jueces` (PR #64), para la entrega del 1 de enero de 2027.
