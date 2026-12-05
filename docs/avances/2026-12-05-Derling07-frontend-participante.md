# Correcciones del retest de QA

- **Fecha:** 2026-12-05
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #14 #15 #16 #17 #18 #19 #21 #24 #26 · **PR:** #51

## Qué se hizo

- `/proyecto` hidrata igual: el demo y la fecha se leen después de montar.
- Confirmación antes de salir, sacar o regenerar el código, y aviso de éxito.
- El perfil no se desborda en 320 px. El hero a 390 usa -1.44 px de tracking.
- `/login?next=` guarda la ruta. Términos y privacidad están enlazados; la casilla no es obligatoria.

## Pendiente

- La cuenta se puede crear sin marcar el consentimiento de patrocinadores: el plan no lo exige.

## Qué necesitan saber los demás

- Diego: el único cambio en `guards.ts` es el `?next` al ir a login.
