# Roles y usuarios

> Quién usa el Builder Passport, qué rol tiene y qué puede hacer, tal como lo define `docs/PLAN.md`. También quién es quién en el equipo del proyecto. QA (Quality Assurance, aseguramiento de la calidad) usa esta nota para las tablas de decisión "rol × ruta" y "rol × acción". Lo que el plan no define va como ❓ Pregunta abierta para Esteban (PM, Project Manager o gerente de proyecto).

**Cómo leer las fuentes:** `PLAN L121` = línea 121 de `docs/PLAN.md` en la rama `dev`.

Volver al índice: [índice del glosario](README.md)

---

## Roles de la plataforma

El rol vive en `users.role` y solo tiene tres valores: `participant`, `judge` y `admin`. Nadie comparte contraseñas y no existe una "contraseña de juez" (PLAN L100, L117).

### Participante

- **Definición:** persona registrada que puede unirse a un equipo.
- **Cómo obtiene la cuenta:** se registra sola en `/registro` con nombre, correo, contraseña y la casilla de consentimiento.
- **Qué puede hacer:** editar su perfil, crear o unirse a un equipo, editar y enviar el proyecto de su equipo y ver la galería (según sus reglas).
- **Qué no puede hacer:** entrar a `/jueces` ni a `/admin` (ve un 404), ver notas de jueces, ver proyectos de otros equipos antes del cierre.
- **Nombre técnico:** `users.role` = `participant`.

> **Ejemplo:** Ana se registra, crea "Team Alfa" y queda como lead; si escribe `/admin` en el navegador, ve "Página no encontrada".

- **Fuente:** PLAN L40, L121, L127, L160, L167; Borrador §1.
- **Relacionados:** [Lead](#lead), [Miembro](#miembro), [Perfil](terminos-proyecto-zeek.md#perfil), [Builder](terminos-proyecto-zeek.md#builder)

### Juez

- **Definición:** persona invitada por un admin para revisar y calificar proyectos.
- **Cómo obtiene la cuenta:** un admin la invita por correo desde `/admin/jueces`; abre `/invitacion/[token]` y crea su contraseña.
- **Qué puede hacer:** ver los proyectos `submitted` del evento asignado (leer todo, nunca editar) y calificarlos por criterio de 1 a 5 con comentario opcional, hasta que un admin cierre la calificación. Ve solo sus propias notas.
- **Qué no puede hacer:** unirse a equipos, editar proyectos, ver notas de otros jueces.
- **Nombre técnico:** `users.role` = `judge`; `judge_assignments`; rutas `/jueces` y `/jueces/[projectId]`.

> **Ejemplo:** la jueza Laura entra a `/jueces` y ve solo los proyectos enviados del Builder Challenge; no ve los que siguen en `draft`.

- **Fuente:** PLAN L47, L122, L148, L165–167, L190–191; Borrador §6.
- **Relacionados:** [Asignación de juez](terminos-proyecto-zeek.md#asignación-de-juez), [Nota](terminos-proyecto-zeek.md#nota), [Participante que pasa a juez](#participante-que-pasa-a-juez)

### Admin

- **Definición:** organizador de ZEEK con acceso total.
- **Cómo obtiene la cuenta:** el primer admin se crea con `pnpm seed:admin` y `SEED_ADMIN_EMAIL`; los demás los invita un admin, igual que a los jueces.
- **Qué puede hacer:** todo: ver y editar participantes, equipos y proyectos, mover personas entre equipos, asignar a quien busca equipo a un equipo con cupo, invitar jueces y admins, ver promedios, cerrar la calificación, exportar y generar links de recuperación de contraseña.
- **Qué no puede hacer:** pertenecer a un equipo. Si el cierre también lo limita está pendiente de confirmar con Esteban (PM, gerente de proyecto). Si ve `/jueces` también está pendiente de confirmar.
- **Nombre técnico:** `users.role` = `admin`; rutas `/admin/*`.

> **Ejemplo:** el admin asigna a Carla, que no tiene equipo y tiene «busco equipo» activo, a "Team Alfa" desde `/admin/equipos` (pantalla todavía no construida, ⏳).

- **Fuente:** PLAN L48, L123, L128, L138, L148, L168, L192–193; Borrador §8.
- **Relacionados:** [Panel de admin](terminos-proyecto-zeek.md#panel-de-admin), [Primer admin](terminos-proyecto-zeek.md#primer-admin)

---

## Roles dentro de un equipo

Viven en `team_members.role` y tienen dos valores: `lead` y `member` (PLAN L105). No son roles de la plataforma: una persona es `participant` en `users.role` y, además, `lead` o `member` en su equipo.

### Lead

- **Definición:** el participante que creó el equipo, o a quien pasó ese rol.
- **Qué puede hacer además de un miembro:** regenerar el código de invitación y sacar miembros.
- **Regla de traspaso:** si sale el lead, el rol pasa al miembro más antiguo; si no queda nadie, el equipo se archiva.
- **Nombre técnico:** `team_members.role` = `lead`.

> **Ejemplo:** Ana (lead) regenera el código porque se filtró en un grupo público; el código viejo deja de servir (el momento exacto está pendiente de confirmar con Esteban).

- **Fuente:** PLAN L42, L139, L144–145; Borrador §3.
- **Relacionados:** [Miembro](#miembro), [Miembro más antiguo](terminos-proyecto-zeek.md#miembro-más-antiguo), [Código de invitación](terminos-proyecto-zeek.md#código-de-invitación)

### Miembro

- **Definición:** integrante de un equipo que no es lead.
- **Qué puede hacer:** editar el proyecto del equipo (cualquier miembro puede) y salir del equipo cuando quiera, hasta el cierre.
- **Nombre técnico:** `team_members.role` = `member`.

> **Ejemplo:** Beto (miembro) corrige el texto del problema en `/proyecto` y lo guarda; no puede sacar a otro integrante del equipo.

- **Fuente:** PLAN L105, L144, L152; Borrador §3 y §4.
- **Relacionados:** [Lead](#lead), [Integrante](terminos-proyecto-zeek.md#integrante)

---

## Otros tipos de usuario que nombra el plan

Estos no son valores de `users.role`: describen en qué situación está una persona.

### Visitante

- **Definición:** persona sin sesión.
- **Qué puede ver:** `/` (inicio), `/registro`, `/login`, `/recuperar` y `/restablecer/[token]`. Si intenta abrir una ruta de participante, se le redirige a `/login`.

> **Ejemplo:** sin sesión, abrir `/perfil` lleva a `/login`.

- **Fuente:** PLAN L177–180; README.md ("Rutas y roles").
- **Relacionados:** [Usuario con sesión](#usuario-con-sesión), [Matriz de acceso por ruta](#matriz-de-acceso-por-ruta)

### Invitado

- **Definición:** persona que recibió una invitación de juez o de admin y todavía no la acepta.
- **Qué puede ver:** `/invitacion/[token]`, para crear su contraseña.

> **Ejemplo:** Laura recibe el link por WhatsApp (botón "Copiar link") y, al abrirlo, crea su contraseña y queda como `judge`.

- **Fuente:** PLAN L122–123, L181; Borrador §1 (HU-AU-04).
- **Relacionados:** [Invitación](terminos-proyecto-zeek.md#invitación), [Juez](#juez)

### Usuario con sesión

- **Definición:** cualquier persona que inició sesión, sin importar su rol.
- **Qué puede ver:** los perfiles públicos `/u/[username]` y, después del cierre, la galería de proyectos enviados.

> **Ejemplo:** después del cierre, la jueza Laura y el participante Beto ven la misma galería.

- **Fuente:** PLAN L161, L183.
- **Relacionados:** [Perfil público](terminos-proyecto-zeek.md#perfil-público), [Galería de proyectos](terminos-proyecto-zeek.md#galería-de-proyectos)

### Miembros del equipo

- **Definición:** los integrantes de un equipo, como grupo.
- **Qué pueden ver:** `/proyecto` (mi proyecto: editar y enviar).

> **Ejemplo:** Carla, que no tiene equipo, abre `/proyecto` y no ve ningún proyecto para editar (el mensaje exacto no está definido).

- **Fuente:** PLAN L187.
- **Relacionados:** [Lead](#lead), [Miembro](#miembro)

### Participante que pasa a juez

- **Definición:** persona con cuenta de participante cuyo correo recibe una invitación de juez.
- **Regla:** al aceptar la invitación, su rol cambia a `judge`. Si estaba en un equipo, primero un admin la saca del equipo. Si se bloquea la aceptación o solo se avisa está pendiente de confirmar con Esteban (PM, gerente de proyecto).

> **Ejemplo:** Mario (persona ficticia) tiene cuenta de participante y está en "Team Alfa"; el admin lo saca del equipo y luego Mario acepta la invitación de juez.

- **Fuente:** PLAN L125; #32; Borrador §1 (RF-AU-10).
- **Relacionados:** [Juez](#juez), [Participante](#participante)

### Patrocinador sin cuenta

- **Definición:** el patrocinador no es un rol de la plataforma ni tiene cuenta.
- **Cómo recibe datos:** ZEEK le entrega archivos exportados, con el filtro "solo con consentimiento".

> **Ejemplo:** no existe una ruta `/patrocinador`; si apareciera, sería alcance nuevo.

- **Fuente:** PLAN L197, L206.
- **Relacionados:** [Patrocinador](terminos-proyecto-zeek.md#patrocinador), [Filtro solo con consentimiento](terminos-proyecto-zeek.md#filtro-solo-con-consentimiento)

---

## Matriz de acceso por ruta

Tabla de decisión (combina rol y ruta; ver [Tabla de decisión](terminos-qa-y-pruebas.md#tabla-de-decisión)) armada solo con el plan y el README. "Sí" = entra; "404" = ve "no encontrado"; "→ login" = se redirige a `/login`.

| Ruta                                 | Visitante     | Participante                                                         | Juez                                                     | Admin                                                    | Fuente                        |
| ------------------------------------ | ------------- | -------------------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | ----------------------------- |
| `/`                                  | Sí            | Sí                                                                   | Sí                                                       | Sí                                                       | PLAN L177                     |
| `/registro`, `/login`                | Sí            | Redirige a `/perfil`                                                 | Redirige a `/perfil` (README) ❓                         | Redirige a `/perfil` (README) ❓                         | PLAN L178–179; README         |
| `/recuperar`, `/restablecer/[token]` | Sí            | ❓                                                                   | ❓                                                       | ❓                                                       | PLAN L180                     |
| `/invitacion/[token]`                | Sí (invitado) | ❓                                                                   | ❓                                                       | ❓                                                       | PLAN L181                     |
| `/perfil`                            | → login       | Sí                                                                   | ❓                                                       | ❓                                                       | PLAN L182                     |
| `/u/[username]`                      | → login       | Sí                                                                   | Sí                                                       | Sí                                                       | PLAN L183                     |
| `/equipo`, `/equipo/unirse/[código]` | → login       | Sí                                                                   | No puede unirse ni crear (regla 13); qué pantalla ve: ❓ | No puede unirse ni crear (regla 13); qué pantalla ve: ❓ | PLAN L148, L184–185           |
| `/buscar-equipo`                     | → login       | Sí                                                                   | ❓                                                       | Sí                                                       | PLAN L186                     |
| `/proyecto`                          | → login       | Sí (si tiene equipo)                                                 | ❓                                                       | ❓                                                       | PLAN L187                     |
| `/proyectos`, `/proyectos/[id]`      | → login       | Solo el de su equipo antes del cierre; todos los enviados después ❓ | Todos los enviados (del evento asignado)                 | Todos los enviados                                       | PLAN L160–161, L165, L188–189 |
| `/jueces`, `/jueces/[projectId]`     | → login       | 404                                                                  | Sí                                                       | ❓                                                       | PLAN L127, L190–191; README   |
| `/admin` y subrutas                  | → login       | 404                                                                  | 404                                                      | Sí                                                       | PLAN L127, L192–193; README   |

> **Ejemplo:** la celda "Juez × `/admin`" = 404 se vuelve un caso de prueba: "Dado un juez con sesión, Cuando abre `/admin/exportar`, Entonces ve 404 y no se descarga nada".

Las celdas ❓ no están definidas en el plan. El README dice "Participante (y admin en `/buscar-equipo`)" para el grupo de rutas de participante; no aclara qué ve un juez ahí. Se juntan en [Celdas sin definir en la matriz de acceso](terminos-por-confirmar.md#celdas-sin-definir-en-la-matriz-de-acceso).

---

## Personas del proyecto

Usuarios de GitHub públicos tomados de `AGENTS.md` y del plan. No se anotan correos ni datos personales.

| Persona               | Usuario de GitHub | Rol en el proyecto                        | Responsable de (resumen)                                                                                                                                                                                                 | Disponibilidad              |
| --------------------- | ----------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| Esteban               | `Psybre`          | PM (Project Manager, gerente de proyecto) | Plan, tablero, prioridades, fechas, decisiones de alcance, contacto con ZEEK y Mindful Tech; revisa los PR (pull requests, solicitudes de cambios) de Diego                                                              | Flexible                    |
| Diego Díaz            | `ddm140207`       | Líder técnico                             | Setup, base de datos, autenticación y roles, perfiles, equipos, CI (Continuous Integration, integración continua), despliegue, revisión de PR. Tablas `users`, `profiles`, `consents`, `events`, `teams`, `team_members` | Flexible                    |
| Derling Torres        | `Derling07`       | Frontend y diseño                         | Sistema visual y todas las pantallas de participante                                                                                                                                                                     | Flexible                    |
| José Julián Gutiérrez | `josejulian1604`  | Full stack                                | Lógica de proyectos, galería, cierre automático, jueces y calificación. Tablas `projects`, `criteria`, `scores`, `judge_assignments`                                                                                     | Fines de semana, idealmente |
| Katheryn Méndez       | `KaMendez04`      | Backend                                   | Panel de admin, invitaciones, exportaciones CSV (Comma-Separated Values, valores separados por comas), script `seed:admin`. Tabla `invitations`                                                                          | Fines de semana, idealmente |
| Jeshua Venegas        | `Jeshua130`       | QA                                        | Pruebas de punta a punta con Playwright, casos de prueba, prueba de carga, reportes de bugs con la etiqueta `bug`, apoyo al seguimiento del tablero                                                                      | Entre semana                |

> **Ejemplo:** si QA encuentra un fallo en la exportación CSV, el issue con la etiqueta `bug` se le asigna o se le avisa a Katheryn, porque es la responsable de exportaciones.

- **Aprueban cambios al plan:** Esteban o Diego (PLAN L19).
- **Revisan PR:** Diego revisa la mayoría; los PR de Diego los revisa Esteban (PLAN L283).
- **Respaldo técnico:** José Julián conoce autenticación y base de datos por si Diego no puede seguir (PLAN L242).
- **Bot de seguimiento:** un asistente de IA (inteligencia artificial) revisa el repo cada día, manda un resumen a Esteban y puede comentar en los PR con la cuenta `Psybre`, empezando con "🤖". Nunca aprueba PR (PLAN L316).

> **Ejemplo:** un comentario en un PR que empieza con "🤖" y sale de `Psybre` es del bot de seguimiento, no de Esteban en persona.

- **Fuente:** PLAN L218–242, L283, L316; AGENTS.md ("Equipo").
- **Relacionados:** [Gestión y proceso de QA](abreviaturas-y-siglas.md#gestión-y-proceso-de-qa), [Mindful Tech](terminos-por-confirmar.md#mindful-tech)

---

## Datos de prueba sugeridos (personas ficticias)

Nombres ficticios que ya usa el borrador, para que todos los documentos usen los mismos. 🔮 Supuesto de QA: no son cuentas reales.

| Persona ficticia | Rol                                       | Uso típico                                 |
| ---------------- | ----------------------------------------- | ------------------------------------------ |
| Ana              | `participant`, `lead` de "Team Alfa"      | Casos de equipo y proyecto                 |
| Beto             | `participant`, `member`                   | Casos de unirse, salir, sin consentimiento |
| Carla            | `participant` sin equipo ("busco equipo") | Casos de asignación y de equipo de 2 → 3   |
| Laura            | `judge`                                   | Casos de calificación                      |
| Admin de prueba  | `admin`                                   | Casos de panel y exportación               |

> **Ejemplo:** "Dado que Carla tiene `looking_for_team` activo, Cuando el admin la asigna a Team Alfa (4 miembros), Entonces Team Alfa queda con 5".

- **Fuente:** "Ana" sale del borrador (§1 a §10); "Ana, Beto, Carla" y "Team Alfa" salen de Resumen conceptos QA §5. "Laura", "Mario" y "Team Beta" son nuevos de esta carpeta (🔮 Supuesto).
- **Relacionados:** [Datos de prueba](terminos-qa-y-pruebas.md#datos-de-prueba)
