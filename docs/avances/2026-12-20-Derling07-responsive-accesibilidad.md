# Foto de perfil y revisión responsive

- **Fecha:** 2026-12-20
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #20 · **PR:** #65

## Qué se hizo

- Server Actions aceptan 4 MB. `/registro` y `/perfil` rechazan fotos de más de 2 MB o que no sean JPG, PNG o WebP. Revisé a 360 px y escritorio las pantallas de participante. El input oculto de foto ya no ensancha `/registro`; también subí contraste, foco, targets y el menú móvil.

## Archivos y rutas principales

- `next.config.ts`, `register-wizard.tsx`, `profile-form.tsx`, `globals.css`

## Decisiones tomadas

- Límite de 4 MB por el overhead de multipart. El servidor también valida la foto.

## Pendiente o problemas conocidos

- No abrí issues `bug`. Siguen: galería vacía hasta `projects`, foto sin token de Blob, selector nativo en inglés.

## Qué necesitan saber los demás

- Diego: toqué `next.config.ts` y `src/app/actions/auth.ts`. Pedir revisión.
