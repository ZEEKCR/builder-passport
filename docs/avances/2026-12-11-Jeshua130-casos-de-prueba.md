# Plan de casos de prueba y suite E2E

- **Fecha:** 2026-12-11
- **Autor:** Jeshua Venegas (`Jeshua130`)
- **Issue:** #36 · **PR:** por abrir

## Qué se hizo

- Documentación QA en `docs/qa/` e índice `docs/qa/casos-de-prueba.md` (registro, login, perfil, equipos, proyectos, cierre, jueces y admin).
- Suite Playwright en `tests/e2e/`, con su propio `package.json`.

## Archivos y rutas principales

- `docs/qa/casos-de-prueba.md`, `docs/qa/04-casos-de-prueba/`, `tests/e2e/`

## Decisiones tomadas

- Límites del plan: `CP-EQ-019` (equipo de 2), `CP-EQ-008` (el séptimo no entra) y `CP-CI-002` (editar después del cierre).

## Pendiente o problemas conocidos

- `#37` y `#38` siguen abiertos: falta Playwright en el CI y abrir los bugs como issues.

## Qué necesitan saber los demás

- La suite E2E corre solo en local. No se tocó la configuración del equipo.
