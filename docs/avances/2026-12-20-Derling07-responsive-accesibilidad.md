# Foto de perfil y revisión responsive

- **Fecha:** 2026-12-20
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #20 · **PR:** por abrir

## Qué se hizo

- Server Actions aceptan 4 MB. `/registro` y `/perfil` rechazan fotos de más de 2 MB o que no sean JPG, PNG o WebP.
- Revisé a 360 px y escritorio, claro y oscuro: `/`, `/registro`, `/login`, `/recuperar`, `/restablecer/[token]`, `/perfil`, `/u/[username]`, `/equipo`, `/equipo/unirse/[codigo]`, `/buscar-equipo`, `/proyecto`, `/proyectos`, `/terminos` y `/privacidad`.
- Subí contraste de bordes, foco visible, targets táctiles y etiquetas de error. El menú móvil ahora ocupa todo el ancho.

## Archivos y rutas principales

- `next.config.ts`, `register-wizard.tsx`, `profile-form.tsx`, `globals.css`

## Decisiones tomadas

- Límite de 4 MB por el overhead de multipart. El servidor también valida la foto.

## Qué necesitan saber los demás

- Diego: toqué `next.config.ts` y `src/app/actions/auth.ts`. Pedir revisión.
- No abrí issues `bug`. Siguen: galería vacía hasta `projects`, foto sin token de Blob, selector nativo en inglés.
