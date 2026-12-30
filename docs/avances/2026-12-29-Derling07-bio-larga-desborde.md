# Bio larga sin espacios en la tarjeta del pasaporte

- **Fecha:** 2026-12-29
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #77 · **PR:** pendiente

## Qué se hizo

- `src/app/globals.css`: `.passport-bio` ahora tiene `overflow-wrap: anywhere`, así una bio larga escrita sin espacios se parte en varias líneas en vez de salirse de la tarjeta.

## Archivos y rutas principales

- `src/app/globals.css`

## Decisiones tomadas

- Se aplica a la clase compartida, que usan la tarjeta del pasaporte y la vista previa del registro.

## Pendiente o problemas conocidos

- Ninguno conocido.

## Qué necesitan saber los demás

- Va sobre `feature/proyectos-jueces` (PR #64), para la entrega del 1 de enero de 2027.
