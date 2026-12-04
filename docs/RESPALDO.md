# Respaldo y restauración de la base (#13)

La base vive en Neon (Postgres). Los respaldos se guardan **fuera del repo**,
nunca con datos en Git.

## Cuándo

- **Antes del challenge:** hecho el 4 de diciembre de 2026 (antes del 2 se
  reservó la ventana; si ya empezó el challenge, hacerlo de inmediato).
- **Antes del cierre de entregas:** el **11 de diciembre de 2026**, después de
  las 23:59 de Costa Rica o antes del último cambio de integrantes.
- Antes de aplicar migraciones grandes o de tocar datos de participantes.

## Respaldo con `pg_dump`

Requiere `PostgreSQL 17` instalado localmente (`pg_dump --version`).

```bash
mkdir -p backups
pg_dump "postgres://…-pooler…/neondb?sslmode=require" \
  --format=custom --no-owner --no-acl \
  --file="backups/builder-passport-$(date +%Y-%m-%d-%H%M).dump"
```

Verificar que no esté vacío y que tenga las tablas esperadas:

```bash
pg_restore --list backups/builder-passport-2026-12-04-1200.dump | head
```

Guardar el archivo en el Drive de ZEEK o en un almacenamiento cifrado. Anotar en
`docs/avances/` solo la **fecha y ubicación**, nunca credenciales.

## Respaldo desde Neon

Neon guarda historial y permite crear una rama desde un punto en el tiempo:

1. Neon Console → proyecto → **Branches** → **Restore**.
2. Elegir fecha/hora y crear la rama `respaldo-2026-12-11`.
3. Esa rama sirve para verificar o recuperar sin tocar producción.

## Restauración

1. Crear una base o rama nueva en Neon.
2. Restaurar:

   ```bash
   pg_restore --no-owner --no-acl \
     --dbname="postgres://…nueva…/neondb?sslmode=require" \
     backups/builder-passport-2026-12-11-2359.dump
   ```

3. Verificar conteos:

   ```sql
   select count(*) from users;
   select count(*) from teams;
   select count(*) from team_members;
   select count(*) from events;
   ```

4. Apuntar `DATABASE_URL` a la base restaurada y probar `/`, `/login` y
   `/perfil` antes de retirar la base anterior.

## Prueba de restauración

Un respaldo no sirve si nunca se probó. Antes del lanzamiento:

- [ ] Restaurar el último dump en una rama de Neon.
- [ ] Correr `pnpm test` contra un `DATABASE_URL` de esa rama (opcional).
- [ ] Abrir la app apuntando a esa rama y entrar con un usuario de prueba.
- [ ] Borrar la rama de prueba.
