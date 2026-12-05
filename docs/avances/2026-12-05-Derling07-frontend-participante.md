# QA del frontend y términos

- **Fecha:** 2026-12-05
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #14 #15 #16 #17 #18 #19 #21 #24 #26 · **PR:** #51

## Qué se hizo

- Se fusionó `dev` con los términos (`07db48a`). El pie enlaza `/terminos` y `/privacidad`.
- Modo oscuro: el logout ya no va dentro de un `<p>`, y el tema se reaplica al hidratar y en el 404.
- Wizard: Google deshabilitado sin credenciales, errores en el paso visible, aviso si no hay foto.
- Hero a 68/36 px. Perfil público con nivel, insignia y noindex. Galería de ejemplo conserva `?ejemplo`.

## Pendiente

- El aviso de datos de ejemplo queda solo en `/proyecto` y `/proyectos`.

## Qué necesitan saber los demás

- Diego revisa auth. No se tocó backend, admin ni jueces.
