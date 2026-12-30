# Correo duplicado en registro: mensaje en español junto al campo

- **Fecha:** 2026-12-29
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #70 · **PR:** pendiente

## Qué se hizo

- `src/app/actions/auth.ts`: `authErrorMessage` traduce también el código `USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL` de Better Auth, que antes caía en el mensaje en inglés.
- Si el registro falla por correo duplicado, el error vuelve además como `fieldErrors.email`, así el asistente vuelve al paso del correo y lo muestra junto al campo.

## Archivos y rutas principales

- `src/app/actions/auth.ts`

## Decisiones tomadas

- Se mantiene el texto «Ya existe una cuenta con ese correo. Probá iniciar sesión.», que ya existía para los otros códigos de duplicado.

## Pendiente o problemas conocidos

- QA anotó que el mensaje deja saber qué correos ya tienen cuenta; queda por definir si se acepta.

## Qué necesitan saber los demás

- Va sobre `feature/proyectos-jueces` (PR #64), para la entrega del 1 de enero de 2027.
