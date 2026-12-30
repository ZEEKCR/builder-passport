# Datos de prueba fijos (ficticios)

Siempre son los mismos en cada corrida. Ningún dato es real: los correos usan
el dominio `.test`, que está reservado y nunca entrega correo.

- `datos-qa.json`: 23 personas y 2 equipos (versión 1.0.0).
- `seed-qa.ts`: los mete en la base local PGlite usando el esquema del repo.
  Uso, con el servidor apagado: `pnpm exec tsx tests/e2e/test-data/seed-qa.ts`
  (lo corre `tests/e2e/scripts/reset-db.sh`). No lee `DATABASE_URL`: no toca Neon.

Contraseña de todas las cuentas ficticias: está en `datos-qa.json` (`password`).

| Clave             | Rol         | Para qué sirve                                                    |
| ----------------- | ----------- | ----------------------------------------------------------------- |
| `admin.qa`        | admin       | Panel, edición, links de recuperación, exportación.               |
| `juez.qa`         | judge       | Ver que un juez no entra a equipos.                               |
| `lleno1`…`lleno6` | participant | «Equipo Lleno QA», código `QAFULL66`, 6/6 (lead: `lleno1`).       |
| `cinco1`…`cinco5` | participant | «Equipo Cinco QA», código `QACNCX55`, 5/6 (lead: `cinco1`).       |
| `libre1`…`libre8` | participant | Sin equipo. Impares: «busco equipo» activo. `libre1` tiene Figma. |
| `sin.consent`     | participant | Sin consentimiento (filtro de exportación).                       |
| `formula`         | participant | Nombre `=1+1` (inyección de fórmulas en CSV).                     |

Los casos de registro usan correos fijos que no están en la semilla
(`nuevo.valido@`, `nuevo.ocho@`, `nuevo.sinconsent@zeek-qa.test`).
