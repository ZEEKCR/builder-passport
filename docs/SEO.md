# SEO y GEO — Builder Passport / ZEEK

Objetivo: que Google, Bing y los motores de respuesta con IA (ChatGPT,
Perplexity, Gemini, Copilot) entiendan qué es Builder Passport, quién lo
organiza y cómo participar; y que ZEEK gane presencia de marca y enlaces.

## Lo que ya implementa el código

- Metadatos completos en `src/app/layout.tsx`: título, descripción, autor,
  `metadataBase`, canonical, Open Graph y Twitter Card.
- Imagen OG/Twitter dinámica en `/opengraph-image` (1200×630).
- `robots.txt` con rutas privadas bloqueadas y bots de IA permitidos.
- `sitemap.xml` con la landing, registro y login.
- `manifest.webmanifest` e icono del sitio.
- Datos estructurados JSON-LD en la landing:
  - `Organization` de ZEEK con `sameAs` a LinkedIn, Instagram, X, Luma y
    Linktree.
  - `WebSite` con idioma `es-CR`.
  - `FAQPage` con las preguntas frecuentes visibles.
  - `Event` del Builder Challenge en cuanto ZEEK confirme `starts_at`.
- Preguntas frecuentes visibles y accesibles (`<details>`), con respuestas
  cortas y citables.
- `llms.txt` en `/llms.txt` con resumen, hechos clave, enlaces y FAQ para
  asistentes de IA.
- Enlace saliente a `https://www.zeek.es/` en el pie y en las FAQ.
- Páginas privadas (`/perfil`, `/equipo`, `/admin`, `/jueces`, `/u/...`) con
  `noindex` y bloqueadas en `robots.txt`.
- Fuentes locales con `preload` para mejorar LCP y evitar saltos de layout.

## Configuración necesaria en producción

1. `APP_URL` debe ser el dominio final (sin `/`). Sin eso, canonical, sitemap y
   OG apuntan a localhost.
2. Verificar el dominio en **Google Search Console** y **Bing Webmaster Tools**.
3. Enviar `https://<dominio>/sitemap.xml`.
4. Probar la landing en **Rich Results Test** y **Schema Markup Validator**.
5. Confirmar que `https://<dominio>/llms.txt`, `/robots.txt` y
   `/opengraph-image` respondan 200.
6. Cuando ZEEK confirme las fechas, cargar `events.starts_at` para activar el
   JSON-LD de `Event` y actualizar los textos “Por confirmar”.

## Backlinks y autoridad (trabajo externo)

Los backlinks no se crean desde este repo; hay que pedirlos o publicarlos:

- **zeek.es**: agregar “Builder Passport” en el menú/footer y en la página del
  Innovation & Impact Day, apuntando al dominio de la app.
- **LinkedIn de ZEEK** (`/company/zeekcr`): poner la app en el campo Website y
  publicar el lanzamiento con el link.
- **Instagram y X** (`@zeek_cr`, `@ZEEK_CR`): link en bio/Linktree.
- **Luma** (`luma.com/user/zeek_cr`): agregar el link en la descripción del
  evento del Builder Challenge.
- **GitHub**: en el repo, usar la URL de la app como _Homepage_ y agregar topics
  (`hackathon`, `costa-rica`, `nextjs`, `zeek`).
- **Aliados** (BAF, TEC, universidades, patrocinadores, comunidades): pedir un
  enlace a la app o al evento desde sus páginas de eventos/aliados.
- **Prensa y comunidades**: notas o posts sobre el challenge enlazando a la app.
- **Perfiles de producto**: si aplica, directorios de eventos tech de Costa Rica.

Regla: enlaces editoriales, contextuales y con texto de ancla natural
(“Builder Passport”, “Builder Challenge IID 2026”, “ZEEK Costa Rica”). Evitar
compra de enlaces o granjas de enlaces.

## GEO: cómo aparecer en respuestas de IA

- Mantener la landing con hechos concretos y fechas actualizadas.
- Responder en las FAQ: qué es, quién organiza, cuándo cierra, cómo participar,
  tamaño de equipo, requisitos y lugar.
- Conservar `llms.txt` actualizado cuando cambien fechas o reglas.
- Mantener el `Organization` con los `sameAs` oficiales de ZEEK.
- Publicar después del cierre una página pública de galería/resultados (cuando
  exista #26) para dar contenido enlazable y actualizado.

## Medición

- Search Console: impresiones y clics por “Builder Passport”, “Builder Challenge
  IID 2026”, “ZEEK Costa Rica”, “hackathon Costa Rica”.
- Bing Webmaster: misma revisión.
- Revisar errores de datos estructurados una vez al mes.
- Revisar referidos en Vercel Analytics o en los logs del servidor.
