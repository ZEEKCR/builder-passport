# Bio y descripciones

[Volver a mejoras](README.md)

Mejoras sugeridas al usar la plataforma en local. No son defectos confirmados contra un requisito: son propuestas para que el equipo decida.

## Por revisar

- [ ] M13 · Recuadro de la bio sin límite de tamaño en «Contanos sobre ti»
  - **Observación:** El recuadro se puede estirar sin límite, ocupa mucha pantalla y deja el botón «Continuar» muy abajo.
  - **Sugerencia:** Limitar el estiramiento a un tamaño acorde a los 280 caracteres permitidos.
- [ ] M15 · Bio en «Mi perfil» y en el perfil público
  - **Observación:** En «Mi perfil» la bio también se estira sin límite, y en el perfil público el texto largo se sale hacia el lado.
  - **Sugerencia:** Limitar el tamaño del recuadro y forzar el salto de línea en el perfil público.
- [ ] M16 · Descripción del equipo sin límite de caracteres
  - **Observación:** Al crear un equipo, la descripción no muestra un límite.
  - **Sugerencia:** Definir y mostrar un límite de caracteres.

## Implementadas

- [x] M14 · Bio larga sin espacios en la vista previa del pasaporte
  - **Observación:** Un texto largo sin espacios no salta de línea y crea desplazamiento horizontal (relacionado con el defecto D7).
  - **Sugerencia:** Forzar el salto de línea de palabras largas en la tarjeta.
  - **Evidencia:** Implementada en el PR #86 («fix: partir la bio larga sin espacios en la tarjeta del pasaporte», issue #77, D7), incluido en la entrega consolidada del PR #64 unida a `dev` el 29 de diciembre de 2026: `.passport-bio` en `src/app/globals.css` usa `overflow-wrap: anywhere`.
