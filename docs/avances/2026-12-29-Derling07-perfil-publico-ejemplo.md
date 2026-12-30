# Perfil público sin textos de ejemplo

- **Fecha:** 2026-12-29
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #71 · **PR:** pendiente

## Qué se hizo

- `src/app/u/[username]/page.tsx`: si el participante no tiene bio, ya no se muestra «La bio del participante aparece aquí (máximo 280 caracteres).».
- Solo se muestran los links (GitHub, LinkedIn, Portafolio) que la persona cargó. Antes, los que faltaban aparecían en gris como etiquetas de ejemplo.

## Archivos y rutas principales

- `src/app/u/[username]/page.tsx`

## Decisiones tomadas

- Si no hay bio o no hay links, esa parte simplemente no aparece, en vez de mostrar un texto de reemplazo.

## Pendiente o problemas conocidos

- Ninguno conocido.

## Qué necesitan saber los demás

- Va sobre `feature/proyectos-jueces` (PR #64), para la entrega del 1 de enero de 2027.
