# Revisión final de PRs abiertos y cierre de bugs

- **Fecha:** 2026-12-29
- **Autor:** Diego Díaz (`Ddm140207`)
- **Issues:** #69, #74, #78 · **PRs revisados:** #61-#67, #79, #80-#87

## Qué se hizo

- Se revisó e integró el código de los PR abiertos (proyectos, jueces, admin, exportaciones, QA y UI); #69 (D1) auth pasa por el handler HTTP con rate limit y cookies; #74 (D5) `src/proxy.ts` devuelve 307/404 reales antes del streaming; #78 (D11) equipo captura `TeamError` y regenerar rechaza tras el cierre; cierre de calificación idempotente y consultas centralizadas en `src/lib/db/queries/`.

## Archivos y rutas principales

- `src/lib/auth/http.ts`, `src/app/actions/auth.ts`, `src/proxy.ts`, `src/app/equipo/actions.ts`, `src/lib/teams/service.ts`, `tests/auth/http-rate-limit.test.ts`.

## Decisiones tomadas

- El proxy solo adelanta el código HTTP; las reglas de negocio siguen en el servidor.

## Pendiente o problemas conocidos

- Falta que QA repita los casos corregidos en el despliegue de `dev`.

## Qué necesitan saber los demás

- Todo entra en el PR final hacia `dev` y luego `dev` pasa a `main`.
