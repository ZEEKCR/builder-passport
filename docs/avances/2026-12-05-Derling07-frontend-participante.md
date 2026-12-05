# Frontend de participante conectado a dev

- **Fecha:** 2026-12-05
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #14 #15 #16 #17 #18 #19 #21 #24 #26 · **PR:** #51

## Qué se hizo

- Se fusionó `dev` (incluye el PR #50 de Diego y el cierre configurable) en `design/frontend-redesign`.
- La UI de participante sigue el prototipo. Registro, login, recuperar, restablecer, perfil, equipo, unirse y buscar equipo usan las actions y la base de Diego.
- Mi proyecto y la galería siguen con datos de ejemplo: todavía no hay actions de proyectos.

## Archivos y rutas principales

- `src/app`: `/`, `/registro`, `/login`, `/recuperar`, `/restablecer/[token]`, `/perfil`, `/u/[username]`, `/equipo`, `/equipo/unirse/[codigo]`, `/buscar-equipo`, `/proyecto`, `/proyectos`, `/proyectos/[id]`.
- Admin y jueces quedan como en `dev`. El proxy de 404 mal codificado se conserva.

## Decisiones tomadas

- `package.json`, CI, Drizzle, Better Auth y el esquema salen de `dev`. Los estilos y las pantallas, de esta rama.
- El `next` del login usa `safeNextPath`.

## Pendiente o problemas conocidos

- Conectar borrador, envío y galería cuando exista la lógica de José Julián.

## Qué necesitan saber los demás

- Diego revisa que auth, perfiles y equipos sigan igual por detrás. José Julián puede reemplazar los mocks de proyecto y galería.
