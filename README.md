# builder-passport

Plataforma de registro, equipos y proyectos para el Builder Challenge de ZEEK

- Plan y reglas del proyecto: [`docs/PLAN.md`](docs/PLAN.md). Instrucciones para asistentes de IA: [`AGENTS.md`](AGENTS.md).
- `dev` es la rama por defecto. Las ramas de trabajo salen de `dev` y los PRs van hacia `dev`. `main` es producción y solo recibe PRs desde `dev`.
- Meta: listo el 15 de diciembre de 2026, si es posible. Entrega obligatoria: antes del 1 de enero de 2027.

## Frontend en local

La rama `design/frontend-redesign` trae solo la interfaz. No usa base de datos ni autenticación real: los formularios guardan un ejemplo en el navegador. El mapa de conexión está en [`docs/frontend/puntos-de-integracion.md`](docs/frontend/puntos-de-integracion.md).

```bash
pnpm install
pnpm dev
```

- `pnpm lint` · `pnpm typecheck` · `pnpm test` · `pnpm build`
- `pnpm exec playwright install chromium` y después `pnpm test:e2e`
