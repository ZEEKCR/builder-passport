# Exportación de participantes y equipos

- **Fecha:** 2026-12-07
- **Autor:** Katheryn Méndez (`KaMendez04`)
- **Issue:** #33 · **PR:** pendiente

## Qué se hizo

- `/admin/exportar` (enlazada desde `/admin`): un botón por archivo y la casilla "Solo con consentimiento".
- Participantes y equipos en CSV UTF-8 con BOM, con las columnas del plan y la fecha en el nombre (`participantes-2026-12-15.csv`).

## Archivos y rutas principales

- `src/lib/admin/export.ts`, `src/app/admin/exportar/` (página y ruta `[archivo]`)
- `tests/admin/export.test.ts`

## Decisiones tomadas

- Con el filtro, el archivo de equipos deja fuera de la lista de integrantes a quien no aceptó; la cantidad sigue siendo la real. Quien nunca respondió cuenta como "No".
- Una celda que empieza con `=`, `+`, `-` o `@` lleva un apóstrofo para que Excel no la ejecute como fórmula.
- Orden alfabético en español y fecha del nombre en hora de Costa Rica. El estado del proyecto dice "Sin proyecto" hasta que exista `projects` (#22).

## Qué necesitan saber los demás

- Va sobre la rama de #31 (usa `listTeamsWithMembers`). Si Excel tiene `;` como separador de lista, el CSV con comas se abre en una sola columna: se importa con Datos > Desde texto.
