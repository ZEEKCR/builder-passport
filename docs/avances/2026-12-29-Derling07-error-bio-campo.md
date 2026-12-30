# Error de bio larga junto al campo Bio

- **Fecha:** 2026-12-29
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #76 · **PR:** pendiente

## Qué se hizo

- `src/app/perfil/actions.ts`: cuando falla la validación del esquema (por ejemplo, bio de más de 280 caracteres), el error ahora vuelve en `fieldErrors` del campo correspondiente, en vez de solo arriba del formulario.

## Archivos y rutas principales

- `src/app/perfil/actions.ts`

## Decisiones tomadas

- El formulario ya muestra `fieldErrors` junto a cada campo y enfoca el primero con error, así que no hizo falta cambiar la interfaz.
- El mensaje general pasa a «Revisá los campos marcados.», igual que cuando fallan las otras validaciones del perfil.

## Pendiente o problemas conocidos

- El texto del esquema dice «Máximo 280 caracteres.»; el de `bioError()` dice «La bio no puede pasar de 280 caracteres.». No se unificó.

## Qué necesitan saber los demás

- Va sobre `feature/proyectos-jueces` (PR #64), para la entrega del 1 de enero de 2027.
