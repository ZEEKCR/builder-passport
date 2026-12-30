# Rediseño frontend V1.1.0

- **Fecha:** 2026-12-04
- **Autor:** Diego Díaz (`ddm140207`)
- **Issue:** #14 · **PR:** #49

## Qué se hizo

- Merge de `design/frontend-redesign` (prototipo HTML/CSS de Derling).
- Sistema visual del prototipo aplicado al app real: tokens, tipografías,
  botones, formularios, tarjetas, listas, chips, alertas y slots.
- Páginas rediseñadas: inicio, registro, login, recuperar, restablecer, perfil,
  perfil público, equipo, unirse, buscar equipo, admin y jueces.
- Modo oscuro con `data-theme` y preferencia en `localStorage`.
- Fuentes y logos locales en `public/fonts/` y `public/brand/`.

## Archivos y rutas principales

- `src/app/globals.css` (tokens y componentes)
- `src/app/layout.tsx`, `src/components/site-header.tsx`,
  `header-nav.tsx`, `theme-toggle.tsx`, `avatar.tsx`
- `design/prototipo-ui/` (referencia, no código de la app)

## Decisiones tomadas

- El prototipo se conserva intacto como referencia de diseño.
- No se agregaron pantallas nuevas ni funcionalidad fuera del alcance.
- Se mantienen las reglas de negocio y validaciones existentes.

## Pendiente o problemas conocidos

- Las pantallas de proyecto, galería y jueces reales llegan con #24–#28.
- Las fotos siguen requiriendo `BLOB_READ_WRITE_TOKEN` en Vercel.

## Qué necesitan saber los demás

- Los estilos se editan en `globals.css`; `design/` no se modifica desde la app.
