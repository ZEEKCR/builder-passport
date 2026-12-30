# QA local: correcciones de los 3 fallos encontrados

- **Fecha:** 2026-12-29
- **Autor:** Diego Díaz (`Ddm140207`)
- **Issues:** #69, #70, #74 · **PR:** seguimiento de QA local

## Qué se hizo

- Se corrió la suite E2E local completa (90 fase abierta + 5 cierre; las 95 pasan) y se corrigió lo encontrado: rate limit compartido en `globalThis` entre server actions y API HTTP, error de correo duplicado solo junto al campo Correo, y mensaje de login anterior oculto mientras hay envío pendiente.

## Archivos y rutas principales

- `src/lib/auth/config.ts`, `src/app/actions/auth.ts`, `src/components/forms/auth-forms.tsx`, `.prettierignore`, `eslint.config.mjs` (ignora `tests/e2e/resultados`).

## Decisiones tomadas

- El storage del rate limit vive en `globalThis` porque Next puede cargar las server actions y el route handler de auth en bundles separados.

## Pendiente o problemas conocidos

- Falta la aprobación de otro reviewer para fusionar este seguimiento a `dev`; al hacerlo se actualiza el PR #89 hacia `main`.

## Qué necesitan saber los demás

- Para repetir QA local: `pnpm exec tsx tests/e2e/test-data/seed-qa.ts` y `npx playwright test` desde `tests/e2e`.
