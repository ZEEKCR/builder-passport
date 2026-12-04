# Builder Passport · prototipo de diseño

Prototipo estático (HTML, CSS y un poco de JS) de las pantallas de participante del Builder Passport de ZEEK. No es código del repositorio, no hay PR ni deploy.

## Cómo abrirlo

1. Entrá a la carpeta `prototipo/`.
2. Abrí `index.html` en el navegador (o serví la carpeta: `python3 -m http.server 8765` y andá a `http://127.0.0.1:8765/`).
3. El índice lista todas las pantallas. Los formularios no guardan nada: algunos redirigen a la siguiente pantalla para poder recorrer el flujo.

Fuentes e imágenes van incluidas (`fonts/` e `img/`). No hace falta Google Fonts ni red, salvo si se abre desde `file://` y el navegador bloquea las fuentes; en ese caso usá un servidor local.

## Pantallas

| Archivo | Ruta del producto | Estado |
| --- | --- | --- |
| `sistema-visual.html` | — | Tokens y componentes (#14) |
| `inicio.html` | `/` | Sin sesión |
| `inicio-sesion.html` | `/` | Con sesión y cuenta regresiva |
| `registro.html` | `/registro` | |
| `login.html` | `/login` | |
| `recuperar.html` | `/recuperar` | |
| `restablecer.html` | `/restablecer/[token]` | |
| `perfil.html` | `/perfil` | Campos vacíos, listos para llenar |
| `perfil-publico.html` | `/u/[username]` | Placeholders, sin correo |
| `equipo-vacio.html` | `/equipo` | Sin equipo: crear o unirse |
| `equipo-incompleto.html` | `/equipo` | 2 de 6; falta 1 para entregar |
| `equipo-completo.html` | `/equipo` | 3 de 6; ya puede entregar |
| `equipo-cierre.html` | `/equipo` | Después del cierre, solo lectura |
| `unirse.html` | `/equipo/unirse/[código]` | |
| `buscar-equipo.html` | `/buscar-equipo` | Lista placeholder + filtro |
| `proyecto-draft.html` | `/proyecto` | Borrador, checklist y cuenta regresiva |
| `proyecto-enviado.html` | `/proyecto` | Enviado; se puede editar hasta el cierre |
| `galeria.html` | `/proyectos` | Después del cierre |
| `proyecto-detalle.html` | `/proyectos/[id]` | |

Capturas claras: `png/desktop/` y `png/mobile/` (1440 y 390 CSS px @2x). Oscuras: `png/desktop-oscuro/` y `png/mobile-oscuro/`. Láminas: `png/00-desktop.png`, `png/00-movil.png`, `png/00-desktop-oscuro.png` y `png/00-movil-oscuro.png`.

## Decisiones

- Tipografías del plan del repo: Geist (interfaz y títulos) e IBM Plex Mono (etiquetas, fechas, códigos). ZEEK Regular solo en el wordmark; no tiene ñ ni tildes.
- Copy en voseo de Costa Rica, según el plan («Creá tu perfil», «Unite a un equipo»).
- Tema claro editorial por defecto: papel `#F7F7F7`, tinta `#161616`, violeta `#6335ED` para acciones (relleno con texto `#F7F7F7`, 6,01:1), verde `#01E576` como relleno con texto `#161616` (10,75:1) o como el riel degradado (verde → violeta). El verde no se usa como texto sobre blanco (1,57:1).
- Modo oscuro (#21): fondo negro `#161616`, texto `#F7F7F7`. Se cambia con el botón del encabezado («Cambiar a modo oscuro/claro», `aria-pressed`). La elección se guarda en `localStorage` (`zeek-theme`); la primera visita sigue `prefers-color-scheme`. Un script en el `<head>` evita un destello del tema contrario. En oscuro el logo pasa a la versión oficial verde sobre negro. El violeta `#6335ED` no se usa como texto sobre negro (2,81:1, no AA): los acentos de texto, el foco y la línea de la página activa usan el verde (10,75:1). El violeta se mantiene como relleno con texto claro. El texto secundario usa el 60 % de `#F7F7F7` sobre negro (tono del brandbook, 6,67:1). Las superficies de tarjetas se quedan en `#161616` (el 20 % oficial `#434343` haría fallar ese texto secundario). El error en oscuro es `#FF8A80` (7,93:1), porque el rojo del tema claro `#9B1C1C` no llega a AA sobre negro.
- No se inventaron nombres, proyectos, bios ni cifras de participación. Lo único concreto sale del plan y del brandbook (nombre del evento, fechas, tamaño de equipo, criterios, reglas, eslogan). El resto son placeholders («Nombre del participante», «Nombre del proyecto», siluetas grises).
- El código `XXXXXXXX` es un marcador del formato de 8 caracteres, no un código real.
- Inspiración de estructura: inicio tipográfico (TechRebel) y ficha con estado, fechas y cuenta regresiva (Stellar Passport). No se copiaron sus colores.

## Contenido real usado

Del plan `docs/PLAN.md`: Builder Challenge IID 2026, 2–11 dic 2026, cierre 11 dic 23:59 hora de Costa Rica, Demo Day 12 dic, equipos de 3 a 6, requisitos de envío, visibilidad de la galería, consentimiento con patrocinadores, criterios (Problema, Solución, Ejecución técnica, Impacto, Presentación), fotos máx. 2 MB, videos solo por link.

Del brandbook: paleta, degradado, eslogan «The future is built together.», logos oficiales (tinta sobre claro y verde sobre negro), tonos al 100 / 80 / 60 / 40 / 20 % sobre fondo oscuro.

## Accesibilidad en este prototipo

- Contraste AA en texto y botones. Claro: violeta + `#F7F7F7` 6,01:1; verde + `#161616` 10,75:1; secundario `#5C5C5C` 6,24:1. Oscuro: texto `#F7F7F7` sobre negro 16,89:1; secundario al 60 % 6,67:1; verde como acento 10,75:1. Compromisos arriba.
- Todos los campos tienen `<label>`.
- Foco de teclado visible (`:focus-visible`: violeta en claro, verde en oscuro).
- El botón de tema tiene nombre accesible y `aria-pressed`.
- Link «Saltar al contenido».
- Menú móvil con botón que expande la navegación; el cambio de tema se queda visible fuera del menú.
- `prefers-reduced-motion` respeta la reducción de movimiento.
