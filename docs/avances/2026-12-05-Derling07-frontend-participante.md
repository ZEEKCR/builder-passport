# Wizard, oscuro y una sola UI

- **Fecha:** 2026-12-05
- **Autor:** Derling Torres (`Derling07`)
- **Issue:** #14 #15 #16 #17 #18 #19 #21 #24 #26 · **PR:** #51

## Qué se hizo

- Wizard, Google, PassportCard, FAQ y modo oscuro (`data-theme`, `zeek-theme`).
- Frontend de Diego reemplazado, sin tocar backend, admin ni jueces.

## Archivos borrados

- `login-form.tsx`, `recovery-form.tsx`, `reset-form.tsx` → `auth-forms.tsx`.
- `profile-forms.tsx` → `profile-form.tsx`. `people-list.tsx` → `people-filter.tsx`.
- `equipo/team-forms.tsx` y `join-form.tsx` → `components/forms/team-forms.tsx`.
- `header-nav.tsx` → `site-header-client.tsx`. CSS glass → pasos del prototipo.

## Pendiente

- Dudosos, no borrados: `scroll-to-top.tsx` y mocks en `components/screens/`.

## Qué necesitan saber los demás

- Diego revisa auth. José Julián reemplaza los mocks de proyecto y galería.
