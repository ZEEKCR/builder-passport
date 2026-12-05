# Proyecto base con Next.js 16 y calidad

- **Fecha:** 2026-12-04
- **Autor:** Diego Díaz (`ddm140207`)
- **Issue:** #5 · **PR:** por abrir

## Qué se hizo

- Next.js 16 (App Router), React 19, TypeScript, Tailwind 4 y pnpm.
- ESLint, Prettier, Husky, lint-staged, commitlint y gitleaks.
- Scripts `dev`, `build`, `lint`, `typecheck`, `test`, `db:*`.
- `.env.example` con las variables del plan y README de arranque local.

## Archivos y rutas principales

- `package.json`, `next.config.ts`, `eslint.config.mjs`, `.prettierrc.json`
- `.husky/`, `commitlint.config.mjs`, `.gitleaks.toml`
- `src/app/layout.tsx`, `src/app/globals.css` (variables de color ZEEK)

## Decisiones tomadas

- Node 22 en CI; local acepta 22–24.
- El layout raíz usa `instant = false` porque casi todas las rutas dependen de
  la sesión (Next 16 con Cache Components).
- `next.config.ts` desactiva la generación automática de `AGENTS.md`.

## Pendiente o problemas conocidos

- Derling reemplaza los estilos base por el sistema visual de #14.

## Qué necesitan saber los demás

- `pnpm dev` aplica migraciones locales solo. El CI corre lint, tipos y tests.
