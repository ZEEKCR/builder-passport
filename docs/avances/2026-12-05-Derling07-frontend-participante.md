# Ajustes bajos del retest de QA

- **Fecha:** 2026-12-05
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #14 #15 #16 #17 #18 #19 #21 #24 #26 · **PR:** #51

## Qué se hizo

- El selector de foto del perfil no se sale del ancho a 320 px.
- «Volver a Builder Passport» en términos y privacidad mide al menos 44 px.
- `safeNextPath` rechaza `/login` y `/registro`, con subrutas, query o hash.

## Pendiente

- El 404 de un perfil inexistente sigue en HTTP 200 por Cache Components.

## Qué necesitan saber los demás

- Diego: el `next` del login ya no puede apuntar a login ni a registro.
