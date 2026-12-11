# Términos del proyecto

[Volver al índice del glosario](README.md)

Entidades, estados y reglas del dominio del Builder Passport que aparecen en los requisitos, historias y casos de prueba. Los términos de la propuesta futura (insignias, historial y documentos) se marcan `[FUTURO]` cuando aplica.

## Organización, plataforma y evento

### Builder Passport

- **Definición:** la plataforma donde los participantes crean su perfil, forman equipos de 3 a 6 personas y entregan sus proyectos; los jueces los revisan y califican, y ZEEK exporta la información para patrocinadores.
- **Cómo aplica en ZEEK:** es el sistema bajo prueba. Hoy sirve para un solo evento; a futuro será una plataforma permanente para varios eventos.

> **Ejemplo:** "probar el Builder Passport" significa probar registro, perfil, equipos, proyectos, cierre, jueces, galería y panel de admin.

### Builder Passport permanente

- **Definición:** visión a futuro: una plataforma de ZEEK para varios eventos, con insignias por participación. Por eso el modelo de datos se diseña "por evento" desde el primer día.
- **Cómo aplica en ZEEK:** no se construye en este lanzamiento; explica por qué casi todas las tablas tienen `event_id`.

> **Ejemplo:** la próxima hackathon será otro registro en `events`, no una base de datos nueva.

### Evento

- **Definición:** una edición de un challenge o hackathon. Hoy existe uno solo.
- **Cómo aplica en ZEEK:** el perfil es global; todo lo demás (equipos, proyectos, jueces, criterios) "cuelga" de un evento. Una persona puede estar en un solo equipo por evento.
- **Nombre técnico:** tabla `events` (id, name, slug, starts_at, submissions_close_at, status, live_url).

> **Ejemplo:** si en 2027 hay otro challenge, Ana conserva su perfil y puede unirse a un equipo nuevo en ese otro evento.

### Estado del evento

- **Definición:** estado del evento: `upcoming` (próximo), `open` (abierto) o `closed` (cerrado).
- **Cómo aplica en ZEEK:** junto con `submissions_close_at` decide si se puede editar. El plan no dice quién cambia el estado ni cuándo.
- **Nombre técnico:** `events.status`.

> **Ejemplo:** un evento `upcoming` todavía no recibe proyectos; uno `closed` ya no acepta cambios.

## Personas y perfil

### Builder

- **Definición:** palabra de la comunidad para la persona que construye (programa, diseña, crea) proyectos. En el código aparece en textos ("comunidad de builders").
- **Cómo aplica en ZEEK:** el plan **no** la usa como rol: el rol oficial es "Participante" (`participant`). En los documentos de QA conviene escribir "participante" para usar las palabras del plan.

> **Ejemplo:** en un caso de prueba se escribe "Como participante, quiero…", no "Como builder, quiero…".

### Perfil

- **Definición:** los datos públicos y editables de una persona: `username`, foto, bio (máx. 280 caracteres), ciudad, organización, habilidades, links (GitHub, LinkedIn, portafolio) y "busco equipo".
- **Cómo aplica en ZEEK:** es global (uno por persona, para todos los eventos) y se crea al registrarse, en relación 1 a 1 con `users`. Se ve y se edita en `/perfil`.
- **Nombre técnico:** tabla `profiles`.

> **Ejemplo:** Ana escribe una bio de 280 caracteres y se guarda; con 281, el servidor la rechaza (ver los casos de PF).

### Perfil público

- **Definición:** la vista del perfil de una persona que ven otros usuarios con sesión, sin el correo ni datos privados.
- **Cómo aplica en ZEEK:** ruta `/u/[username]`. Qué campos se muestran exactamente está por definir.
- **Nombre técnico:** ruta `/u/[username]`.

> **Ejemplo:** Beto, con sesión, abre `/u/ana` y ve la bio y las habilidades de Ana, pero nunca su correo.

### Username

- **Definición:** nombre de usuario único de cada persona; forma parte del link del perfil público.
- **Cómo aplica en ZEEK:** el plan solo dice "único". El código (no el plan) ya fija de 3 a 30 caracteres, minúsculas, números y guion bajo, y unicidad sin distinguir mayúsculas; falta que el PM (gerente de proyecto) lo confirme.
- **Nombre técnico:** `profiles.username`.

> **Ejemplo:** si Ana ya usa `ana`, Beto no puede registrarse como `Ana` (la comparación ignora mayúsculas en el código actual).

### Habilidades

- **Definición:** lista de habilidades técnicas o de otro tipo que la persona pone en su perfil.
- **Cómo aplica en ZEEK:** se muestran en `/buscar-equipo` para que los equipos encuentren integrantes, y salen en la exportación de participantes.
- **Nombre técnico:** `profiles.skills` (lista).

> **Ejemplo:** Carla pone "React, Diseño" y aparece en `/buscar-equipo` con esas dos habilidades.

### Foto de perfil

- **Definición:** imagen del perfil, guardada en Vercel Blob; máximo 2 MB (megabytes), solo JPG, PNG o WebP (formatos de imagen).
- **Cómo aplica en ZEEK:** si falta el token de Blob (`BLOB_READ_WRITE_TOKEN`), el perfil funciona sin foto. El tipo y el tamaño se validan en el servidor.

> **Ejemplo:** un PDF (Portable Document Format, formato de documento portátil) renombrado como `.jpg` debe rechazarse.

### Busco equipo

- **Definición:** interruptor del perfil que indica que la persona no tiene equipo y quiere uno.
- **Cómo aplica en ZEEK:** quien lo activa aparece en `/buscar-equipo` con sus habilidades; los admins usan esa lista para asignar personas a equipos con cupo.
- **Nombre técnico:** `profiles.looking_for_team` (booleano); ruta `/buscar-equipo`.

> **Ejemplo:** Carla activa "busco equipo" y el admin la asigna al equipo "Team Alfa", que tiene 4 miembros.

### Consentimiento para patrocinadores

- **Definición:** permiso de la persona para que ZEEK comparta sus datos con patrocinadores.
- **Cómo aplica en ZEEK:** se guarda en el registro (casilla) y se puede cambiar desde el perfil. Si es obligatorio marcarlo está por definir.
- **Nombre técnico:** tabla `consents`, `type` = `share_with_sponsors`, `accepted` (booleano), `accepted_at`.

> **Ejemplo:** Beto no marca la casilla: puede usar la plataforma, pero no sale en el CSV "solo con consentimiento".

### Nivel de experiencia

- **Definición:** dato del perfil que dice cuánta experiencia tiene la persona en hackathons: `first_hack`, `some_hackathon`, `agentic_builder` o `expert` (en pantalla: "New Dev", "Developer", "Experienced Dev", "Expert Dev").
- **Cómo aplica en ZEEK:** **existe en el código (PR #50, 4-dic-2026) pero no en el plan.** El plan manda; hay que confirmar si es parte oficial del perfil.
- **Nombre técnico:** `profiles.experience_level` (solo en el código).

> **Ejemplo:** Ana elige "Es mi primera hack" en el registro y su tarjeta muestra "New Dev".

### Insignia de desarrollador

- **Definición:** estrella "</>" que el código llama "insignia de desarrollador experto verificado"; se obtiene al responder bien 3 preguntas cortas de programación en el registro.
- **Cómo aplica en ZEEK:** **existe en el código pero no en el plan**, y el plan pone "insignias" en "Fuera de alcance". Puede chocar con la propuesta de requisitos, que dice que no hay ninguna insignia en el MVP.
- **Nombre técnico:** `profiles.dev_badge` (booleano, solo en el código).

> **Ejemplo:** si Ana responde "booleano", "bucle" y "cadena", su perfil muestra la estrella; QA no sabe todavía si eso es una función aprobada o un defecto de alcance.

## Equipos

### Equipo

- **Definición:** grupo de 3 a 6 participantes de un mismo evento.
- **Cómo aplica en ZEEK:** cualquier participante sin equipo puede crear uno y queda como lead. Máximo 6 miembros. Un equipo de 1 o 2 puede existir "mientras se arma", pero para enviar el proyecto necesita entre 3 y 6. Una persona, un equipo por evento. Jueces y admins no pueden estar en equipos.
- **Nombre técnico:** tablas `teams` y `team_members`; rutas `/equipo` y `/equipo/unirse/[código]`.

> **Ejemplo:** (valores límite) con 6 miembros, el séptimo no puede entrar; con 2, el equipo existe pero no puede enviar.

### Integrante

- **Definición:** persona que pertenece a un equipo. El plan usa "miembro" e "integrante" como sinónimos.
- **Cómo aplica en ZEEK:** cada integrante tiene un rol dentro del equipo (`lead` o `member`) y una fecha de entrada (`joined_at`), que decide quién es el "miembro más antiguo".
- **Nombre técnico:** fila de `team_members` (team_id, user_id, role, joined_at).

> **Ejemplo:** la exportación de equipos lista los "integrantes con correo".

### Código de invitación

- **Definición:** código de 8 caracteres, único, que se genera al crear un equipo y sirve para unirse.
- **Cómo aplica en ZEEK:** los demás se unen con el código o con el link `/equipo/unirse/[código]`. El lead puede regenerarlo. Qué caracteres usa y si distingue mayúsculas está por definir(el código actual usa mayúsculas y dígitos sin 0, 1, I ni O).
- **Nombre técnico:** `teams.invite_code`.

> **Ejemplo:** Ana crea "Team Alfa" y comparte `/equipo/unirse/K7M2QX9P`; Beto lo abre y entra.

### Equipo archivado

- **Definición:** equipo que quedó sin miembros. No se borra: se marca con fecha de archivo.
- **Cómo aplica en ZEEK:** si sale el último integrante, el equipo se archiva. Qué pasa con su proyecto está por definir.
- **Nombre técnico:** `teams.archived_at`.

> **Ejemplo:** Ana es la única integrante de "Team Beta" y sale; "Team Beta" queda con `archived_at` lleno.

### Miembro más antiguo

- **Definición:** el integrante con la fecha de entrada (`joined_at`) más vieja, sin contar al lead que sale.
- **Cómo aplica en ZEEK:** si sale el lead, el rol `lead` pasa a esta persona. El empate está por definir.

> **Ejemplo:** Beto entró el 3-dic y Carla el 4-dic; si Ana (lead) sale, Beto queda como lead.

## Proyectos y cierre

### Proyecto

- **Definición:** lo que entrega un equipo. Uno por equipo por evento.
- **Cómo aplica en ZEEK:** nace en `draft` cuando el equipo lo crea y cualquier miembro lo edita. Para enviarlo se exige nombre, problema, solución, `repo_url` válida y equipo de 3 a 6.
- **Nombre técnico:** tabla `projects` (name, problem, solution, repo_url, demo_url, video_url, slides_url, status, submitted_at, updated_at); rutas `/proyecto` (mi proyecto), `/proyectos` y `/proyectos/[id]`.

> **Ejemplo:** "Team Alfa" no puede enviar su proyecto si `repo_url` está vacío.

### Borrador

- **Definición:** proyecto que todavía no se envió.
- **Cómo aplica en ZEEK:** un proyecto en `draft` al cierre no participa y no aparece a los jueces. Un proyecto enviado vuelve a `draft` si su equipo baja de 3 miembros.
- **Nombre técnico:** `projects.status` = `draft`.

> **Ejemplo:** "Team Alfa" tenía su proyecto `submitted` con 3 miembros; Carla sale, quedan 2, y el proyecto vuelve a `draft` con un aviso.

### Enviado

- **Definición:** proyecto que cumple los requisitos y fue enviado.
- **Cómo aplica en ZEEK:** se puede seguir editando y reenviando hasta el cierre; `submitted_at` guarda el último envío. Solo los proyectos `submitted` los ven los jueces.
- **Nombre técnico:** `projects.status` = `submitted`; `projects.submitted_at`.

> **Ejemplo:** "Team Alfa" envía el lunes y reenvía el martes: `submitted_at` queda con la hora del martes.

### Links del proyecto

- **Definición:** direcciones web del proyecto: repositorio (`repo_url`, obligatorio para enviar), demo (`demo_url`), video (`video_url`) y presentación (`slides_url`).
- **Cómo aplica en ZEEK:** los videos nunca se suben: solo se guarda el link (YouTube, Loom o Drive). Qué es una "`repo_url` válida" está por definir.

> **Ejemplo:** "Team Alfa" pega un link de YouTube en `video_url`; no hay botón para subir un `.mp4`.

### Cierre

- **Definición:** fecha y hora después de la cual nada se puede editar.
- **Cómo aplica en ZEEK:** después de `submissions_close_at` ningún proyecto se puede crear, editar ni enviar, y nadie entra ni sale de un equipo. La comparación usa la hora del servidor. El plan dice que se carga a las 23:59 de Costa Rica, guardado en UTC (Coordinated Universal Time, tiempo universal coordinado), y que nunca se escribe fijo en el código. La fecha real está por definir.
- **Nombre técnico:** `events.submissions_close_at`; en el código, las funciones `eventIsOpen` e `isPastClose` (el issue #25 pedía `isEventClosed`).

> **Ejemplo:** (valores límite) con cierre a las 23:59 de Costa Rica, a las 23:58 Ana todavía edita y a las 00:00 el servidor rechaza el cambio; el instante exacto está por definir.

### Cierre automático de entregas

- **Definición:** que el sistema bloquee solo, sin que nadie apriete un botón, toda edición o envío de proyectos al pasar `submissions_close_at`.
- **Cómo aplica en ZEEK:** es el issue #25, responsabilidad de José Julián. QA lo prueba con fechas simuladas en un preview, nunca en producción con datos reales.

> **Ejemplo:** en un preview se pone el cierre 2 minutos en el futuro y se comprueba que, pasados esos 2 minutos, el botón "Enviar" y la solicitud directa al servidor fallan.

## Jueces y calificación

### Asignación de juez

- **Definición:** registro que dice qué jueces califican qué evento.
- **Cómo aplica en ZEEK:** un juez solo ve los proyectos `submitted` del evento que tiene asignado. La propuesta de QA supone que la asignación se crea al aceptar la invitación (#32).
- **Nombre técnico:** tabla `judge_assignments` (event_id, user_id).

> **Ejemplo:** un juez sin fila en `judge_assignments` para el Builder Challenge no debería ver ningún proyecto.

### Criterios de calificación

- **Definición:** los aspectos con que se califica cada proyecto. Los oficiales son 5: Problema, Solución, Ejecución técnica, Impacto y Presentación (cómo el equipo comunica su proyecto: pitch, demo, video y slides).
- **Cómo aplica en ZEEK:** se cargan con un script en la tabla `criteria`; el juez pone una nota de 1 a 5 en cada uno.
- **Nombre técnico:** tabla `criteria` (id, event_id, name, description, order).

> **Ejemplo:** el caso CP-JZ-016 comprueba que hay exactamente 5 criterios con esos nombres y que correr el script dos veces no los duplica.

### Nota

- **Definición:** la calificación de un juez a un proyecto en un criterio: un número del 1 al 5, con comentario opcional.
- **Cómo aplica en ZEEK:** hay una sola nota por (proyecto, juez, criterio). Cada juez ve solo sus notas; los participantes nunca ven notas. Si debe ser entera o se permite guardar parcial está por definir.
- **Nombre técnico:** tabla `scores` (project_id, judge_id, criterion_id, value, comment, updated_at).

> **Ejemplo:** (valores límite) 1 y 5 se aceptan; 0 y 6 se rechazan en el servidor.

### Promedio

- **Definición:** promedio de notas por proyecto y por criterio, más cuántos jueces calificaron cada proyecto.
- **Cómo aplica en ZEEK:** solo lo ve el admin. Decimales, redondeo y peso de los criterios está por definir.

> **Ejemplo:** dos jueces ponen 4 y 5 en "Impacto": el admin ve 4,5 en ese criterio (el redondeo está por confirmar).

### Cierre de la calificación

- **Definición:** momento en que un admin "cierra la calificación" y los jueces ya no pueden cambiar sus notas.
- **Cómo aplica en ZEEK:** el plan lo menciona, pero el modelo de datos no tiene campo ni estado para guardarlo. No confundir con el Cierre de entregas.

> **Ejemplo:** el cierre de entregas puede ser el día X y el cierre de la calificación días después; son dos cierres distintos.

### Plan B de los jueces

- **Definición:** alternativa si la calificación en la plataforma falla: los jueces califican sobre el archivo de proyectos en Excel.
- **Cómo aplica en ZEEK:** depende de la exportación de proyectos, que es "comodín".

> **Ejemplo:** si el 15-dic falla `/jueces`, el admin descarga el CSV de proyectos y lo reparte a los jueces.

## Galería, panel de admin y exportación

### Galería de proyectos

- **Definición:** lista pública (para usuarios con sesión) de los proyectos enviados, con su detalle.
- **Cómo aplica en ZEEK:** antes del cierre cada participante ve solo el proyecto de su equipo, y jueces y admins ven todos los enviados. Después del cierre, todos los usuarios con sesión ven la galería. El propio plan tiene pendiente confirmarlo.
- **Nombre técnico:** rutas `/proyectos` y `/proyectos/[id]`; función `getVisibleProjects`.

> **Ejemplo:** antes del cierre, Ana abre `/proyectos/[id de B]` (proyecto de otro equipo) y no debe verlo.

### Panel de admin

- **Definición:** zona de la plataforma solo para admins, para ver y editar participantes, equipos y proyectos, mover personas entre equipos, invitar jueces y exportar.
- **Cómo aplica en ZEEK:** rutas `/admin`, `/admin/participantes`, `/admin/equipos`, `/admin/proyectos`, `/admin/jueces` y `/admin/exportar`. Cualquier otro rol ve 404. Responsable: Katheryn.

> **Ejemplo:** un participante que escribe `/admin` en el navegador ve "Página no encontrada", no el panel.

### Exportación de datos

- **Definición:** descarga en un clic, en cualquier momento, de la información para ZEEK y patrocinadores, en archivos CSV en UTF-8 (codificación Unicode de 8 bits) con BOM (Byte Order Mark, marca de orden de bytes) para que Excel muestre bien las tildes.
- **Cómo aplica en ZEEK:** en `/admin/exportar`, un botón por archivo. Participantes y equipos son obligatorios (15-dic); proyectos y notas de jueces son comodín (20-dic). El nombre lleva fecha, por ejemplo `participantes-2026-12-15.csv`.

> **Ejemplo:** el admin descarga `participantes-2026-12-15.csv`, lo abre en Excel y "José Peña" se ve con tilde y eñe.

### Filtro solo con consentimiento

- **Definición:** opción de la exportación que excluye a quien no aceptó compartir sus datos con patrocinadores.
- **Cómo aplica en ZEEK:** se usa antes de entregar datos a un patrocinador. Qué significa en el CSV de equipos y de proyectos está por definir.

> **Ejemplo:** con el filtro activo, Beto (sin consentimiento) no aparece en el CSV de participantes.

### Copiar link

- **Definición:** botón del panel de admin que copia el link de una invitación o de recuperación de contraseña, para mandarlo a mano por WhatsApp mientras el dominio no esté conectado.
- **Cómo aplica en ZEEK:** cuando el dominio esté conectado, los mismos links salen también por correo (Resend).

> **Ejemplo:** el admin invita a un juez, presiona "Copiar link" y le manda `/invitacion/[token]` por WhatsApp.

### Invitación

- **Definición:** registro con el que un admin invita a una persona como juez o como admin; lleva un token único y vence a los 7 días.
- **Cómo aplica en ZEEK:** el invitado abre `/invitacion/[token]` y crea su contraseña. Si el token es de un solo uso y qué pasa al vencer está por definir.
- **Nombre técnico:** tabla `invitations` (email, role, token, expires_at, accepted_at, created_by).

> **Ejemplo:** (valores límite) una invitación creada el 1-dic se prueba el día 6 (sirve), el día 7 (borde, por confirmar) y el día 8 (no sirve).

### Primer admin

- **Definición:** la primera cuenta de admin, que no puede ser invitada por nadie; se crea con el script `pnpm seed:admin` usando la variable `SEED_ADMIN_EMAIL`.
- **Cómo aplica en ZEEK:** los demás admins los invita un admin, igual que a los jueces.

> **Ejemplo:** el caso CP-AU-027 corre el script dos veces y comprueba que no se crea un segundo admin duplicado.

### Dominio

- **Definición:** la dirección web propia de la plataforma, distinta de la URL (Uniform Resource Locator, dirección web) gratis de Vercel. El plan no dice cuál será.
- **Cómo aplica en ZEEK:** mientras no esté conectado, no se pueden enviar correos a cualquier dirección; por eso existe "Copiar link". Está pendiente en el issue #42 y en "Decisiones pendientes" del plan.

> **Ejemplo:** sin dominio, la recuperación de contraseña se prueba copiando el link desde el panel o desde la consola del servidor en local.

## Alcance y prioridades

### Obligatorio

- **Definición:** prioridad de una funcionalidad que tiene que estar en producción el 15 de diciembre de 2026, si es posible, y siempre antes del 1 de enero de 2027.
- **Cómo aplica en ZEEK:** los 158 casos del MVP cubren funcionalidades obligatorias (y las comodín de exportación).

> **Ejemplo:** "Equipos: crear, unirse con código, salir, lista de busco equipo" es obligatorio.

### Comodín

- **Definición:** prioridad de algo que se intenta tener el 15 de diciembre, pero si no llega se termina a más tardar el 20 de diciembre sin afectar el lanzamiento. También es una etiqueta (`comodín`) en GitHub.
- **Cómo aplica en ZEEK:** son comodín la exportación de proyectos y notas de jueces (#35) y, según el calendario y la etiqueta del issue #21, el modo oscuro (la tabla de alcance lo marca como "Opcional").

> **Ejemplo:** si el 15-dic no está la exportación de notas, se lanza igual y se termina antes del 20-dic.

### Opcional

- **Definición:** prioridad de algo sin fecha, que solo se hace si sobra tiempo.
- **Cómo aplica en ZEEK:** el modo oscuro es opcional en la tabla de alcance (aunque el calendario lo pone como comodín del 20-dic, y el código ya lo trae).

> **Ejemplo:** si el modo oscuro falla, no bloquea el lanzamiento.

### Modo oscuro

- **Definición:** tema visual oscuro de la interfaz, además del tema claro principal.
- **Cómo aplica en ZEEK:** la preferencia se guarda en el navegador (`localStorage`, clave `zeek-theme`). El tema principal es claro.

> **Ejemplo:** un caso de accesibilidad revisa el contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines) también en modo oscuro.

### Identidad visual

- **Definición:** reglas de diseño del plan: tema principal claro; colores como variables CSS (Cascading Style Sheets, hojas de estilo en cascada); paleta ZEEK violeta `#6335ED`, verde `#01E576`, blanco `#F7F7F7` y negro `#161616`, con degradados suaves de acento; tipografías Geist (títulos y texto) e IBM Plex Mono (etiquetas y datos); estilo minimalista y editorial; diseño primero para celular.
- **Cómo aplica en ZEEK:** QA lo revisa con inspección (colores, tipografías, contraste AA) y en celular a 360 px. El sistema visual es de Derling (#14).

> **Ejemplo:** un botón con un verde distinto de `#01E576` o con una tipografía que no sea Geist es un defecto visual de prioridad baja.

### Fuera de alcance

- **Definición:** lista de lo que **no** se hace en este lanzamiento: insignias, historial del pasaporte entre eventos, contador de commits, Build Receipt, landing page del evento, transmisión en vivo dentro de la plataforma (solo el link), chat o mensajes entre usuarios, notificaciones push, login con Google u otras redes y subida de videos.
- **Cómo aplica en ZEEK:** el plan prohíbe agregar estas funciones. Para QA, una función de esta lista que aparezca en producción es un defecto de alcance. Ojo: el código ya trae login con Google y una insignia de desarrollador].

> **Ejemplo:** un botón "Subir video" en `/proyecto` sería un defecto de alcance.

### Insignias

- **Definición:** reconocimientos por participación que el Builder Passport permanente tendría; el plan dice que se agregarán después con una tabla nueva.
- **Cómo aplica en ZEEK:** propuesta futura fuera del alcance actual (prefijo `IN`). Las tablas `badges` y `user_badges` son [SUPUESTO] de la propuesta de QA, no del plan.

> **Ejemplo:** "Ana obtiene la insignia de proyecto enviado" es un caso CP-IN de prioridad `Futura`, que no se ejecuta en el MVP.

### Historial del pasaporte

- **Definición:** registro de la participación de una persona a lo largo de varios eventos.
- **Cómo aplica en ZEEK:** propuesta futura fuera del alcance actual (prefijo `HI`). La ruta `/historial` y una posible tabla `passport_history` son [SUPUESTO] de la propuesta de QA; la propuesta principal es una vista sobre `events`, `team_members`, `teams` y `projects`.

> **Ejemplo:** "ver en mi perfil que participé en 2026 y 2027" no se prueba en este lanzamiento.

### Documentos públicos y privados

- **Definición:** idea de subir archivos (por ejemplo, un CV (currículum vitae)) y marcarlos como públicos o privados.
- **Cómo aplica en ZEEK:** propuesta futura fuera del alcance actual (prefijo `DO`). **No existe en el plan ni en los issues**; la tabla `documents` es [SUPUESTO]. Se usó como ejemplo de práctica en la tabla de decisión.

> **Ejemplo:** la tabla de decisión "rol × visibilidad" del resumen de conceptos usa documentos públicos y privados solo para practicar.
