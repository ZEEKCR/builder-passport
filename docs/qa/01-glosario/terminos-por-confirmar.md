# Términos desconocidos o por confirmar

> Términos que no están claros, que el plan nombra sin definir o que aparecieron en el código sin estar en el plan. Cada uno queda como ❓ Pregunta abierta para Esteban (PM, Project Manager o gerente de proyecto).

**Hallazgo principal de esta ronda:** entre el commit `4c5fbd2` (25-nov, el que leyó el borrador) y el `07db48a` (4-dic) entraron 15 commits a `dev`, entre ellos los merges de los PR (pull requests, solicitudes de cambios) #50 (V1.1.0: núcleo y rediseño), #52 (cierre configurable) y #53 (términos de uso). El PR #51 (frontend de participante) seguía abierto. `docs/PLAN.md` **no cambió**, pero el código agregó cosas que el plan no tiene o que pone fuera de alcance. Para QA (Quality Assurance, aseguramiento de la calidad) eso es importante: el plan manda, así que cada diferencia es una pregunta, no una regla nueva.

> **Ejemplo:** el plan dice "Fuera de alcance: login con Google", y el registro del código ya muestra "Entrá con Google". QA no puede decidir si eso es correcto: pregunta.

Volver al índice: [índice del glosario](README.md)

---

## Resumen de preguntas nuevas

| Tema               | Pregunta corta                                                                                                                                       | Prioridad propuesta | Afecta a                                |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | --------------------------------------- |
| Perfil / Insignias | ¿`experience_level` y la insignia de desarrollador (`dev_badge`) son parte aprobada del MVP (Minimum Viable Product, producto mínimo viable)?        | Alta                | Borrador §2 y §9; casos CP-PF           |
| Autenticación      | ¿El login con Google entra al lanzamiento aunque el plan lo pone fuera de alcance?                                                                   | Alta                | Borrador §1; casos CP-AU                |
| Pantallas          | ¿`/privacidad`, `/terminos`, `llms.txt`, `robots.txt` y `sitemap.xml` son pantallas oficiales que QA debe probar?                                    | Media               | Borrador §0 (cobertura)                 |
| Cierre             | Con `submissions_close_at` vacío "no hay cierre": ¿es el comportamiento oficial mientras ZEEK confirma la fecha?                                     | Alta                | Borrador §5                             |
| Varias             | ¿Se suben al plan las reglas que el código ya fijó (largo de `username`, habilidades, nombre de equipo, vencimiento del link de recuperación)?       | Media               | Reglas de perfil, equipo y recuperación |
| Términos           | ¿Qué significan Mindful Tech, Build Receipt, contador de commits, "Problem First", "landing page del evento" y "Ángeles" (en `docs/LANZAMIENTO.md`)? | Baja                | Glosario                                |
| Permisos           | ¿Qué ven el juez y el admin en las rutas de participante y de visitante que el plan no aclara?                                                       | Media               | Matriz de acceso                        |
| Técnica            | ¿Cómo se hace una "solicitud directa al servidor" si los cambios pasan por server actions? (para Diego, vía Esteban)                                 | Alta                | Todos los casos de nivel API            |
| Calendario         | ¿Qué significa "QA completo" en el milestone del 10 de diciembre?                                                                                    | Media               | #36 a #39; plan de pruebas              |

> **Ejemplo:** si Esteban responde "sí" sobre el login con Google, el área AU (Autenticación y permisos) necesita casos nuevos de login con Google, y la lista "Fuera de alcance" del plan debe corregirse por PR (pull request, solicitud de cambios) antes.

---

## Diferencias entre el código y el plan

### Nivel de experiencia e insignia de desarrollador

- **Qué hay:** el registro (PR #50, commit `e163a4d`, 4-dic) pide un nivel de experiencia (`first_hack`, `some_hackathon`, `agentic_builder`, `expert`) y, a quien elige "Soy un desarrollador experto", le hace 3 preguntas cortas ("¿Qué es TRUE/FALSE?", "¿Qué es for i in range(n)?", "¿Qué es Hello World?"). Si acierta, `profiles.dev_badge` = verdadero y su tarjeta muestra una estrella "</>", que el código llama "insignia de desarrollador experto verificado".
- **Por qué es dudoso:** el plan no tiene esos campos en `profiles` (PLAN L101) y pone "insignias" en "Fuera de alcance" (PLAN L71). El borrador §9 dice que no hay ninguna insignia en el MVP.
- ❓ Pregunta abierta para Esteban (PM): ¿el nivel de experiencia y la insignia de desarrollador son parte aprobada del lanzamiento? Si sí, ¿se agregan al plan (modelo de datos y alcance) y cuentan como "insignia" o como otra cosa? ¿La validación por palabras clave (por ejemplo, aceptar "bucle") es suficiente para llamarla "verificada"?

> **Ejemplo:** si la respuesta es "sí, queda", QA agrega casos CP-PF para las 3 preguntas (respuesta correcta, incorrecta y vacía); si es "no", el caso es "la estrella no aparece".

- **Fuente:** `src/lib/profiles/experience.ts`; `src/components/dev-badge.tsx`; `drizzle/0002_onboarding-perfil.sql`; PLAN L71, L101.
- **Relacionados:** [Nivel de experiencia](terminos-proyecto-zeek.md#nivel-de-experiencia), [Insignia de desarrollador](terminos-proyecto-zeek.md#insignia-de-desarrollador), [Insignias](terminos-proyecto-zeek.md#insignias)

### Login con Google

- **Qué hay:** el código acepta `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET`; el registro dice "Entrá con Google o creá tu cuenta con correo y contraseña" y el botón se muestra deshabilitado si faltan las variables.
- **Por qué es dudoso:** el plan dice "Autenticación: Better Auth, con correo y contraseña" (PLAN L81) y pone "login con Google u otras redes" en "Fuera de alcance" (PLAN L71).
- ❓ Pregunta abierta para Esteban (PM): ¿el login con Google entra al lanzamiento del 15-dic? Si entra: ¿qué pasa con la casilla de consentimiento para quien entra con Google? ¿Y si el correo de Google ya tiene cuenta con contraseña?

> **Ejemplo:** Ana se registró con correo y contraseña; luego presiona "Entrar con Google" con el mismo correo. ¿Entra a la misma cuenta, ve un error o se crea otra? Hoy no hay resultado esperado.

- **Fuente:** `src/lib/auth/config.ts`; `src/app/registro/register-wizard.tsx`; `.env.example`; PLAN L71, L81.
- **Relacionados:** [Fuera de alcance](terminos-proyecto-zeek.md#fuera-de-alcance), [Better Auth](terminos-tecnicos-del-stack.md#better-auth)

### Páginas que no están en la lista de pantallas

- **Qué hay:** `/privacidad` (política de privacidad), `/terminos` (términos de uso, PR #53), `llms.txt` (texto para asistentes de IA, inteligencia artificial), `robots.txt`, `sitemap.xml` e imágenes para redes sociales. El registro ahora dice que al crear una cuenta la persona acepta los términos y la política de privacidad, sin casilla nueva.
- **Por qué es dudoso:** no están en "Pantallas" del plan (PLAN L171–193). La aceptación de términos "sin casilla" se relaciona con la casilla de consentimiento.
- ❓ Pregunta abierta para Esteban (PM): ¿estas páginas son oficiales y QA debe probarlas (que carguen, que el texto coincida con el plan, que `robots.txt` bloquee las rutas privadas)? ¿Se agregan al plan?

> **Ejemplo:** un caso posible: "Dado un visitante, Cuando abre `/terminos`, Entonces ve los términos en español con voseo y un link a `/privacidad`".

- **Fuente:** `src/app/privacidad/`, `src/app/terminos/`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/llms.txt/`; `docs/avances/2026-12-04-Psybre-terminos-de-uso.md`; `docs/SEO.md`.
- **Relacionados:** [Siglas técnicas y web](abreviaturas-y-siglas.md#siglas-técnicas-y-web)

### Cierre sin fecha en el código

- **Qué hay:** desde el PR #52, `events.submissions_close_at` acepta vacío. Vacío significa "sin cierre (por confirmar con ZEEK)"; mientras esté vacío, que el evento esté abierto depende solo de `status` = `open`, y la página muestra "Fecha por confirmar". La fecha se pone con `pnpm event:close-date` (por ejemplo `2026-12-20`, guardada a las 23:59:59 de Costa Rica). La base de Neon todavía tiene la fecha del primer seed. El código usa `eventIsOpen()` e `isPastClose()`; el issue #25 pedía una función `isEventClosed()`.
- **Por qué es dudoso:** el plan dice que el cierre "se carga cuando se confirmen las fechas" y "siempre a las 23:59" (PLAN L103), pero no dice qué pasa mientras no hay fecha. El código usa 23:59:59; el borrador pregunta si es 23:59:00 o 23:59:59.
- ❓ Pregunta abierta para Esteban (PM): ¿"sin fecha = sin cierre" es el comportamiento oficial? ¿Se confirma 23:59:59 como el borde? ¿Quién quita la fecha vieja de Neon y cuándo? ¿El nombre oficial de la función es `isEventClosed()` (issue #25) o `eventIsOpen()` / `isPastClose()` (código)?

> **Ejemplo:** si hoy la base de producción tiene una fecha vieja de cierre, un equipo real podría quedar bloqueado antes de tiempo: por eso es prioridad alta.

- **Fuente:** `docs/avances/2026-12-04-Psybre-cierre-configurable.md`; `docs/LANZAMIENTO.md`; `src/lib/events/service.ts`; #25; PLAN L103, L155.
- **Relacionados:** [Cierre](terminos-proyecto-zeek.md#cierre), [Estado del evento](terminos-proyecto-zeek.md#estado-del-evento), [Fechas del challenge y Demo Day](#fechas-del-challenge-y-demo-day)

### Reglas que el código ya fijó y el plan no

- **Qué hay en el código (no en el plan):**

| Dato                               | Regla en el código                                                                                                                                                           |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `username`                         | 3 a 30 caracteres; minúsculas, números y guion bajo; empieza y termina con letra o número; único sin distinguir mayúsculas; se propone solo a partir del nombre o del correo |
| `skills`                           | máximo 15 habilidades de máximo 40 caracteres, sin repetidos                                                                                                                 |
| `city` / `organization`            | máximo 100 / 120 caracteres                                                                                                                                                  |
| `teams.name` / `teams.description` | máximo 60 / 280 caracteres                                                                                                                                                   |
| `invite_code`                      | 8 caracteres con mayúsculas y dígitos, sin 0, 1, I ni O                                                                                                                      |
| Contraseña                         | mínimo 8 y máximo 128 caracteres                                                                                                                                             |
| Link de recuperación               | vence en 1 hora y se usa una sola vez                                                                                                                                        |

- **Por qué es dudoso:** el plan manda. Si QA usa estas reglas como resultado esperado sin que Esteban las apruebe, estaría probando "lo que hace el código" y no "lo que debe hacer".
- ❓ Pregunta abierta para Esteban (PM): ¿se aprueban estas reglas y se agregan al plan? Si alguna no se aprueba, ¿cuál es el valor correcto?

> **Ejemplo:** con la regla aprobada, el caso de valores límite del `username` queda: 2 caracteres (rechazo), 3 (acepta), 30 (acepta), 31 (rechazo).

- **Fuente:** `src/lib/profiles/validation.ts`; `src/lib/db/schema.ts`; `src/lib/teams/service.ts`; `src/lib/auth/config.ts`; Borrador.
- **Relacionados:** [Username](terminos-proyecto-zeek.md#username)

---

## Términos del plan sin definición

❓ Pregunta abierta para Esteban (PM), para todo este bloque: ¿qué significa cada término? Prioridad baja: no bloquea casos del MVP, pero evita malentendidos en los documentos para Esteban.

### Mindful Tech

- **Dónde aparece:** "Esteban: … contacto con ZEEK y Mindful Tech" (PLAN L222).
- **Qué no se sabe:** si es una organización aliada, un patrocinador u otra cosa. QR (Quality Robot, el asistente de QA de Jeshua) no lo investiga fuera de los documentos del proyecto para no inventar.

> **Ejemplo:** si Mindful Tech es patrocinador, también recibiría los CSV (archivos de valores separados por comas) "solo con consentimiento".

- **Fuente:** PLAN L222.
- **Relacionados:** [Personas del proyecto](roles-y-usuarios.md#personas-del-proyecto)

### Build Receipt y contador de commits

- **Dónde aparece:** "Fuera de alcance: … contador de commits, Build Receipt …" (PLAN L71).
- **Qué no se sabe:** qué serían. 🔮 Supuesto (solo por el nombre): un "recibo" de lo construido y un conteo de commits del repo de cada proyecto. Están fuera de alcance, así que no se prueban.

> **Ejemplo:** si en una pantalla aparece "Commits: 42", es un defecto de alcance.

- **Fuente:** PLAN L71.
- **Relacionados:** [Fuera de alcance](terminos-proyecto-zeek.md#fuera-de-alcance)

### Landing page del evento

- **Dónde aparece:** "Fuera de alcance: … landing page del evento …" (PLAN L71); a la vez, la pantalla `/` es "Inicio con info del challenge, fechas y link del live" (PLAN L177).
- **Qué no se sabe:** dónde termina la página de inicio (dentro del alcance) y empieza una "landing page del evento" (fuera). El código ya tiene una página de inicio grande, con preguntas frecuentes.

> **Ejemplo:** ¿una sección de preguntas frecuentes en `/` es parte de "Inicio" o de una "landing page"?

- **Fuente:** PLAN L71, L177; `src/app/page.tsx`; `src/lib/seo/faq.ts`.
- **Relacionados:** [Páginas que no están en la lista de pantallas](#páginas-que-no-están-en-la-lista-de-pantallas)

### Problem First

- **Dónde aparece:** "El tema principal es claro (dirección 'Problem First' del deck creativo)" (PLAN L210).
- **Qué no se sabe:** qué es el "deck creativo" y qué reglas visuales trae; QA no lo tiene.

> **Ejemplo:** sin ese deck, QA solo puede revisar lo que dice el plan: paleta, tipografías, estilo minimalista.

- **Fuente:** PLAN L210.
- **Relacionados:** [Tailwind CSS](terminos-tecnicos-del-stack.md#tailwind-css)

### Ángeles en el checklist de lanzamiento

- **Dónde aparece:** "Ángeles/admin de respaldo con cuenta propia" (`docs/LANZAMIENTO.md`).
- **Qué no se sabe:** si "Ángeles" es el nombre de una persona o un rol. No está en el plan ni en `AGENTS.md`.

> **Ejemplo:** si es un admin de respaldo, la prueba final (#41) debería confirmar que tiene su propia cuenta de admin.

- **Fuente:** `docs/LANZAMIENTO.md` (sección "Accesos").
- **Relacionados:** [Admin](roles-y-usuarios.md#admin)

---

## Huecos ya conocidos del borrador

### Fechas del challenge y Demo Day

- **Qué pasa:** el plan dice que las fechas del challenge, del cierre de entregas y del Demo Day están por confirmar (PLAN L10, L335). Los issues #13 y #17 mencionan el challenge del 2 al 11 de diciembre, el cierre el 11 y el Demo Day el 12.
- ❓ Pregunta abierta para Esteban (PM): queda pendiente de confirmar.

> **Ejemplo:** mientras no se responda, los casos de cierre se prueban con una fecha simulada en un preview, no con el 11-dic.

- **Fuente:** PLAN L10, L335; #13; #17; Borrador.
- **Relacionados:** [Demo Day](terminos-proyecto-zeek.md#demo-day), [Cierre sin fecha en el código](#cierre-sin-fecha-en-el-código)

### Cierre de la calificación sin campo

- **Qué pasa:** el plan dice que un juez cambia sus notas "hasta que un admin cierre la calificación" (PLAN L166), pero no hay campo ni estado para guardarlo.
- ❓ Pregunta abierta para Esteban (PM): queda pendiente de confirmar.

> **Ejemplo:** sin campo, no se puede escribir el resultado esperado de "el juez intenta cambiar una nota después del cierre de la calificación".

- **Fuente:** PLAN L110, L166; Borrador.
- **Relacionados:** [Cierre de la calificación](terminos-proyecto-zeek.md#cierre-de-la-calificación)

### Documentos públicos y privados

- **Qué pasa:** el término no existe en el plan ni en los issues. Se usó como ejemplo de práctica (tabla de decisión) y el borrador lo redactó como propuesta futura (§11).
- ❓ Pregunta abierta para Esteban (PM): queda pendiente de confirmar qué significa el término y de dónde salió.

> **Ejemplo:** "un CV (currículum vitae) privado que solo ve el admin" es 🔮 Supuesto del borrador, no una regla.

- **Fuente:** Borrador §11; Resumen conceptos QA §7.
- **Relacionados:** [Documentos públicos y privados](terminos-proyecto-zeek.md#documentos-públicos-y-privados)

### Celdas sin definir en la matriz de acceso

- **Qué pasa:** la matriz de [Matriz de acceso por ruta](roles-y-usuarios.md#matriz-de-acceso-por-ruta) tiene celdas ❓: qué ven el juez y el admin en `/perfil`, si el admin ve `/jueces`, si un juez puede abrir `/buscar-equipo` o `/proyecto`, qué pasa si alguien con sesión abre `/recuperar` o `/invitacion/[token]`. El README dice que `/registro` y `/login` redirigen a `/perfil` con cualquier sesión, lo que choca con lo anterior si jueces y admins no tienen perfil.
- ❓ Pregunta abierta para Esteban (PM): queda pendiente de confirmar.

> **Ejemplo:** un juez con sesión abre `/login`: el README dice que lo manda a `/perfil`, pero el plan dice que `/perfil` es de participantes. ¿Qué debe ver?

- **Fuente:** PLAN L175–193; README.md ("Rutas y roles").
- **Relacionados:** [Juez](roles-y-usuarios.md#juez), [Admin](roles-y-usuarios.md#admin)

### Cómo se hace una solicitud directa al servidor

- **Qué pasa:** el borrador tiene más de 100 casos de nivel `API` o `UI E2E y API` (API: Application Programming Interface, interfaz de programación). Pero el proyecto casi no tiene rutas `/api`: los cambios pasan por server actions de Next.js, que no tienen una dirección pública fácil de llamar.
- ❓ Pregunta abierta para Esteban (PM) (técnica, para que Esteban la pase a Diego): ¿cómo debe QA mandar una solicitud directa a una server action desde Playwright (por ejemplo, repitiendo la solicitud que hace el formulario) sin cambiar el stack? ¿O Diego prefiere que esos casos se cubran con pruebas de Vitest sobre los servicios (`src/lib/teams/service.ts`)?

> **Ejemplo:** CP-EQ-022 ("solicitudes directas sin sesión o sin permiso" para unirse o crear un equipo) no se puede automatizar hasta saber cómo llamar la acción sin el botón.

- **Fuente:** README.md ("Rutas y roles", punto 3); `src/app/equipo/actions.ts`; Borrador §0 ("Niveles").
- **Relacionados:** [Server action](terminos-tecnicos-del-stack.md#server-action), [Prueba de API](terminos-qa-y-pruebas.md#prueba-de-api)

### QA completo el 10 de diciembre

- **Qué pasa:** el calendario dice "Semana 2 · 10 dic · … QA completo" (PLAN L255), pero no explica qué es "completo".
- ❓ Pregunta abierta para Esteban (PM): ¿significa casos escritos (#36), E2E (End to End, de punta a punta) automatizados (#37 a #39), todos los casos ejecutados, o algo más? Se relaciona con los criterios de salida.

> **Ejemplo:** si "completo" = #36 a #39 cerrados, Jeshua necesita las pantallas de proyectos y jueces en `dev` varios días antes del 10-dic.

- **Fuente:** PLAN L255; issues #36–#39.
- **Relacionados:** [Criterios de salida](terminos-qa-y-pruebas.md#criterios-de-salida)
