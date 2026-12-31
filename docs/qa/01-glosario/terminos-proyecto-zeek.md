# Términos del proyecto ZEEK

> Entidades y conceptos del dominio (dominio = el "mundo" del negocio que la plataforma modela: eventos, equipos, proyectos, jueces) del Builder Passport. Todo sale de `docs/PLAN.md` (la fuente de verdad del proyecto) o del borrador de QA (Quality Assurance, aseguramiento de la calidad). Cuando algo solo aparece en el código y no en el plan, se dice. Lo no confirmado va como 🔮 Supuesto o ❓ Pregunta abierta para Esteban (PM, Project Manager o gerente de proyecto).

**Cómo leer cada término:** definición · cómo aplica en ZEEK · nombre técnico (tabla, campo o ruta exactos del plan) · ejemplo · fuente · relacionados.

**Cómo leer las fuentes:** `PLAN L41` significa `docs/PLAN.md`, línea 41, en la rama `dev` (el plan no cambió entre el commit `4c5fbd2`, que usó el borrador, y el `07db48a` del 4-dic-2026). `Borrador §3` es la sección 3 del borrador grande de QA. `#36` es el issue (tarea) 36 de GitHub.

Volver al índice: [índice del glosario](README.md)

---

## Organización, plataforma y evento

### ZEEK

- **Definición:** comunidad sin fines de lucro de Costa Rica que organiza el Builder Challenge y es dueña del Builder Passport. El código la describe como la comunidad que "impulsa a builders con educación, comunidad y oportunidades".
- **Cómo aplica en ZEEK:** es el cliente del proyecto. Sus organizadores son los admins de la plataforma, y ZEEK confirma las fechas del challenge.
- **Nombre técnico:** no tiene tabla; aparece en textos de la interfaz.

> **Ejemplo:** "las fechas del challenge están por confirmar con ZEEK" significa que ni el equipo ni QA pueden fijarlas solos.

- **Fuente:** PLAN L10, L48; `src/lib/seo/faq.ts` (descripción de la comunidad).
- **Relacionados:** [ZEEKCR](#zeekcr), [Admin](roles-y-usuarios.md#admin), [Builder](#builder)

### ZEEKCR

- **Definición:** nombre de la organización de ZEEK en GitHub, donde viven el repositorio `ZEEKCR/builder-passport` y el tablero (Project) "Builder Passport".
- **Cómo aplica en ZEEK:** todo el trabajo público de QA se lee de ahí, en modo lectura para QR (Quality Robot, el asistente de QA de Jeshua).

> **Ejemplo:** el issue #36 ("Plan de casos de prueba") vive en `github.com/ZEEKCR/builder-passport/issues/36`.

- **Fuente:** PLAN L13; AGENTS.md.
- **Relacionados:** [Tablero del proyecto](#tablero-del-proyecto), [Issue](terminos-tecnicos-del-stack.md#issue)

### Builder Passport

- **Definición:** la plataforma donde los participantes crean su perfil, forman equipos de 3 a 6 personas y entregan sus proyectos; los jueces los revisan y califican, y ZEEK exporta la información para patrocinadores.
- **Cómo aplica en ZEEK:** es el sistema bajo prueba. Hoy sirve para un solo evento; a futuro será una plataforma permanente para varios eventos.

> **Ejemplo:** "probar el Builder Passport" significa probar registro, perfil, equipos, proyectos, cierre, jueces, galería y panel de admin.

- **Fuente:** PLAN L7, L9, L12.
- **Relacionados:** [Builder Passport permanente](#builder-passport-permanente), [Builder Challenge IID 2026](#builder-challenge-iid-2026)

### Builder Passport permanente

- **Definición:** visión a futuro: una plataforma de ZEEK para varios eventos, con insignias por participación. Por eso el modelo de datos se diseña "por evento" desde el primer día.
- **Cómo aplica en ZEEK:** no se construye en este lanzamiento; explica por qué casi todas las tablas tienen `event_id`.

> **Ejemplo:** la próxima hackathon será otro registro en `events`, no una base de datos nueva.

- **Fuente:** PLAN L12, L96.
- **Relacionados:** [Evento](#evento), [Insignias](#insignias), [Historial del pasaporte](#historial-del-pasaporte)

### Builder Challenge IID 2026

- **Definición:** el único evento que existe hoy en la plataforma. Es el challenge del Innovation & Impact Day.
- **Cómo aplica en ZEEK:** es el registro que crea `pnpm db:seed` (slug `builder-challenge-iid-2026`). Todas las pruebas del MVP (Minimum Viable Product, producto mínimo viable) ocurren dentro de este evento.
- **Nombre técnico:** fila de `events` con `name` = "Builder Challenge IID 2026".

> **Ejemplo:** el perfil muestra la etiqueta "Builder Challenge IID 2026" en la tarjeta del pasaporte.

- **Fuente:** PLAN L7, L39; `src/lib/db/constants.ts`; `src/components/passport-card.tsx`.
- **Relacionados:** [Evento](#evento), [Innovation and Impact Day](#innovation-and-impact-day), [Nombres y siglas del proyecto](abreviaturas-y-siglas.md#nombres-y-siglas-del-proyecto)

### Innovation and Impact Day

- **Definición:** el día o evento de ZEEK al que pertenece el Builder Challenge ("Builder Challenge del Innovation & Impact Day"). La sigla IID se deduce de ese nombre.
- **Cómo aplica en ZEEK:** da nombre al evento. El plan no define su fecha. 🔮 Supuesto: IID = Innovation & Impact Day (deducido de PLAN L7 y del nombre del evento; no está escrito como sigla en el plan).

> **Ejemplo:** "Builder Challenge IID 2026" se lee "Builder Challenge del Innovation & Impact Day 2026".

- **Fuente:** PLAN L7, L39.
- **Relacionados:** [Builder Challenge IID 2026](#builder-challenge-iid-2026), [Demo Day](#demo-day), [Fechas del challenge y Demo Day](terminos-por-confirmar.md#fechas-del-challenge-y-demo-day)

### Evento

- **Definición:** una edición de un challenge o hackathon. Hoy existe uno solo.
- **Cómo aplica en ZEEK:** el perfil es global; todo lo demás (equipos, proyectos, jueces, criterios) "cuelga" de un evento. Una persona puede estar en un solo equipo por evento.
- **Nombre técnico:** tabla `events` (id, name, slug, starts_at, submissions_close_at, status, live_url).

> **Ejemplo:** si en 2027 hay otro challenge, Ana conserva su perfil y puede unirse a un equipo nuevo en ese otro evento.

- **Fuente:** PLAN L39, L96, L103; Borrador §0 y §5.
- **Relacionados:** [Estado del evento](#estado-del-evento), [Cierre](#cierre), [Hackathon](#hackathon)

### Hackathon

- **Definición:** competencia corta en la que equipos construyen un proyecto de software. El plan usa "challenge" y "hackathon" como tipos de evento.
- **Cómo aplica en ZEEK:** el Builder Challenge es un evento de este tipo; el código también usa "hack" en los niveles de experiencia ("Es mi primera hack").

> **Ejemplo:** "La próxima hackathon será otro registro en `events`".

- **Fuente:** PLAN L39, L96; `src/lib/profiles/experience.ts`.
- **Relacionados:** [Evento](#evento), [Nivel de experiencia](#nivel-de-experiencia)

### Estado del evento

- **Definición:** estado del evento: `upcoming` (próximo), `open` (abierto) o `closed` (cerrado).
- **Cómo aplica en ZEEK:** junto con `submissions_close_at` decide si se puede editar. El plan no dice quién cambia el estado ni cuándo: está pendiente de confirmar con Esteban (PM, gerente de proyecto).
- **Nombre técnico:** `events.status`.

> **Ejemplo:** un evento `upcoming` todavía no recibe proyectos; uno `closed` ya no acepta cambios (lo último está pendiente de confirmar con Esteban).

- **Fuente:** PLAN L103; Borrador §5 (RF-CI-08).
- **Relacionados:** [Cierre](#cierre), [Cierre sin fecha en el código](terminos-por-confirmar.md#cierre-sin-fecha-en-el-código)

### Demo Day

- **Definición:** día en que los equipos presentan sus proyectos. El plan dice que su fecha está por confirmar con ZEEK.
- **Cómo aplica en ZEEK:** no tiene pantalla ni tabla. El issue #17 menciona "Demo Day el 12", pero el plan manda y dice "por confirmar".

> **Ejemplo:** QA no debe escribir un caso con "12 de diciembre" como fecha oficial del Demo Day hasta que Esteban la confirme.

- **Fuente:** PLAN L10; #17; Borrador.
- **Relacionados:** [Fechas del challenge y Demo Day](terminos-por-confirmar.md#fechas-del-challenge-y-demo-day)

### Live

- **Definición:** transmisión en vivo del evento. La plataforma solo muestra el link; la transmisión dentro de la plataforma está fuera de alcance.
- **Cómo aplica en ZEEK:** la página de inicio `/` muestra el link si `events.live_url` tiene valor; si está vacío, no se muestra.
- **Nombre técnico:** `events.live_url`.

> **Ejemplo:** con `live_url` vacío, la página de inicio no debe mostrar un botón "Ver live" roto.

- **Fuente:** PLAN L71, L103, L177; #17.
- **Relacionados:** [Fuera de alcance](#fuera-de-alcance), [Evento](#evento)

### Patrocinador

- **Definición:** empresa u organización que puede querer seguir trabajando con los proyectos o financiarlos. No tiene cuenta en la plataforma.
- **Cómo aplica en ZEEK:** recibe los datos exportados por ZEEK, solo de quienes aceptaron compartirlos.

> **Ejemplo:** el CSV (Comma-Separated Values, valores separados por comas) "solo con consentimiento" que ZEEK le entrega a un patrocinador no debe incluir a Beto si Beto no aceptó.

- **Fuente:** PLAN L9, L197, L206.
- **Relacionados:** [Consentimiento para patrocinadores](#consentimiento-para-patrocinadores), [Exportación de datos](#exportación-de-datos), [Patrocinador sin cuenta](roles-y-usuarios.md#patrocinador-sin-cuenta)

---

## Personas y perfil

### Builder

- **Definición:** palabra de la comunidad para la persona que construye (programa, diseña, crea) proyectos. En el código aparece en textos ("comunidad de builders").
- **Cómo aplica en ZEEK:** el plan **no** la usa como rol: el rol oficial es "Participante" (`participant`). En los documentos de QA conviene escribir "participante" para usar las palabras del plan.

> **Ejemplo:** en un caso de prueba se escribe "Como participante, quiero…", no "Como builder, quiero…".

- **Fuente:** `src/lib/seo/faq.ts`, `src/app/layout.tsx`; Resumen conceptos QA §2 ("usar las palabras del plan").
- **Relacionados:** [Participante](roles-y-usuarios.md#participante)

### Perfil

- **Definición:** los datos públicos y editables de una persona: `username`, foto, bio (máx. 280 caracteres), ciudad, organización, habilidades, links (GitHub, LinkedIn, portafolio) y "busco equipo".
- **Cómo aplica en ZEEK:** es global (uno por persona, para todos los eventos) y se crea al registrarse, en relación 1 a 1 con `users`. Se ve y se edita en `/perfil`.
- **Nombre técnico:** tabla `profiles`.

> **Ejemplo:** Ana escribe una bio de 280 caracteres y se guarda; con 281, el servidor la rechaza (CP-PF del borrador §2).

- **Fuente:** PLAN L96, L101, L182; Borrador §2.
- **Relacionados:** [Perfil público](#perfil-público), [Username](#username), [Habilidades](#habilidades), [Foto de perfil](#foto-de-perfil)

### Perfil público

- **Definición:** la vista del perfil de una persona que ven otros usuarios con sesión, sin el correo ni datos privados.
- **Cómo aplica en ZEEK:** ruta `/u/[username]`. Qué campos se muestran exactamente está pendiente de confirmar con Esteban (PM, gerente de proyecto).
- **Nombre técnico:** ruta `/u/[username]`.

> **Ejemplo:** Beto, con sesión, abre `/u/ana` y ve la bio y las habilidades de Ana, pero nunca su correo.

- **Fuente:** PLAN L183; #16; Borrador §2 (RF-PF-07, RNF-PF-01).
- **Relacionados:** [Perfil](#perfil), [Username](#username)

### Username

- **Definición:** nombre de usuario único de cada persona; forma parte del link del perfil público.
- **Cómo aplica en ZEEK:** el plan solo dice "único". El código (no el plan) ya fija de 3 a 30 caracteres, minúsculas, números y guion bajo, y unicidad sin distinguir mayúsculas; falta que Esteban (PM, gerente de proyecto) lo confirme.
- **Nombre técnico:** `profiles.username`.

> **Ejemplo:** si Ana ya usa `ana`, Beto no puede registrarse como `Ana` (la comparación ignora mayúsculas en el código actual).

- **Fuente:** PLAN L101; `src/lib/profiles/validation.ts`; `src/lib/db/schema.ts`; Borrador.
- **Relacionados:** [Perfil público](#perfil-público), [Reglas que el código ya fijó y el plan no](terminos-por-confirmar.md#reglas-que-el-código-ya-fijó-y-el-plan-no)

### Habilidades

- **Definición:** lista de habilidades técnicas o de otro tipo que la persona pone en su perfil.
- **Cómo aplica en ZEEK:** se muestran en `/buscar-equipo` para que los equipos encuentren integrantes, y salen en la exportación de participantes.
- **Nombre técnico:** `profiles.skills` (lista).

> **Ejemplo:** Carla pone "React, Diseño" y aparece en `/buscar-equipo` con esas dos habilidades.

- **Fuente:** PLAN L101, L137, L201; Borrador.
- **Relacionados:** [Busco equipo](#busco-equipo), [Exportación de datos](#exportación-de-datos)

### Foto de perfil

- **Definición:** imagen del perfil, guardada en Vercel Blob; máximo 2 MB (megabytes), solo JPG, PNG o WebP (formatos de imagen).
- **Cómo aplica en ZEEK:** si falta el token de Blob (`BLOB_READ_WRITE_TOKEN`), el perfil funciona sin foto. El tipo y el tamaño se validan en el servidor.

> **Ejemplo:** un PDF (Portable Document Format, formato de documento portátil) renombrado como `.jpg` debe rechazarse (CP del borrador §2).

- **Fuente:** PLAN L83, L112; Borrador §2 (RF-PF-05, RF-PF-06).
- **Relacionados:** [Vercel Blob](terminos-tecnicos-del-stack.md#vercel-blob), [Formatos, unidades y fechas](abreviaturas-y-siglas.md#formatos-unidades-y-fechas)

### Busco equipo

- **Definición:** interruptor del perfil que indica que la persona no tiene equipo y quiere uno.
- **Cómo aplica en ZEEK:** quien lo activa aparece en `/buscar-equipo` con sus habilidades; los admins usan esa lista para asignar personas a equipos con cupo.
- **Nombre técnico:** `profiles.looking_for_team` (booleano); ruta `/buscar-equipo`.

> **Ejemplo:** Carla activa "busco equipo" y el admin la asigna al equipo "Team Alfa", que tiene 4 miembros.

- **Fuente:** PLAN L101, L137–138, L186; Borrador §3.
- **Relacionados:** [Equipo](#equipo), [Admin](roles-y-usuarios.md#admin)

### Consentimiento para patrocinadores

- **Definición:** permiso de la persona para que ZEEK comparta sus datos con patrocinadores.
- **Cómo aplica en ZEEK:** se guarda en el registro (casilla) y se puede cambiar desde el perfil. Si es obligatorio marcarlo está pendiente de confirmar con Esteban (PM, gerente de proyecto).
- **Nombre técnico:** tabla `consents`, `type` = `share_with_sponsors`, `accepted` (booleano), `accepted_at`.

> **Ejemplo:** Beto no marca la casilla: puede usar la plataforma, pero no sale en el CSV "solo con consentimiento".

- **Fuente:** PLAN L58, L102, L121, L206; Borrador §2.
- **Relacionados:** [Patrocinador](#patrocinador), [Filtro solo con consentimiento](#filtro-solo-con-consentimiento)

### Nivel de experiencia

- **Definición:** dato del perfil que dice cuánta experiencia tiene la persona en hackathons: `first_hack`, `some_hackathon`, `agentic_builder` o `expert` (en pantalla: "New Dev", "Developer", "Experienced Dev", "Expert Dev").
- **Cómo aplica en ZEEK:** ⚠️ **existe en el código (PR #50, 4-dic-2026) pero no en el plan.** El plan manda; hay que confirmar si es parte oficial del perfil: está pendiente de confirmar con Esteban (PM, gerente de proyecto).
- **Nombre técnico:** `profiles.experience_level` (solo en el código).

> **Ejemplo:** Ana elige "Es mi primera hack" en el registro y su tarjeta muestra "New Dev".

- **Fuente:** `src/lib/profiles/experience.ts`; `drizzle/0002_onboarding-perfil.sql`.
- **Relacionados:** [Insignia de desarrollador](#insignia-de-desarrollador), [Nivel de experiencia e insignia de desarrollador](terminos-por-confirmar.md#nivel-de-experiencia-e-insignia-de-desarrollador)

### Insignia de desarrollador

- **Definición:** estrella "</>" que el código llama "insignia de desarrollador experto verificado"; se obtiene al responder bien 3 preguntas cortas de programación en el registro.
- **Cómo aplica en ZEEK:** ⚠️ **existe en el código pero no en el plan**, y el plan pone "insignias" en "Fuera de alcance". Puede chocar con el borrador §9, que dice que no hay ninguna insignia en el MVP: está pendiente de confirmar con Esteban (PM, gerente de proyecto).
- **Nombre técnico:** `profiles.dev_badge` (booleano, solo en el código).

> **Ejemplo:** si Ana responde "booleano", "bucle" y "cadena", su perfil muestra la estrella; QA no sabe todavía si eso es una función aprobada o un defecto de alcance.

- **Fuente:** `src/components/dev-badge.tsx`; `src/lib/profiles/experience.ts`; PLAN L71.
- **Relacionados:** [Insignias](#insignias), [Fuera de alcance](#fuera-de-alcance), [Nivel de experiencia e insignia de desarrollador](terminos-por-confirmar.md#nivel-de-experiencia-e-insignia-de-desarrollador)

---

## Equipos

### Equipo

- **Definición:** grupo de 3 a 6 participantes de un mismo evento.
- **Cómo aplica en ZEEK:** cualquier participante sin equipo puede crear uno y queda como lead. Máximo 6 miembros. Un equipo de 1 o 2 puede existir "mientras se arma", pero para enviar el proyecto necesita entre 3 y 6. Una persona, un equipo por evento. Jueces y admins no pueden estar en equipos.
- **Nombre técnico:** tablas `teams` y `team_members`; rutas `/equipo` y `/equipo/unirse/[código]`.

> **Ejemplo:** (valores límite) con 6 miembros, el séptimo no puede entrar; con 2, el equipo existe pero no puede enviar.

- **Fuente:** PLAN L41, L104–105, L136–148; Borrador §3.
- **Relacionados:** [Lead](roles-y-usuarios.md#lead), [Miembro](roles-y-usuarios.md#miembro), [Código de invitación](#código-de-invitación), [Equipo archivado](#equipo-archivado)

### Integrante

- **Definición:** persona que pertenece a un equipo. El plan usa "miembro" e "integrante" como sinónimos.
- **Cómo aplica en ZEEK:** cada integrante tiene un rol dentro del equipo (`lead` o `member`) y una fecha de entrada (`joined_at`), que decide quién es el "miembro más antiguo".
- **Nombre técnico:** fila de `team_members` (team_id, user_id, role, joined_at).

> **Ejemplo:** la exportación de equipos lista los "integrantes con correo".

- **Fuente:** PLAN L105, L144, L202.
- **Relacionados:** [Miembro](roles-y-usuarios.md#miembro), [Lead](roles-y-usuarios.md#lead)

### Código de invitación

- **Definición:** código de 8 caracteres, único, que se genera al crear un equipo y sirve para unirse.
- **Cómo aplica en ZEEK:** los demás se unen con el código o con el link `/equipo/unirse/[código]`. El lead puede regenerarlo. Qué caracteres usa y si distingue mayúsculas está pendiente de confirmar con Esteban (PM, gerente de proyecto). (el código actual usa mayúsculas y dígitos sin 0, 1, I ni O).
- **Nombre técnico:** `teams.invite_code`.

> **Ejemplo:** Ana crea "Team Alfa" y comparte `/equipo/unirse/K7M2QX9P`; Beto lo abre y entra.

- **Fuente:** PLAN L104, L139–140, L145; `src/lib/teams/service.ts`; Borrador.
- **Relacionados:** [Equipo](#equipo), [Lead](roles-y-usuarios.md#lead)

### Equipo archivado

- **Definición:** equipo que quedó sin miembros. No se borra: se marca con fecha de archivo.
- **Cómo aplica en ZEEK:** si sale el último integrante, el equipo se archiva. Qué pasa con su proyecto está pendiente de confirmar con Esteban (PM, gerente de proyecto).
- **Nombre técnico:** `teams.archived_at`.

> **Ejemplo:** Ana es la única integrante de "Team Beta" y sale; "Team Beta" queda con `archived_at` lleno.

- **Fuente:** PLAN L104, L144; Borrador.
- **Relacionados:** [Equipo](#equipo)

### Miembro más antiguo

- **Definición:** el integrante con la fecha de entrada (`joined_at`) más vieja, sin contar al lead que sale.
- **Cómo aplica en ZEEK:** si sale el lead, el rol `lead` pasa a esta persona. El empate está pendiente de confirmar con Esteban (PM, gerente de proyecto).

> **Ejemplo:** Beto entró el 3-dic y Carla el 4-dic; si Ana (lead) sale, Beto queda como lead.

- **Fuente:** PLAN L144; Borrador.
- **Relacionados:** [Lead](roles-y-usuarios.md#lead)

---

## Proyectos y cierre

### Proyecto

- **Definición:** lo que entrega un equipo. Uno por equipo por evento.
- **Cómo aplica en ZEEK:** nace en `draft` cuando el equipo lo crea y cualquier miembro lo edita. Para enviarlo se exige nombre, problema, solución, `repo_url` válida y equipo de 3 a 6.
- **Nombre técnico:** tabla `projects` (name, problem, solution, repo_url, demo_url, video_url, slides_url, status, submitted_at, updated_at); rutas `/proyecto` (mi proyecto), `/proyectos` y `/proyectos/[id]`.

> **Ejemplo:** "Team Alfa" no puede enviar su proyecto si `repo_url` está vacío.

- **Fuente:** PLAN L43, L106, L150–156; Borrador §4.
- **Relacionados:** [Borrador](#borrador), [Enviado](#enviado), [Cierre](#cierre), [Links del proyecto](#links-del-proyecto)

### Borrador

- **Definición:** proyecto que todavía no se envió.
- **Cómo aplica en ZEEK:** un proyecto en `draft` al cierre no participa y no aparece a los jueces. Un proyecto enviado vuelve a `draft` si su equipo baja de 3 miembros.
- **Nombre técnico:** `projects.status` = `draft`.

> **Ejemplo:** "Team Alfa" tenía su proyecto `submitted` con 3 miembros; Carla sale, quedan 2, y el proyecto vuelve a `draft` con un aviso.

- **Fuente:** PLAN L44, L147, L156; Borrador §4.
- **Relacionados:** [Enviado](#enviado), [Transición de estados](terminos-qa-y-pruebas.md#transición-de-estados)

### Enviado

- **Definición:** proyecto que cumple los requisitos y fue enviado.
- **Cómo aplica en ZEEK:** se puede seguir editando y reenviando hasta el cierre; `submitted_at` guarda el último envío. Solo los proyectos `submitted` los ven los jueces.
- **Nombre técnico:** `projects.status` = `submitted`; `projects.submitted_at`.

> **Ejemplo:** "Team Alfa" envía el lunes y reenvía el martes: `submitted_at` queda con la hora del martes.

- **Fuente:** PLAN L45, L153–154; Borrador §4.
- **Relacionados:** [Borrador](#borrador), [Cierre](#cierre)

### Links del proyecto

- **Definición:** direcciones web del proyecto: repositorio (`repo_url`, obligatorio para enviar), demo (`demo_url`), video (`video_url`) y presentación (`slides_url`).
- **Cómo aplica en ZEEK:** los videos nunca se suben: solo se guarda el link (YouTube, Loom o Drive). Qué es una "`repo_url` válida" está pendiente de confirmar con Esteban (PM, gerente de proyecto).

> **Ejemplo:** "Team Alfa" pega un link de YouTube en `video_url`; no hay botón para subir un `.mp4`.

- **Fuente:** PLAN L106, L113, L153; Borrador.
- **Relacionados:** [Proyecto](#proyecto), [Siglas técnicas y web](abreviaturas-y-siglas.md#siglas-técnicas-y-web)

### Cierre

- **Definición:** fecha y hora después de la cual nada se puede editar.
- **Cómo aplica en ZEEK:** después de `submissions_close_at` ningún proyecto se puede crear, editar ni enviar, y nadie entra ni sale de un equipo. La comparación usa la hora del servidor. El plan dice que se carga a las 23:59 de Costa Rica, guardado en UTC (Coordinated Universal Time, tiempo universal coordinado), y que nunca se escribe fijo en el código. La fecha real está abierta: está pendiente de confirmar con Esteban (PM, gerente de proyecto).
- **Nombre técnico:** `events.submissions_close_at`; en el código, las funciones `eventIsOpen()` e `isPastClose()` (el issue #25 pedía `isEventClosed()`).

> **Ejemplo:** (valores límite) con cierre a las 23:59 de Costa Rica, a las 23:58 Ana todavía edita y a las 00:00 el servidor rechaza el cambio; el instante exacto está pendiente de confirmar con Esteban.

- **Fuente:** PLAN L46, L92, L103, L146, L155; #25; Borrador §5; `src/lib/events/service.ts`.
- **Relacionados:** [Estado del evento](#estado-del-evento), [timestamptz](terminos-tecnicos-del-stack.md#timestamptz), [Cierre sin fecha en el código](terminos-por-confirmar.md#cierre-sin-fecha-en-el-código)

### Cierre automático de entregas

- **Definición:** que el sistema bloquee solo, sin que nadie apriete un botón, toda edición o envío de proyectos al pasar `submissions_close_at`.
- **Cómo aplica en ZEEK:** es el issue #25, responsabilidad de José Julián. QA lo prueba con fechas simuladas en un preview, nunca en producción con datos reales.

> **Ejemplo:** en un preview se pone el cierre 2 minutos en el futuro y se comprueba que, pasados esos 2 minutos, el botón "Enviar" y la solicitud directa al servidor fallan.

- **Fuente:** PLAN L61, L237; #25; Borrador §0 ("Fechas simuladas") y §5.
- **Relacionados:** [Cierre](#cierre), [Despliegue de prueba](terminos-tecnicos-del-stack.md#despliegue-de-prueba)

---

## Jueces y calificación

### Asignación de juez

- **Definición:** registro que dice qué jueces califican qué evento.
- **Cómo aplica en ZEEK:** un juez solo ve los proyectos `submitted` del evento que tiene asignado. El borrador supone que la asignación se crea al aceptar la invitación (#32).
- **Nombre técnico:** tabla `judge_assignments` (event_id, user_id).

> **Ejemplo:** un juez sin fila en `judge_assignments` para el Builder Challenge no debería ver ningún proyecto.

- **Fuente:** PLAN L108, L165; #32; Borrador §6 (RF-AU-11).
- **Relacionados:** [Juez](roles-y-usuarios.md#juez), [Criterios de calificación](#criterios-de-calificación)

### Criterios de calificación

- **Definición:** los aspectos con que se califica cada proyecto. Los oficiales son 5: Problema, Solución, Ejecución técnica, Impacto y Presentación (cómo el equipo comunica su proyecto: pitch, demo, video y slides).
- **Cómo aplica en ZEEK:** se cargan con un script en la tabla `criteria`; el juez pone una nota de 1 a 5 en cada uno.
- **Nombre técnico:** tabla `criteria` (id, event_id, name, description, order).

> **Ejemplo:** el caso CP-JZ-016 comprueba que hay exactamente 5 criterios con esos nombres y que correr el script dos veces no los duplica.

- **Fuente:** PLAN L109, L169; #22; Borrador §6.
- **Relacionados:** [Nota](#nota), [Idempotencia](terminos-qa-y-pruebas.md#idempotencia)

### Nota

- **Definición:** la calificación de un juez a un proyecto en un criterio: un número del 1 al 5, con comentario opcional.
- **Cómo aplica en ZEEK:** hay una sola nota por (proyecto, juez, criterio). Cada juez ve solo sus notas; los participantes nunca ven notas. Si debe ser entera o se permite guardar parcial está pendiente de confirmar con Esteban (PM, gerente de proyecto).
- **Nombre técnico:** tabla `scores` (project_id, judge_id, criterion_id, value, comment, updated_at).

> **Ejemplo:** (valores límite) 1 y 5 se aceptan; 0 y 6 se rechazan en el servidor.

- **Fuente:** PLAN L110, L166–167; Borrador §6.
- **Relacionados:** [Promedio](#promedio), [Cierre de la calificación](#cierre-de-la-calificación)

### Promedio

- **Definición:** promedio de notas por proyecto y por criterio, más cuántos jueces calificaron cada proyecto.
- **Cómo aplica en ZEEK:** solo lo ve el admin. Decimales, redondeo y peso de los criterios están pendientes de confirmar con Esteban (PM, gerente de proyecto).

> **Ejemplo:** dos jueces ponen 4 y 5 en "Impacto": el admin ve 4,5 en ese criterio (el redondeo está por confirmar).

- **Fuente:** PLAN L168, L204; Borrador.
- **Relacionados:** [Nota](#nota), [Admin](roles-y-usuarios.md#admin)

### Cierre de la calificación

- **Definición:** momento en que un admin "cierra la calificación" y los jueces ya no pueden cambiar sus notas.
- **Cómo aplica en ZEEK:** el plan lo menciona, pero el modelo de datos no tiene campo ni estado para guardarlo: está pendiente de confirmar con Esteban (PM, gerente de proyecto). No confundir con el [Cierre](#cierre) de entregas.

> **Ejemplo:** el cierre de entregas puede ser el día X y el cierre de la calificación días después; son dos cierres distintos.

- **Fuente:** PLAN L166; Borrador.
- **Relacionados:** [Nota](#nota), [Cierre de la calificación sin campo](terminos-por-confirmar.md#cierre-de-la-calificación-sin-campo)

### Plan B de los jueces

- **Definición:** alternativa si la calificación en la plataforma falla: los jueces califican sobre el archivo de proyectos en Excel.
- **Cómo aplica en ZEEK:** depende de la exportación de proyectos, que es "comodín".

> **Ejemplo:** si el 15-dic falla `/jueces`, el admin descarga el CSV de proyectos y lo reparte a los jueces.

- **Fuente:** PLAN L203, L205.
- **Relacionados:** [Exportación de datos](#exportación-de-datos), [Comodín](#comodín)

---

## Galería, panel de admin y exportación

### Galería de proyectos

- **Definición:** lista pública (para usuarios con sesión) de los proyectos enviados, con su detalle.
- **Cómo aplica en ZEEK:** antes del cierre cada participante ve solo el proyecto de su equipo, y jueces y admins ven todos los enviados. Después del cierre, todos los usuarios con sesión ven la galería. El propio plan tiene pendiente confirmarlo con Esteban (PM, gerente de proyecto).
- **Nombre técnico:** rutas `/proyectos` y `/proyectos/[id]`; función `getVisibleProjects()`.

> **Ejemplo:** antes del cierre, Ana abre `/proyectos/[id de B]` (proyecto de otro equipo) y no debe verlo.

- **Fuente:** PLAN L62, L158–161, L188–189, L337; #25, #26; Borrador §7.
- **Relacionados:** [Cierre](#cierre), [Tabla de decisión](terminos-qa-y-pruebas.md#tabla-de-decisión)

### Panel de admin

- **Definición:** zona de la plataforma solo para admins, para ver y editar participantes, equipos y proyectos, mover personas entre equipos, invitar jueces y exportar.
- **Cómo aplica en ZEEK:** rutas `/admin`, `/admin/participantes`, `/admin/equipos`, `/admin/proyectos`, `/admin/jueces` y `/admin/exportar`. Cualquier otro rol ve 404. Responsable: Katheryn.

> **Ejemplo:** un participante que escribe `/admin` en el navegador ve "Página no encontrada", no el panel.

- **Fuente:** PLAN L65, L123, L127, L192–193, L238; Borrador §8.
- **Relacionados:** [Admin](roles-y-usuarios.md#admin), [Exportación de datos](#exportación-de-datos)

### Exportación de datos

- **Definición:** descarga en un clic, en cualquier momento, de la información para ZEEK y patrocinadores, en archivos CSV en UTF-8 (codificación Unicode de 8 bits) con BOM (Byte Order Mark, marca de orden de bytes) para que Excel muestre bien las tildes.
- **Cómo aplica en ZEEK:** en `/admin/exportar`, un botón por archivo. Participantes y equipos son obligatorios (15-dic); proyectos y notas de jueces son comodín (20-dic). El nombre lleva fecha, por ejemplo `participantes-2026-12-15.csv`.

> **Ejemplo:** el admin descarga `participantes-2026-12-15.csv`, lo abre en Excel y "José Peña" se ve con tilde y eñe.

- **Fuente:** PLAN L65–66, L195–206; Borrador §8.
- **Relacionados:** [Filtro solo con consentimiento](#filtro-solo-con-consentimiento), [Siglas técnicas y web](abreviaturas-y-siglas.md#siglas-técnicas-y-web)

### Filtro solo con consentimiento

- **Definición:** opción de la exportación que excluye a quien no aceptó compartir sus datos con patrocinadores.
- **Cómo aplica en ZEEK:** se usa antes de entregar datos a un patrocinador. Qué significa en el CSV de equipos y de proyectos está pendiente de confirmar con Esteban (PM, gerente de proyecto).

> **Ejemplo:** con el filtro activo, Beto (sin consentimiento) no aparece en el CSV de participantes.

- **Fuente:** PLAN L206; Borrador.
- **Relacionados:** [Consentimiento para patrocinadores](#consentimiento-para-patrocinadores), [Exportación de datos](#exportación-de-datos)

### Copiar link

- **Definición:** botón del panel de admin que copia el link de una invitación o de recuperación de contraseña, para mandarlo a mano por WhatsApp mientras el dominio no esté conectado.
- **Cómo aplica en ZEEK:** cuando el dominio esté conectado, los mismos links salen también por correo (Resend).

> **Ejemplo:** el admin invita a un juez, presiona "Copiar link" y le manda `/invitacion/[token]` por WhatsApp.

- **Fuente:** PLAN L128; #32; Borrador §1 (RF-AU-13).
- **Relacionados:** [Dominio](#dominio), [Invitación](#invitación)

### Invitación

- **Definición:** registro con el que un admin invita a una persona como juez o como admin; lleva un token único y vence a los 7 días.
- **Cómo aplica en ZEEK:** el invitado abre `/invitacion/[token]` y crea su contraseña. Si el token es de un solo uso y qué pasa al vencer está pendiente de confirmar con Esteban (PM, gerente de proyecto).
- **Nombre técnico:** tabla `invitations` (email, role, token, expires_at, accepted_at, created_by).

> **Ejemplo:** (valores límite) una invitación creada el 1-dic se prueba el día 6 (sirve), el día 7 (borde, por confirmar) y el día 8 (no sirve).

- **Fuente:** PLAN L107, L122–123, L181, L336; Borrador §1.
- **Relacionados:** [Juez](roles-y-usuarios.md#juez), [Invitado](roles-y-usuarios.md#invitado), [Token](terminos-tecnicos-del-stack.md#token)

### Primer admin

- **Definición:** la primera cuenta de admin, que no puede ser invitada por nadie; se crea con el script `pnpm seed:admin` usando la variable `SEED_ADMIN_EMAIL`.
- **Cómo aplica en ZEEK:** los demás admins los invita un admin, igual que a los jueces.

> **Ejemplo:** el caso CP-AU-027 corre el script dos veces y comprueba que no se crea un segundo admin duplicado.

- **Fuente:** PLAN L123; #29; Borrador §1 (RF-AU-12).
- **Relacionados:** [Admin](roles-y-usuarios.md#admin), [Script de seed](terminos-tecnicos-del-stack.md#script-de-seed)

### Dominio

- **Definición:** la dirección web propia de la plataforma, distinta de la URL (Uniform Resource Locator, dirección web) gratis de Vercel. El plan no dice cuál será.
- **Cómo aplica en ZEEK:** mientras no esté conectado, no se pueden enviar correos a cualquier dirección; por eso existe "Copiar link". Está pendiente en el issue #42 y en "Decisiones pendientes" del plan.

> **Ejemplo:** sin dominio, la recuperación de contraseña se prueba copiando el link desde el panel o desde la consola del servidor en local.

- **Fuente:** PLAN L91, L128, L260, L333; #42; README.md ("Autenticación").
- **Relacionados:** [Copiar link](#copiar-link), [Resend](terminos-tecnicos-del-stack.md#resend)

---

## Alcance y prioridades

### Obligatorio

- **Definición:** prioridad de una funcionalidad que tiene que estar en producción el 15 de diciembre de 2026, si es posible, y siempre antes del 1 de enero de 2027.
- **Cómo aplica en ZEEK:** los 158 casos del MVP cubren funcionalidades obligatorias (y las comodín de exportación).

> **Ejemplo:** "Equipos: crear, unirse con código, salir, lista de busco equipo" es obligatorio.

- **Fuente:** PLAN L52–65.
- **Relacionados:** [Comodín](#comodín), [Opcional](#opcional), [Gestión y proceso de QA](abreviaturas-y-siglas.md#gestión-y-proceso-de-qa)

### Comodín

- **Definición:** prioridad de algo que se intenta tener el 15 de diciembre, pero si no llega se termina a más tardar el 20 de diciembre sin afectar el lanzamiento. También es una etiqueta (`comodín`) en GitHub.
- **Cómo aplica en ZEEK:** son comodín la exportación de proyectos y notas de jueces (#35) y, según el calendario y la etiqueta del issue #21, el modo oscuro (la tabla de alcance lo marca como "Opcional").

> **Ejemplo:** si el 15-dic no está la exportación de notas, se lanza igual y se termina antes del 20-dic.

- **Fuente:** PLAN L66, L69, L257; etiquetas de GitHub.
- **Relacionados:** [Obligatorio](#obligatorio), [Plan B de los jueces](#plan-b-de-los-jueces)

### Opcional

- **Definición:** prioridad de algo sin fecha, que solo se hace si sobra tiempo.
- **Cómo aplica en ZEEK:** el modo oscuro es opcional en la tabla de alcance (aunque el calendario lo pone como comodín del 20-dic, y el código ya lo trae).

> **Ejemplo:** si el modo oscuro falla, no bloquea el lanzamiento.

- **Fuente:** PLAN L67, L210, L257; README.md ("Diseño").
- **Relacionados:** [Modo oscuro](#modo-oscuro), [Comodín](#comodín)

### Modo oscuro

- **Definición:** tema visual oscuro de la interfaz, además del tema claro principal.
- **Cómo aplica en ZEEK:** la preferencia se guarda en el navegador (`localStorage`, clave `zeek-theme`). El tema principal es claro.

> **Ejemplo:** un caso de accesibilidad revisa el contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines) también en modo oscuro.

- **Fuente:** PLAN L67, L210; README.md ("Diseño"); #21.
- **Relacionados:** [Opcional](#opcional), [Siglas técnicas y web](abreviaturas-y-siglas.md#siglas-técnicas-y-web)

### Identidad visual

- **Definición:** reglas de diseño del plan: tema principal claro; colores como variables CSS (Cascading Style Sheets, hojas de estilo en cascada); paleta ZEEK violeta `#6335ED`, verde `#01E576`, blanco `#F7F7F7` y negro `#161616`, con degradados suaves de acento; tipografías Geist (títulos y texto) e IBM Plex Mono (etiquetas y datos); estilo minimalista y editorial; diseño primero para celular.
- **Cómo aplica en ZEEK:** QA lo revisa con inspección (colores, tipografías, contraste AA) y en celular a 360 px. El sistema visual es de Derling (#14).

> **Ejemplo:** un botón con un verde distinto de `#01E576` o con una tipografía que no sea Geist es un defecto visual de prioridad baja.

- **Fuente:** PLAN L173, L208–216; README.md ("Diseño").
- **Relacionados:** [Modo oscuro](#modo-oscuro), [Tailwind CSS](terminos-tecnicos-del-stack.md#tailwind-css), [Problem First](terminos-por-confirmar.md#problem-first)

### Fuera de alcance

- **Definición:** lista de lo que **no** se hace en este lanzamiento: insignias, historial del pasaporte entre eventos, contador de commits, Build Receipt, landing page del evento, transmisión en vivo dentro de la plataforma (solo el link), chat o mensajes entre usuarios, notificaciones push, login con Google u otras redes y subida de videos.
- **Cómo aplica en ZEEK:** el plan prohíbe agregar estas funciones. Para QA, una función de esta lista que aparezca en producción es un defecto de alcance. Ojo: el código ya trae login con Google y una insignia de desarrollador: está pendiente de confirmar con Esteban (PM, gerente de proyecto).

> **Ejemplo:** un botón "Subir video" en `/proyecto` sería un defecto de alcance.

- **Fuente:** PLAN L29, L71; AGENTS.md ("Reglas").
- **Relacionados:** [Insignias](#insignias), [Historial del pasaporte](#historial-del-pasaporte), [Login con Google](terminos-por-confirmar.md#login-con-google)

### Insignias

- **Definición:** reconocimientos por participación que el Builder Passport permanente tendría; el plan dice que se agregarán después con una tabla nueva.
- **Cómo aplica en ZEEK:** ⚠️ propuesta futura fuera del alcance actual (prefijo `IN`, borrador §9). Las tablas `badges` y `user_badges` son 🔮 Supuesto del borrador, no del plan.

> **Ejemplo:** "Ana obtiene la insignia de proyecto enviado" es un caso CP-IN de prioridad `Futura`, que no se ejecuta en el MVP.

- **Fuente:** PLAN L12, L71, L96; Borrador §9.
- **Relacionados:** [Insignia de desarrollador](#insignia-de-desarrollador), [Fuera de alcance](#fuera-de-alcance), [Prefijos de área](abreviaturas-y-siglas.md#prefijos-de-área)

### Historial del pasaporte

- **Definición:** registro de la participación de una persona a lo largo de varios eventos.
- **Cómo aplica en ZEEK:** ⚠️ propuesta futura fuera del alcance actual (prefijo `HI`, borrador §10). La ruta `/historial` y una posible tabla `passport_history` son 🔮 Supuesto del borrador; la propuesta principal es una vista sobre `events`, `team_members`, `teams` y `projects`.

> **Ejemplo:** "ver en mi perfil que participé en 2026 y 2027" no se prueba en este lanzamiento.

- **Fuente:** PLAN L71; Borrador §10.
- **Relacionados:** [Builder Passport permanente](#builder-passport-permanente), [Prefijos de área](abreviaturas-y-siglas.md#prefijos-de-área)

### Documentos públicos y privados

- **Definición:** idea de subir archivos (por ejemplo, un CV (currículum vitae)) y marcarlos como públicos o privados.
- **Cómo aplica en ZEEK:** ⚠️ propuesta futura fuera del alcance actual (prefijo `DO`, borrador §11). **No existe en el plan ni en los issues**; la tabla `documents` es 🔮 Supuesto. Se usó como ejemplo de práctica en la tabla de decisión.

> **Ejemplo:** la tabla de decisión "rol × visibilidad" del resumen de conceptos usa documentos públicos y privados solo para practicar.

- **Fuente:** Borrador §11; Resumen conceptos QA §7.
- **Relacionados:** [Documentos públicos y privados](terminos-por-confirmar.md#documentos-públicos-y-privados), [Prefijos de área](abreviaturas-y-siglas.md#prefijos-de-área)

---

## Modelo de datos (referencia rápida)

Nombres exactos de `docs/PLAN.md` (L100–110). El plan exige usar estos nombres tal cual (PLAN L28). La columna "Responsable" sale de "Qué es de cada quien" (PLAN L233–240).

| Tabla               | Para qué          | Campos (plan)                                                                                                                                                         | Reglas clave                                                                            | Responsable |
| ------------------- | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------- |
| `users`             | Cuenta y rol      | id, email (único), name, role (`participant`, `judge`, `admin`), created_at                                                                                           | Las tablas de sesión y cuentas las crea Better Auth                                     | Diego       |
| `profiles`          | Perfil global     | user_id, username (único), photo_url, bio (máx. 280), city, organization, skills (lista), github_url, linkedin_url, portfolio_url, looking_for_team (booleano)        | 1 a 1 con `users`; se crea al registrarse                                               | Diego       |
| `consents`          | Consentimiento    | id, user_id, type (`share_with_sponsors`), accepted (booleano), accepted_at                                                                                           | Se guarda en el registro; se cambia desde el perfil                                     | Diego       |
| `events`            | Evento            | id, name, slug, starts_at, submissions_close_at, status (`upcoming`, `open`, `closed`), live_url                                                                      | Hoy uno solo; cierre a las 23:59 de Costa Rica guardado en UTC; nunca fijo en el código | Diego       |
| `teams`             | Equipo            | id, event_id, name, description, invite_code (único, 8 caracteres), created_by, created_at, archived_at                                                               | Pertenece a un evento                                                                   | Diego       |
| `team_members`      | Integrantes       | team_id, user_id, role (`lead`, `member`), joined_at                                                                                                                  | Único por (user_id, evento)                                                             | Diego       |
| `projects`          | Proyecto          | id, team_id (único por evento), event_id, name, problem, solution, repo_url, demo_url, video_url, slides_url, status (`draft`, `submitted`), submitted_at, updated_at | Un proyecto por equipo                                                                  | José Julián |
| `invitations`       | Invitaciones      | id, email, role (`judge`, `admin`), token (único), expires_at, accepted_at, created_by                                                                                | Vence a los 7 días                                                                      | Katheryn    |
| `judge_assignments` | Jueces por evento | event_id, user_id                                                                                                                                                     | Qué jueces califican qué evento                                                         | José Julián |
| `criteria`          | Criterios         | id, event_id, name, description, order                                                                                                                                | Se cargan con un script                                                                 | José Julián |
| `scores`            | Notas             | id, project_id, judge_id, criterion_id, value (1 a 5), comment, updated_at                                                                                            | Único por (project_id, judge_id, criterion_id)                                          | José Julián |

> **Ejemplo:** "Único por (project_id, judge_id, criterion_id)" se prueba así: la jueza Laura guarda dos veces la nota de "Impacto" del mismo proyecto y debe quedar **una** nota (la última), no dos.

**En el código, pero no en el plan (al 4-dic-2026):** `profiles.experience_level`, `profiles.dev_badge` y las tablas propias de Better Auth (`sessions`, `accounts`, `verifications`). Las tablas `projects`, `invitations`, `judge_assignments`, `criteria` y `scores` todavía no existen en `src/lib/db/schema.ts` (llegan con #22, #23 y #29). Ver [Nivel de experiencia e insignia de desarrollador](terminos-por-confirmar.md#nivel-de-experiencia-e-insignia-de-desarrollador).

### Nombres propuestos en la propuesta futura

⚠️ **Propuesta futura fuera del alcance actual.** Ninguno existe en el plan; todos son 🔮 Supuesto del borrador (§9 a §11) para conversar con Esteban.

| Nombre propuesto                                                                                                                                                                                      | Área            | Qué sería                                       |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ----------------------------------------------- |
| `badges` (campo `kind`: `participation`, `submission`, `prize`)                                                                                                                                       | IN (Insignias)  | Catálogo de tipos de insignia                   |
| `user_badges` (`user_id`, `badge_id`, `event_id`, `granted_at`)                                                                                                                                       | IN              | Insignias otorgadas                             |
| `/insignias`                                                                                                                                                                                          | IN              | Ruta que **no** debe existir hoy                |
| `/historial` (ruta propuesta, una de varias opciones); `passport_history` (tabla alternativa, solo si no se usa una vista sobre las tablas actuales)                                                  | HI (Historial)  | Dónde se vería y cómo se guardaría el historial |
| `documents` (`scope`: `project` o `profile`; `project_id` o el id del perfil; `visibility`: `private` o `public`; `file_name`, `content_type`, `size_bytes`, `blob_url`, `uploaded_by`, `created_at`) | DO (Documentos) | Archivos públicos o privados                    |

> **Ejemplo:** si alguien encuentra la ruta `/insignias` en el despliegue del 15-dic, se reporta como defecto de alcance (Borrador §9).

- **Fuente:** Borrador §9.1, §10.1, §11.1.
- **Relacionados:** [Insignias](#insignias), [Historial del pasaporte](#historial-del-pasaporte), [Documentos públicos y privados](#documentos-públicos-y-privados)

---

## Forma de trabajo del proyecto

### Fuente de verdad

- **Definición:** el documento que manda cuando hay dudas o contradicciones: `docs/PLAN.md`.
- **Cómo aplica en ZEEK:** si el código y el plan no coinciden, manda el plan; si algo no está definido, no se inventa, se pregunta. Para QA, el resultado esperado de un caso sale del plan, no del código.

> **Ejemplo:** el código acepta `username` de 30 caracteres, pero como el plan no lo dice, QA lo anota como pregunta y no como regla.

- **Fuente:** PLAN L17–21; AGENTS.md.

### Tablero del proyecto

- **Definición:** el Project "Builder Passport" de GitHub, con las tareas y sus estados: En progreso, Bloqueado y Hecho, y el campo "Fecha límite".
- **Cómo aplica en ZEEK:** si alguien se traba más de medio día, mueve la tarea a "Bloqueado" y avisa. Jeshua apoya el seguimiento del tablero.

> **Ejemplo:** el issue #36 pasa a "En progreso" cuando QA empieza a escribir `docs/qa/casos-de-prueba.md`.

- **Fuente:** PLAN L13, L227, L248, L278–284, L312.
- **Relacionados:** [Issue](terminos-tecnicos-del-stack.md#issue), [Pull request](terminos-tecnicos-del-stack.md#pull-request)

### Escala esperada

- **Definición:** el tamaño que el plan espera para el evento: entre 100 y 150 participantes, unos 30 a 40 equipos y entre 5 y 10 jueces.
- **Cómo aplica en ZEEK:** es la base de la prueba de carga (#40 pide simular 150 personas) y de los datos de prueba de volumen (por ejemplo, una exportación con 150 filas).

> **Ejemplo:** la prueba de carga usa 150 usuarios virtuales porque es el máximo de participantes esperado, no un número inventado por QA.

- **Fuente:** PLAN L11; #40; Borrador RNF-AU-07.
- **Relacionados:** [Prueba de carga](terminos-qa-y-pruebas.md#prueba-de-carga)

### Calendario y milestones

- **Definición:** fechas guía del plan (milestone = hito): Arranque 20-nov; Inicio de Diego 28-nov; **Semana 1, 5-dic** (setup desplegado, esquema, autenticación con roles, sistema visual base y perfiles); **Semana 2, 10-dic** (equipos, proyectos, galería, jueces, panel de admin y "QA completo"); **Lanzamiento, 15-dic** (todo lo obligatorio en producción, bugs críticos corregidos, prueba de carga hecha, admins cargados); **Comodín, 20-dic**; **Entrega obligatoria, antes del 1-ene-2027**. No se planifica trabajo entre el 21-dic y el 1-ene.
- **Cómo aplica en ZEEK:** las fechas de cada tarea son una guía, no una obligación (campo "Fecha límite" del tablero). Qué significa "QA completo" está pendiente de confirmar con Esteban (PM, gerente de proyecto).

> **Ejemplo:** la prueba de carga (#40) tiene que estar hecha antes del Lanzamiento del 15-dic, porque el milestone la pide.

- **Fuente:** PLAN L244–260.
- **Relacionados:** [Obligatorio](#obligatorio), [Comodín](#comodín), [QA completo el 10 de diciembre](terminos-por-confirmar.md#qa-completo-el-10-de-diciembre)

### Check-in

- **Definición:** reporte corto por WhatsApp, 2 o 3 veces por semana: qué hice, qué sigue y qué me bloquea.
- **Cómo aplica en ZEEK:** es el canal para avisar a tiempo si una tarea de QA está bloqueada (por ejemplo, porque falta una pantalla en `dev`).

> **Ejemplo:** "Hice: casos de equipos. Sigue: E2E (end-to-end, de punta a punta) de registro. Me bloquea: no hay preview con la pantalla de proyectos".

- **Fuente:** PLAN L312, L314.
- **Relacionados:** [Tablero del proyecto](#tablero-del-proyecto)

### Registro de avances

- **Definición:** carpeta `docs/avances/` con un archivo corto (máximo 25 líneas) por tarea terminada: qué se hizo, qué archivos toca, qué se decidió y qué necesitan saber los demás.
- **Cómo aplica en ZEEK:** va en el mismo PR (pull request, solicitud de cambios) del trabajo, con nombre `AAAA-MM-DD-usuario-tema.md` y la plantilla de `docs/avances/README.md`. Nadie edita la entrada de otra persona. Los issues de QA (#36 a #41) también piden su entrada.

> **Ejemplo:** `2026-12-05-Jeshua130-casos-de-prueba.md` sería el nombre de la entrada de QA para #36.

- **Fuente:** PLAN L289–294; AGENTS.md ("Registro de avances"); #36.
- **Relacionados:** [Definición de terminado](#definición-de-terminado)

### Definición de terminado

- **Definición:** lista de condiciones para dar una tarea por terminada: cumple el issue y el plan, reglas en el servidor, funciona en celular y computadora, pasa lint, typecheck y tests en el CI (Continuous Integration, integración continua), tiene pruebas de sus reglas, se revisó en el preview de Vercel, tiene su entrada de avances y el PR fue aprobado y unido a `dev`.
- **Cómo aplica en ZEEK:** QA la usa como criterio de salida de cada tarea. En ISTQB (International Software Testing Qualifications Board) se parece al concepto de "criterios de salida".

> **Ejemplo:** una pantalla de perfil que funciona en computadora pero se desborda a 360 px no está "terminada".

- **Fuente:** PLAN L296–307.
- **Relacionados:** [Criterios de salida](terminos-qa-y-pruebas.md#criterios-de-salida), [Integración continua](terminos-tecnicos-del-stack.md#integración-continua)

### Voseo

- **Definición:** forma de tratamiento de Costa Rica con "vos" ("Creá tu perfil", "Unite a un equipo").
- **Cómo aplica en ZEEK:** todos los textos de la interfaz van en español de Costa Rica con voseo. Hay casos de inspección que lo revisan (por ejemplo CP-AU-029).

> **Ejemplo:** un botón que diga "Crea tu perfil" (tuteo) en vez de "Creá tu perfil" es un defecto de texto de prioridad baja.

- **Fuente:** PLAN L31; AGENTS.md; Borrador §1 (RNF-AU-04).
- **Relacionados:** [Inspección](terminos-qa-y-pruebas.md#inspección)

### Respaldo de la base

- **Definición:** copia de la base de datos para poder restaurarla si algo sale mal.
- **Cómo aplica en ZEEK:** el plan pide respaldar antes del challenge y antes del cierre de entregas. El procedimiento está en `docs/RESPALDO.md`.

> **Ejemplo:** antes de una prueba destructiva en un preview, QA confirma que no se está apuntando a la base de producción.

- **Fuente:** PLAN L260; #13; README.md; `docs/RESPALDO.md`.
- **Relacionados:** [Neon](terminos-tecnicos-del-stack.md#neon)
