# Página de términos de uso

- **Fecha:** 2026-12-04
- **Autor:** Esteban (`Psybre`)
- **Issue:** — · **PR:** pendiente

## Qué se hizo

- Nueva página `/terminos` con los términos de uso de Builder Passport, en el mismo estilo que la política de privacidad.
- Enlace en el pie, en el registro (sin casilla nueva), en la política de privacidad, en el mapa del sitio y en `llms.txt`.

## Archivos y rutas principales

- `src/app/terminos/page.tsx`
- `src/app/layout.tsx`, `src/app/registro/register-wizard.tsx`, `src/app/privacidad/page.tsx`
- `src/app/sitemap.ts`, `src/app/llms.txt/route.ts`

## Decisiones tomadas

- El texto se basa en el plan y en la política de privacidad. No se inventaron premios, fechas del challenge ni requisitos de edad.
- En el registro solo se agregó una nota; no hay casilla ni campo nuevo en la base.

## Pendiente o problemas conocidos

- Ninguno.

## Qué necesitan saber los demás

- Al crear una cuenta, la persona acepta los términos y la política de privacidad.
