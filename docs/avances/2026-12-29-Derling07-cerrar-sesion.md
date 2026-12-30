# Vuelve el botón «Cerrar sesión» al encabezado

- **Fecha:** 2026-12-29
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #68 · **PR:** pendiente

## Qué se hizo

- `src/components/site-header-client.tsx`: el botón «Cerrar sesión» vuelve a mostrarse cuando los enlaces incluyen `/perfil`, como antes del PR #64. Con eso aparece otra vez para participante, juez y admin.

## Archivos y rutas principales

- `src/components/site-header-client.tsx`

## Decisiones tomadas

- Se restaura la condición anterior (`href === "/perfil"`) en vez de agregar `cta: "ghost"` a los enlaces, porque `site-header.tsx` arma sus propias listas por rol y filtra el ítem «Cerrar sesión». Todos los roles con sesión tienen «Perfil» y los visitantes no.

## Pendiente o problemas conocidos

- Falta que QA repita `CP-AU-008 / CP-AU-011` y pruebe el cierre de sesión como juez y como admin.

## Qué necesitan saber los demás

- Va sobre `feature/proyectos-jueces` (PR #64), para la entrega del 1 de enero de 2027.
