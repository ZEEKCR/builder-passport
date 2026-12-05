# Frontend de participante

- **Fecha:** 2026-12-05
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #14 #15 #16 #17 #18 #19 #21 #24 #26 · **PR:** pendiente hacia `dev`

## Qué se hizo
- Interfaz Next.js de las pantallas de participante, con tokens, modo oscuro y datos de ejemplo.

## Archivos y rutas principales
- `src/app`: `/`, `/registro`, `/login`, `/recuperar`, `/restablecer/[token]`, `/perfil`, `/u/[username]`, `/equipo`, `/equipo/unirse/[codigo]`, `/buscar-equipo`, `/proyecto`, `/proyectos`, `/proyectos/[id]`.

## Decisiones tomadas
- Fechas del prototipo en `src/mocks/event.ts` hasta que existan en `events`. Sin backend: `docs/frontend/puntos-de-integracion.md`.

## Pendiente o problemas conocidos
- Conectar Better Auth, Drizzle y `getVisibleProjects()`. La validación de negocio sigue siendo del servidor.

## Qué necesitan saber los demás
- Diego revisa auth, perfiles y equipos. José Julián revisa proyecto y galería. No incluye admin ni jueces.
