# Aviso de cierre en el link para unirse a un equipo

- **Fecha:** 2026-12-29
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #73 · **PR:** pendiente

## Qué se hizo

- `src/app/equipo/unirse/[codigo]/page.tsx`: si el evento está cerrado, la página muestra «Las entregas ya cerraron. Nadie entra ni sale del equipo.» y no muestra el botón para unirse. En su lugar queda «Volver a mi equipo».

## Archivos y rutas principales

- `src/app/equipo/unirse/[codigo]/page.tsx`

## Decisiones tomadas

- Se usa `eventIsOpen()`, la misma regla que usa `/equipo`, y el mismo texto de aviso que esa pantalla.

## Pendiente o problemas conocidos

- Ninguno conocido.

## Qué necesitan saber los demás

- Va sobre `feature/proyectos-jueces` (PR #64), para la entrega del 1 de enero de 2027. La lógica de cierre es de José Julián; solo cambia la pantalla.
