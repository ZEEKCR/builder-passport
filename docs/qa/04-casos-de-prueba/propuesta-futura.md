# Casos de prueba · Propuesta futura (IN, HI y DO) [FUTURO]

[Volver al índice de casos de prueba](README.md)

[FUTURO] Casos para la propuesta de Insignias, Historial y Documentos. No se ejecutan hasta que la propuesta entre al alcance.

## Resumen

| ID                      | Caso                                                                    | Tipo      | Prioridad |
| ----------------------- | ----------------------------------------------------------------------- | --------- | --------- |
| [CP-IN-001](#cp-in-001) | Insignia de participación al unirse a un equipo                         | Funcional | [FUTURO]  |
| [CP-IN-002](#cp-in-002) | Sin equipo no hay insignia de participación                             | Negativo  | [FUTURO]  |
| [CP-IN-003](#cp-in-003) | Insignia de envío si el proyecto sigue `submitted` al cierre            | Funcional | [FUTURO]  |
| [CP-IN-004](#cp-in-004) | Un `draft` al cierre no recibe insignia de envío                        | Negativo  | [FUTURO]  |
| [CP-IN-005](#cp-in-005) | Proyecto que volvió a `draft` antes del cierre                          | Funcional | [FUTURO]  |
| [CP-IN-006](#cp-in-006) | Admin otorga insignia de premio                                         | Funcional | [FUTURO]  |
| [CP-IN-007](#cp-in-007) | El premio no expone notas de jueces                                     | Seguridad | [FUTURO]  |
| [CP-IN-008](#cp-in-008) | Insignias visibles en `/u/[username]` con sesión                        | Funcional | [FUTURO]  |
| [CP-IN-009](#cp-in-009) | Insignias de varios eventos en el perfil global                         | Funcional | [FUTURO]  |
| [CP-IN-010](#cp-in-010) | Sin sesión no se listan insignias ni correos                            | Seguridad | [FUTURO]  |
| [CP-IN-011](#cp-in-011) | Un participante no puede otorgarse una insignia                         | Seguridad | [FUTURO]  |
| [CP-IN-012](#cp-in-012) | Un juez no puede autoasignarse el premio                                | Seguridad | [FUTURO]  |
| [CP-HI-001](#cp-hi-001) | El dueño ve sus eventos pasados                                         | Seguridad | [FUTURO]  |
| [CP-HI-002](#cp-hi-002) | Cada evento muestra equipo, rol y proyecto                              | Funcional | [FUTURO]  |
| [CP-HI-003](#cp-hi-003) | Sin cierre de calificación no hay resultado oficial                     | Negativo  | [FUTURO]  |
| [CP-HI-004](#cp-hi-004) | Con la calificación cerrada se ve el resultado oficial                  | Funcional | [FUTURO]  |
| [CP-HI-005](#cp-hi-005) | Las notas de jueces nunca aparecen en el historial                      | Seguridad | [FUTURO]  |
| [CP-HI-006](#cp-hi-006) | El dueño ve su historial completo                                       | Seguridad | [FUTURO]  |
| [CP-HI-007](#cp-hi-007) | Otra persona solo ve el resumen público                                 | Seguridad | [FUTURO]  |
| [CP-HI-008](#cp-hi-008) | Sin sesión no se lee el historial                                       | Negativo  | [FUTURO]  |
| [CP-HI-009](#cp-hi-009) | El dueño no puede editar el historial desde la pantalla                 | Negativo  | [FUTURO]  |
| [CP-HI-010](#cp-hi-010) | El servidor rechaza editar o borrar un evento pasado desde el historial | Seguridad | [FUTURO]  |
| [CP-HI-011](#cp-hi-011) | El evento en curso aparece sin resultado oficial                        | Funcional | [FUTURO]  |
| [CP-HI-012](#cp-hi-012) | No se puede leer el historial privado de otra persona por id            | Seguridad | [FUTURO]  |
| [CP-DO-001](#cp-do-001) | Subir un PDF permitido al proyecto                                      | Funcional | [FUTURO]  |
| [CP-DO-002](#cp-do-002) | Rechazar un tipo no permitido                                           | Negativo  | [FUTURO]  |
| [CP-DO-003](#cp-do-003) | Rechazar un video                                                       | Negativo  | [FUTURO]  |
| [CP-DO-004](#cp-do-004) | Límite de tamaño (borde)                                                | Seguridad | [FUTURO]  |
| [CP-DO-005](#cp-do-005) | Un documento privado lo ven el equipo y el admin                        | Seguridad | [FUTURO]  |
| [CP-DO-006](#cp-do-006) | Otro equipo no ve un documento privado (pantalla y servidor)            | Seguridad | [FUTURO]  |
| [CP-DO-007](#cp-do-007) | Un documento público no se ve ajenos antes del cierre                   | Seguridad | [FUTURO]  |
| [CP-DO-008](#cp-do-008) | Un documento público sí se ve después del cierre                        | Funcional | [FUTURO]  |
| [CP-DO-009](#cp-do-009) | No se puede subir un documento de proyecto después del cierre           | Negativo  | [FUTURO]  |
| [CP-DO-010](#cp-do-010) | No se puede borrar ni cambiar visibilidad después del cierre            | Negativo  | [FUTURO]  |
| [CP-DO-011](#cp-do-011) | Cambiar visibilidad antes del cierre                                    | Seguridad | [FUTURO]  |
| [CP-DO-012](#cp-do-012) | Sin sesión no se accede a los documentos                                | Negativo  | [FUTURO]  |
| [CP-DO-013](#cp-do-013) | Acceso directo por id a un documento privado ajeno                      | Seguridad | [FUTURO]  |
| [CP-DO-014](#cp-do-014) | Archivo disfrazado (extensión no coincide con el contenido)             | Seguridad | [FUTURO]  |
| [CP-DO-015](#cp-do-015) | Los documentos no salen en el CSV a patrocinadores                      | Seguridad | [FUTURO]  |
| [CP-IN-013](#cp-in-013) | Con sesión se ven las insignias de otra persona, sin su correo          | Seguridad | [FUTURO]  |

## Casos

### CP-IN-001

**Insignia de participación al unirse a un equipo**

> Comprobar el disparador propuesto de participación

- **Verifica:** [HU-IN-01](../03-historias-de-usuario/propuesta-futura.md#hu-in-01) CA-1 (camino feliz: veo la insignia del evento en mi perfil).
- **Requisitos:** [RF-IN-02](../02-requisitos/propuesta-futura.md#rf-in-02), [RF-IN-03](../02-requisitos/propuesta-futura.md#rf-in-03)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Evento existente; participante sin insignia de ese evento; equipo con cupo.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Carla (sin equipo).
  2. Unirse a Team Alfa con su código.
  3. Revisar `user_badges` (tabla propuesta) y `/perfil`.
- **Resultado esperado:** Queda una fila de `participation` con ese `event_id` y se ve en el perfil. [SUPUESTO]
- **Automatizable con Playwright:** No

### CP-IN-002

**Sin equipo no hay insignia de participación**

> Comprobar que registrarse solo no basta, según el supuesto

- **Verifica:** [HU-IN-01](../03-historias-de-usuario/propuesta-futura.md#hu-in-01) CA-1 (camino feliz: veo la insignia del evento en mi perfil).
- **Requisitos:** [RF-IN-03](../02-requisitos/propuesta-futura.md#rf-in-03)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Participante registrado sin `team_members` en el evento.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Con Carla sin equipo al cierre, pedir al Admin de prueba que ejecute el otorgamiento del evento.
  2. Revisar `user_badges` de Carla para ese evento.
- **Resultado esperado:** No existe insignia `participation`. [SUPUESTO]
- **Automatizable con Playwright:** No

### CP-IN-003

**Insignia de envío si el proyecto sigue `submitted` al cierre**

> Comprobar el disparador de proyecto enviado

- **Verifica:** [HU-IN-02](../03-historias-de-usuario/propuesta-futura.md#hu-in-02) CA-1 (camino feliz: proyecto enviado: el equipo recibe la insignia); [HU-IN-02](../03-historias-de-usuario/propuesta-futura.md#hu-in-02) CA-2 (error: proyecto en draft: nadie la recibe).
- **Requisitos:** [RF-IN-04](../02-requisitos/propuesta-futura.md#rf-in-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Equipo de 3 con proyecto `submitted`; fecha simulada después de `events.submissions_close_at`.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Ejecutar el otorgamiento del evento (proceso o acción de admin, según se defina).
  3. Revisar `user_badges` de cada miembro.
- **Resultado esperado:** Cada miembro tiene insignia `submission` de ese evento. [SUPUESTO]
- **Automatizable con Playwright:** No

### CP-IN-004

**Un `draft` al cierre no recibe insignia de envío**

> Comprobar que el no envío no genera la insignia

- **Verifica:** [HU-IN-02](../03-historias-de-usuario/propuesta-futura.md#hu-in-02) CA-2 (error: proyecto en draft: nadie la recibe); [HU-IN-02](../03-historias-de-usuario/propuesta-futura.md#hu-in-02) CA-1 (camino feliz: proyecto enviado: el equipo recibe la insignia).
- **Requisitos:** [RF-IN-04](../02-requisitos/propuesta-futura.md#rf-in-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Proyecto en `draft` al cierre; miembros en el equipo.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Con el proyecto de Team Beta en `draft` al cierre, iniciar sesión en `/login` como Admin de prueba.
  2. Ejecutar el otorgamiento del evento.
  3. Revisar `user_badges` de Dani.
- **Resultado esperado:** No hay insignia `submission` para esos miembros.
- **Automatizable con Playwright:** No

### CP-IN-005

**Proyecto que volvió a `draft` antes del cierre**

> Comprobar si la insignia de envío se revoca o ni siquiera se otorga

- **Verifica:** [HU-IN-02](../03-historias-de-usuario/propuesta-futura.md#hu-in-02) CA-1 (camino feliz: proyecto enviado: el equipo recibe la insignia); [HU-IN-02](../03-historias-de-usuario/propuesta-futura.md#hu-in-02) CA-2 (error: proyecto en draft: nadie la recibe).
- **Requisitos:** [RF-IN-04](../02-requisitos/propuesta-futura.md#rf-in-04)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Proyecto que estuvo `submitted` y volvió a `draft` (por ejemplo, el equipo bajó de 3) antes del cierre.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Con el proyecto de Team Alfa vuelto a `draft` antes del cierre, mover el cierre al pasado (`pnpm event:close-date`).
  2. Como Admin de prueba, ejecutar el otorgamiento.
  3. Revisar `user_badges` de Ana.
- **Resultado esperado:** Resultado por definir: no debería quedar una insignia de envío si al cierre no está `submitted`. Caso en espera.
- **Automatizable con Playwright:** No

### CP-IN-006

**Admin otorga insignia de premio**

> Comprobar el otorgamiento oficial del premio

- **Verifica:** [HU-IN-03](../03-historias-de-usuario/propuesta-futura.md#hu-in-03) CA-1 (camino feliz: el admin otorga el premio a cada miembro).
- **Requisitos:** [RF-IN-01](../02-requisitos/propuesta-futura.md#rf-in-01), [RF-IN-05](../02-requisitos/propuesta-futura.md#rf-in-05)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Calificación cerrada; resultado oficial; admin con sesión; equipo ganador.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. El admin otorga la insignia `prize` al equipo.
  3. Revisar `user_badges` de cada miembro.
- **Resultado esperado:** Cada miembro tiene la insignia de premio de ese evento. [SUPUESTO]
- **Automatizable con Playwright:** No

### CP-IN-007

**El premio no expone notas de jueces**

> Comprobar la privacidad al mostrar la insignia de premio

- **Verifica:** [HU-IN-03](../03-historias-de-usuario/propuesta-futura.md#hu-in-03) CA-2 (seguridad: el perfil muestra el premio sin notas).
- **Requisitos:** [RF-IN-05](../02-requisitos/propuesta-futura.md#rf-in-05), [RNF-IN-02](../02-requisitos/propuesta-futura.md#rnf-in-02)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Insignia `prize` otorgada; el proyecto tiene notas y comentarios.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Abrir `/u/[username de Ana]` (Team Alfa recibió la insignia de premio).
  3. Con la sesión de Beto, pedir directo al servidor los datos del perfil y de las insignias de Ana.
  4. Buscar en la pantalla y en las respuestas cualquier nota, comentario o promedio de jueces.
- **Resultado esperado:** Se ve la insignia de premio; no aparecen notas, comentarios ni promedios privados.
- **Automatizable con Playwright:** No

### CP-IN-008

**Insignias visibles en `/u/[username]` con sesión**

> Comprobar la vista pública propuesta

- **Verifica:** [HU-IN-01](../03-historias-de-usuario/propuesta-futura.md#hu-in-01) CA-2 (camino feliz: insignias de dos eventos en un solo perfil); [HU-IN-01](../03-historias-de-usuario/propuesta-futura.md#hu-in-01) CA-1 (camino feliz: veo la insignia del evento en mi perfil).
- **Requisitos:** [RF-IN-06](../02-requisitos/propuesta-futura.md#rf-in-06)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Persona con al menos una insignia; otra cuenta con sesión.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/u/[username]`.
  3. Revisar también `/perfil` como dueño.
  4. Revisar el contraste de textos y botones con una herramienta de contraste (por ejemplo, la de las herramientas del navegador, F12) y anotar lo que no llegue a AA.
- **Resultado esperado:** El perfil público muestra las insignias; `/perfil` las muestra en solo lectura; usable en celular y con teclado, contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines, accesibilidad web)
- **Automatizable con Playwright:** No

### CP-IN-009

**Insignias de varios eventos en el perfil global**

> Comprobar la acumulación entre eventos

- **Verifica:** [HU-IN-01](../03-historias-de-usuario/propuesta-futura.md#hu-in-01) CA-2 (camino feliz: insignias de dos eventos en un solo perfil).
- **Requisitos:** [RF-IN-02](../02-requisitos/propuesta-futura.md#rf-in-02), [RF-IN-08](../02-requisitos/propuesta-futura.md#rf-in-08), [RNF-IN-04](../02-requisitos/propuesta-futura.md#rnf-in-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** La misma persona con insignias en dos eventos.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/u/[username]`.
  3. Comparar con la lista de insignias que quien administra la base cargó en `user_badges` para Ana (pedirla antes de empezar).
- **Resultado esperado:** Se ven las insignias de ambos eventos en un solo perfil; cada una indica su evento.
- **Automatizable con Playwright:** No

### CP-IN-010

**Sin sesión no se listan insignias ni correos**

> Comprobar acceso y privacidad

- **Verifica:** [HU-IN-04](../03-historias-de-usuario/propuesta-futura.md#hu-in-04) CA-2 (por definir: sin sesión va a /login).
- **Requisitos:** [RF-IN-06](../02-requisitos/propuesta-futura.md#rf-in-06), [RNF-IN-02](../02-requisitos/propuesta-futura.md#rnf-in-02)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Sin sesión; perfil con insignias y correo en `users`.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. En una ventana de incógnito (sin sesión), abrir `/u/[username de Ana]`.
  2. Sin cookie de sesión, pedir directo al servidor la lista de insignias y el perfil de Ana.
- **Resultado esperado:** Redirección a `/login` ([SUPUESTO]) y la API no devuelve insignias ni correo.
- **Automatizable con Playwright:** No

### CP-IN-011

**Un participante no puede otorgarse una insignia**

> Comprobar que el otorgamiento no vive solo en la interfaz

- **Verifica:** [HU-IN-02](../03-historias-de-usuario/propuesta-futura.md#hu-in-02) CA-3 (seguridad: no puedo crearme una insignia a mano).
- **Requisitos:** [RF-IN-07](../02-requisitos/propuesta-futura.md#rf-in-07), [RNF-IN-01](../02-requisitos/propuesta-futura.md#rnf-in-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Participante con sesión.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Enviar directo una creación de `user_badges` con `kind` `prize` (y otra con `submission`).
  3. Revisar la tabla propuesta.
- **Resultado esperado:** Solicitud rechazada y sin filas nuevas.
- **Automatizable con Playwright:** No

### CP-IN-012

**Un juez no puede autoasignarse el premio**

> Comprobar el permiso de otorgamiento

- **Verifica:** [HU-IN-03](../03-historias-de-usuario/propuesta-futura.md#hu-in-03) CA-1 (camino feliz: el admin otorga el premio a cada miembro).
- **Requisitos:** [RF-IN-05](../02-requisitos/propuesta-futura.md#rf-in-05)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Juez con sesión; evento con calificación.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura.
  2. Enviar directo el otorgamiento de insignia `prize` a su propio `user_id` o a un tercero.
- **Resultado esperado:** Rechazada; solo un admin o el proceso oficial puede otorgarla. [SUPUESTO]
- **Automatizable con Playwright:** No

### CP-HI-001

**El dueño ve sus eventos pasados**

> Comprobar la lista básica del historial

- **Verifica:** [HU-HI-04](../03-historias-de-usuario/propuesta-futura.md#hu-hi-04) CA-1 (camino feliz: el admin ve el historial de una persona); [HU-HI-03](../03-historias-de-usuario/propuesta-futura.md#hu-hi-03) CA-1 (seguridad: resumen público de otra persona sin datos privados); [HU-HI-01](../03-historias-de-usuario/propuesta-futura.md#hu-hi-01) CA-2 (camino feliz: evento en curso como «en progreso»).
- **Requisitos:** [RF-HI-01](../02-requisitos/propuesta-futura.md#rf-hi-01), [RF-HI-07](../02-requisitos/propuesta-futura.md#rf-hi-07), [RF-HI-08](../02-requisitos/propuesta-futura.md#rf-hi-08), [RNF-HI-04](../02-requisitos/propuesta-futura.md#rnf-hi-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Persona que fue `team_members` en un evento cerrado y no en otro evento ajeno.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir la ruta propuesta `/historial`.
- **Resultado esperado:** Aparece el evento en el que participó y no aparece el evento ajeno.
- **Automatizable con Playwright:** No

### CP-HI-002

**Cada evento muestra equipo, rol y proyecto**

> Comprobar el detalle por evento

- **Verifica:** [HU-HI-01](../03-historias-de-usuario/propuesta-futura.md#hu-hi-01) CA-1 (camino feliz: veo evento, equipo, rol y proyecto).
- **Requisitos:** [RF-HI-02](../02-requisitos/propuesta-futura.md#rf-hi-02), [RF-HI-07](../02-requisitos/propuesta-futura.md#rf-hi-07)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Participó como lead de un equipo con proyecto `submitted`.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir el detalle de ese evento en el historial.
  3. Comparar con `teams`, `team_members.role` y `projects`.
- **Resultado esperado:** Se ven el nombre del equipo, el rol lead y el proyecto enviado, coherentes con la base.
- **Automatizable con Playwright:** No

### CP-HI-003

**Sin cierre de calificación no hay resultado oficial**

> Comprobar que el resultado no se adelanta

- **Verifica:** [HU-HI-02](../03-historias-de-usuario/propuesta-futura.md#hu-hi-02) CA-2 (por definir: resultado oficial visible, notas no); [HU-HI-02](../03-historias-de-usuario/propuesta-futura.md#hu-hi-02) CA-1 (seguridad: antes del cierre de calificación no veo resultado).
- **Requisitos:** [RF-HI-03](../02-requisitos/propuesta-futura.md#rf-hi-03)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Evento con notas de jueces; la calificación no está cerrada.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/historial` como dueña.
  3. Pedir el mismo dato directo al servidor.
- **Resultado esperado:** No se muestra puesto, premio, promedio ni notas.
- **Automatizable con Playwright:** No

### CP-HI-004

**Con la calificación cerrada se ve el resultado oficial**

> Comprobar la aparición del resultado

- **Verifica:** [HU-HI-02](../03-historias-de-usuario/propuesta-futura.md#hu-hi-02) CA-2 (por definir: resultado oficial visible, notas no).
- **Requisitos:** [RF-HI-03](../02-requisitos/propuesta-futura.md#rf-hi-03)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Mismo evento, ahora con calificación cerrada y un resultado oficial definido.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Con la calificación cerrada, iniciar sesión en `/login` como Ana.
  2. Abrir `/historial`.
- **Resultado esperado:** Se ve el resultado oficial acordado (puesto o premio). [SUPUESTO] Caso en espera si aún no se define qué es el resultado.
- **Automatizable con Playwright:** No

### CP-HI-005

**Las notas de jueces nunca aparecen en el historial**

> Comprobar la regla de privacidad del plan

- **Verifica:** [HU-HI-02](../03-historias-de-usuario/propuesta-futura.md#hu-hi-02) CA-1 (seguridad: antes del cierre de calificación no veo resultado); [HU-HI-03](../03-historias-de-usuario/propuesta-futura.md#hu-hi-03) CA-1 (seguridad: resumen público de otra persona sin datos privados); [HU-HI-02](../03-historias-de-usuario/propuesta-futura.md#hu-hi-02) CA-2 (por definir: resultado oficial visible, notas no).
- **Requisitos:** [RF-HI-03](../02-requisitos/propuesta-futura.md#rf-hi-03), [RNF-HI-02](../02-requisitos/propuesta-futura.md#rnf-hi-02)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Evento con notas y comentarios, calificación cerrada.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir su historial.
  2. Como Dani, abrir `/u/ana`.
  3. Revisar en F12 las respuestas del servidor de las dos pantallas.
- **Resultado esperado:** No hay notas, comentarios ni desglose por juez en ningún caso.
- **Automatizable con Playwright:** No

### CP-HI-006

**El dueño ve su historial completo**

> Comprobar la vista privada

- **Verifica:** [HU-HI-01](../03-historias-de-usuario/propuesta-futura.md#hu-hi-01) CA-2 (camino feliz: evento en curso como «en progreso»); [HU-HI-01](../03-historias-de-usuario/propuesta-futura.md#hu-hi-01) CA-1 (camino feliz: veo evento, equipo, rol y proyecto); [HU-HI-03](../03-historias-de-usuario/propuesta-futura.md#hu-hi-03) CA-1 (seguridad: resumen público de otra persona sin datos privados).
- **Requisitos:** [RF-HI-04](../02-requisitos/propuesta-futura.md#rf-hi-04), [RNF-HI-03](../02-requisitos/propuesta-futura.md#rnf-hi-03)
- **Técnica:** Partición de equivalencia · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Dueño con sesión; historial con al menos un evento.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/historial` y el bloque de `/perfil`.
  3. Revisar el contraste de textos y botones con una herramienta de contraste (por ejemplo, la de las herramientas del navegador, F12) y anotar lo que no llegue a AA.
- **Resultado esperado:** Ve su lista completa según RF-HI-02 y RF-HI-03. Usable en celular y con teclado, contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines, accesibilidad web)
- **Automatizable con Playwright:** No

### CP-HI-007

**Otra persona solo ve el resumen público**

> Comprobar la diferencia dueño / tercero

- **Verifica:** [HU-HI-03](../03-historias-de-usuario/propuesta-futura.md#hu-hi-03) CA-1 (seguridad: resumen público de otra persona sin datos privados); [HU-HI-04](../03-historias-de-usuario/propuesta-futura.md#hu-hi-04) CA-2 (seguridad: un participante no puede pedirlo).
- **Requisitos:** [RF-HI-04](../02-requisitos/propuesta-futura.md#rf-hi-04), [RF-HI-08](../02-requisitos/propuesta-futura.md#rf-hi-08), [RNF-HI-01](../02-requisitos/propuesta-futura.md#rnf-hi-01)
- **Técnica:** Tabla de decisión · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Ana con historial; otra cuenta con sesión.
- **Datos de prueba:** Dani (`dani@ejemplo.com`, participante, lead de Team Beta); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Dani.
  2. Abrir `/u/ana`.
  3. Pedir directo el historial privado de Ana.
- **Resultado esperado:** El perfil muestra solo el resumen público; la solicitud del detalle privado se rechaza.
- **Automatizable con Playwright:** No

### CP-HI-008

**Sin sesión no se lee el historial**

> Comprobar el acceso

- **Verifica:** [HU-HI-03](../03-historias-de-usuario/propuesta-futura.md#hu-hi-03) CA-2 (seguridad: sin sesión va a /login y la API no responde datos).
- **Requisitos:** [RF-HI-04](../02-requisitos/propuesta-futura.md#rf-hi-04), [RNF-HI-02](../02-requisitos/propuesta-futura.md#rnf-hi-02)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Sin sesión.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Abrir `/historial` y `/u/[username]`.
  2. Pedir el historial directo al servidor.
- **Resultado esperado:** Redirección a `/login` y la API no devuelve datos del historial ni correos.
- **Automatizable con Playwright:** No

### CP-HI-009

**El dueño no puede editar el historial desde la pantalla**

> Comprobar que la vista es de solo lectura en la UI

- **Verifica:** [HU-HI-04](../03-historias-de-usuario/propuesta-futura.md#hu-hi-04) CA-1 (camino feliz: el admin ve el historial de una persona).
- **Requisitos:** [RF-HI-05](../02-requisitos/propuesta-futura.md#rf-hi-05)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Dueño con sesión; evento pasado.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/historial`.
  3. Buscar acciones de editar equipo, proyecto o resultado.
- **Resultado esperado:** No hay formularios de edición; todo se ve en solo lectura.
- **Automatizable con Playwright:** No

### CP-HI-010

**El servidor rechaza editar o borrar un evento pasado desde el historial**

> Comprobar la regla en el servidor, no solo en la pantalla

- **Verifica:** [HU-HI-04](../03-historias-de-usuario/propuesta-futura.md#hu-hi-04) CA-2 (seguridad: un participante no puede pedirlo); [HU-HI-03](../03-historias-de-usuario/propuesta-futura.md#hu-hi-03) CA-2 (seguridad: sin sesión va a /login y la API no responde datos).
- **Requisitos:** [RF-HI-05](../02-requisitos/propuesta-futura.md#rf-hi-05), [RNF-HI-01](../02-requisitos/propuesta-futura.md#rnf-hi-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Participante con sesión y un evento pasado.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Enviar directo una edición o un borrado de equipo, proyecto o resultado "de historial".
- **Resultado esperado:** Rechazada y sin cambios en `teams`, `projects` ni notas.
- **Automatizable con Playwright:** No

### CP-HI-011

**El evento en curso aparece sin resultado oficial**

> Comprobar el estado "en progreso"

- **Verifica:** [HU-HI-01](../03-historias-de-usuario/propuesta-futura.md#hu-hi-01) CA-2 (camino feliz: evento en curso como «en progreso»).
- **Requisitos:** [RF-HI-06](../02-requisitos/propuesta-futura.md#rf-hi-06)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [FUTURO]
- **Precondiciones:** La persona está en un equipo del evento actual, antes del cierre de la calificación.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/historial`.
- **Resultado esperado:** El evento actual se lista como en progreso y sin resultado oficial.
- **Automatizable con Playwright:** No

### CP-HI-012

**No se puede leer el historial privado de otra persona por id**

> Comprobar el acceso directo (IDOR: Insecure Direct Object Reference, referencia insegura a un objeto)

- **Verifica:** [HU-HI-04](../03-historias-de-usuario/propuesta-futura.md#hu-hi-04) CA-2 (seguridad: un participante no puede pedirlo).
- **Requisitos:** [RF-HI-08](../02-requisitos/propuesta-futura.md#rf-hi-08)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Sesión de un participante; id de otra persona con historial.
- **Datos de prueba:** Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Dani.
  2. Pedir directo el historial privado de esa otra persona.
  3. Repetir sin haber participado en su evento.
- **Resultado esperado:** Rechazada y sin datos privados. El historial de un juez (si existiera) no se exhibe a terceros.
- **Automatizable con Playwright:** No

### CP-DO-001

**Subir un PDF permitido al proyecto**

> Comprobar la subida válida a un proyecto

- **Verifica:** [HU-DO-01](../03-historias-de-usuario/propuesta-futura.md#hu-do-01) CA-1 (camino feliz: subo un PDF privado al proyecto).
- **Requisitos:** [RF-DO-01](../02-requisitos/propuesta-futura.md#rf-do-01), [RNF-DO-04](../02-requisitos/propuesta-futura.md#rnf-do-04), [RNF-DO-05](../02-requisitos/propuesta-futura.md#rnf-do-05)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Miembro de un equipo; evento abierto; PDF (Portable Document Format, formato de documento portátil) dentro del tamaño propuesto.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. En `/proyecto` subir el PDF.
  3. Revisar la tabla propuesta `documents` y que el archivo esté en Vercel Blob (no en el repo).
- **Resultado esperado:** Se crea el documento con `scope` `project`, `blob_url` y `uploaded_by`. [SUPUESTO]
- **Automatizable con Playwright:** No

### CP-DO-002

**Rechazar un tipo no permitido**

> Comprobar la lista de tipos

- **Verifica:** [HU-DO-04](../03-historias-de-usuario/propuesta-futura.md#hu-do-04) CA-2 (seguridad: archivo que pasa el tamaño máximo se rechaza); [HU-DO-04](../03-historias-de-usuario/propuesta-futura.md#hu-do-04) CA-1 (seguridad: video o archivo disfrazado se rechaza).
- **Requisitos:** [RF-DO-06](../02-requisitos/propuesta-futura.md#rf-do-06), [RNF-DO-02](../02-requisitos/propuesta-futura.md#rnf-do-02)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Evento abierto; archivo `.exe` u otro tipo no acordado.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Intentarlo desde la pantalla y directo al servidor.
- **Resultado esperado:** Rechazado; no hay fila nueva ni objeto en Blob.
- **Automatizable con Playwright:** No

### CP-DO-003

**Rechazar un video**

> Comprobar que PLAN L113 también aplica a esta área

- **Verifica:** [HU-DO-04](../03-historias-de-usuario/propuesta-futura.md#hu-do-04) CA-1 (seguridad: video o archivo disfrazado se rechaza).
- **Requisitos:** [RF-DO-05](../02-requisitos/propuesta-futura.md#rf-do-05), [RNF-DO-03](../02-requisitos/propuesta-futura.md#rnf-do-03), [RNF-DO-04](../02-requisitos/propuesta-futura.md#rnf-do-04)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Evento abierto; archivo `mp4` (y otro `webm`).
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Subirlos por la pantalla y directo al servidor.
- **Resultado esperado:** Ambos se rechazan y no se guardan. Mensaje en español con voseo.
- **Automatizable con Playwright:** No

### CP-DO-004

**Límite de tamaño (borde)**

> Comprobar el máximo propuesto

- **Verifica:** [HU-DO-04](../03-historias-de-usuario/propuesta-futura.md#hu-do-04) CA-2 (seguridad: archivo que pasa el tamaño máximo se rechaza).
- **Requisitos:** [RF-DO-06](../02-requisitos/propuesta-futura.md#rf-do-06), [RNF-DO-02](../02-requisitos/propuesta-futura.md#rnf-do-02)
- **Técnica:** Valores límite · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Dos archivos del tipo permitido: uno del tamaño máximo propuesto (10 MB, megabytes) y otro de ese tamaño más 1 byte.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Subirlos directo al servidor.
- **Resultado esperado:** El que se pasa se rechaza. El del límite exacto queda por definir. [SUPUESTO] de 10 MB. Caso en espera en el borde.
- **Automatizable con Playwright:** No

### CP-DO-005

**Un documento privado lo ven el equipo y el admin**

> Comprobar la visibilidad privada permitida

- **Verifica:** [HU-DO-05](../03-historias-de-usuario/propuesta-futura.md#hu-do-05) CA-2 (por definir: documento de perfil público); [HU-DO-05](../03-historias-de-usuario/propuesta-futura.md#hu-do-05) CA-1 (seguridad: documento de perfil privado: solo yo y el admin).
- **Requisitos:** [RF-DO-02](../02-requisitos/propuesta-futura.md#rf-do-02), [RF-DO-03](../02-requisitos/propuesta-futura.md#rf-do-03)
- **Técnica:** Tabla de decisión · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Documento `private` de un proyecto y otro `private` de perfil; sesiones de un miembro, de un admin, de un juez y de un tercero.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Admin de prueba (`admin@ejemplo.com`, admin); Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Con un documento privado del proyecto de Team Alfa, abrirlo como Beto (equipo), como Admin de prueba y como Dani (otro equipo).
  2. Con un documento privado del perfil de Beto, abrirlo como Beto, como Admin de prueba y como Dani.
- **Resultado esperado:** Miembro y admin lo ven. El juez, por defecto, no ([SUPUESTO]).. Además: un documento privado de perfil lo ven la persona dueña y el admin; otra persona con sesión no lo ve en `/u/[username]` (cubre RF-DO-02 y HU-DO-05)
- **Automatizable con Playwright:** No

### CP-DO-006

**Otro equipo no ve un documento privado (pantalla y servidor)**

> Comprobar que no se filtra lo privado

- **Verifica:** [HU-DO-01](../03-historias-de-usuario/propuesta-futura.md#hu-do-01) CA-2 (seguridad: otro equipo no lo ve ni descarga).
- **Requisitos:** [RF-DO-03](../02-requisitos/propuesta-futura.md#rf-do-03), [RNF-DO-01](../02-requisitos/propuesta-futura.md#rnf-do-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Team Alfa tiene un documento privado en su proyecto; se conoce el id del proyecto y del archivo.
- **Datos de prueba:** Dani (`dani@ejemplo.com`, participante, lead de Team Beta); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Dani (Team Beta).
  2. Abrir `/proyectos/[id del proyecto de Team Alfa]` y pedir el archivo por id directo.
- **Resultado esperado:** Sin datos del archivo y sin descarga.
- **Automatizable con Playwright:** No

### CP-DO-007

**Un documento público no se ve ajenos antes del cierre**

> Comprobar la regla tipo galería, antes de `events.submissions_close_at`

- **Verifica:** [HU-DO-02](../03-historias-de-usuario/propuesta-futura.md#hu-do-02) CA-1 (seguridad: documento público oculto antes del cierre).
- **Requisitos:** [RF-DO-04](../02-requisitos/propuesta-futura.md#rf-do-04), [RF-DO-08](../02-requisitos/propuesta-futura.md#rf-do-08)
- **Técnica:** Partición de equivalencia · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Evento abierto; documento `public` del equipo A; sesión de B.
- **Datos de prueba:** Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Dani.
  2. Intentar verlo en la galería y por id directo.
- **Resultado esperado:** B no lo ve. El equipo A y el admin sí.
- **Automatizable con Playwright:** No

### CP-DO-008

**Un documento público sí se ve después del cierre**

> Comprobar la apertura posterior al cierre

- **Verifica:** [HU-DO-02](../03-historias-de-usuario/propuesta-futura.md#hu-do-02) CA-2 (camino feliz: documento público visible después del cierre).
- **Requisitos:** [RF-DO-04](../02-requisitos/propuesta-futura.md#rf-do-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Proyecto `submitted` con documento `public` y otro `private`; fecha simulada después de `events.submissions_close_at`; otra persona con sesión.
- **Datos de prueba:** Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Dani.
  2. Abrir `/proyectos/[id]`.
- **Resultado esperado:** Se ve solo el público; el privado sigue oculto.
- **Automatizable con Playwright:** No

### CP-DO-009

**No se puede subir un documento de proyecto después del cierre**

> Comprobar la solo lectura posterior a `events.submissions_close_at`

- **Verifica:** [HU-DO-01](../03-historias-de-usuario/propuesta-futura.md#hu-do-01) CA-2 (seguridad: otro equipo no lo ve ni descarga); [HU-DO-05](../03-historias-de-usuario/propuesta-futura.md#hu-do-05) CA-2 (por definir: documento de perfil público).
- **Requisitos:** [RF-DO-07](../02-requisitos/propuesta-futura.md#rf-do-07)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Fecha simulada después del cierre; miembro del equipo.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Intentar subir un PDF por la pantalla y directo al servidor.
- **Resultado esperado:** Rechazado; no hay archivo nuevo. [SUPUESTO]
- **Automatizable con Playwright:** No

### CP-DO-010

**No se puede borrar ni cambiar visibilidad después del cierre**

> Comprobar que borrar y recategorizar también se bloquean

- **Verifica:** [HU-DO-01](../03-historias-de-usuario/propuesta-futura.md#hu-do-01) CA-2 (seguridad: otro equipo no lo ve ni descarga).
- **Requisitos:** [RF-DO-07](../02-requisitos/propuesta-futura.md#rf-do-07)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Documento existente; fecha después del cierre.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Intentar borrarlo y cambiarlo de `private` a `public` (pantalla y servidor).
- **Resultado esperado:** Ambas operaciones se rechazan y el documento no cambia.
- **Automatizable con Playwright:** No

### CP-DO-011

**Cambiar visibilidad antes del cierre**

> Comprobar RF-DO-08 mientras el evento está abierto

- **Verifica:** [HU-DO-02](../03-historias-de-usuario/propuesta-futura.md#hu-do-02) CA-1 (seguridad: documento público oculto antes del cierre).
- **Requisitos:** [RF-DO-07](../02-requisitos/propuesta-futura.md#rf-do-07), [RF-DO-08](../02-requisitos/propuesta-futura.md#rf-do-08)
- **Técnica:** Transición de estados · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Evento abierto; documento del equipo; miembro con sesión.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Pasarlo de privado a público.
  3. Volver a privado.
- **Resultado esperado:** Ambos cambios quedan guardados y la visibilidad siguiente respeta el nuevo valor.
- **Automatizable con Playwright:** No

### CP-DO-012

**Sin sesión no se accede a los documentos**

> Comprobar el acceso anónimo

- **Verifica:** [HU-DO-01](../03-historias-de-usuario/propuesta-futura.md#hu-do-01) CA-2 (seguridad: otro equipo no lo ve ni descarga); [HU-DO-03](../03-historias-de-usuario/propuesta-futura.md#hu-do-03) CA-1 (camino feliz: después del cierre veo solo el público); [HU-DO-03](../03-historias-de-usuario/propuesta-futura.md#hu-do-03) CA-2 (seguridad: sin sesión no recibo archivos).
- **Requisitos:** [RNF-DO-01](../02-requisitos/propuesta-futura.md#rnf-do-01)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Sin sesión; evento cerrado con un documento público.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Abrir `/proyectos/[id]` y pedir el archivo directo.
- **Resultado esperado:** Redirección a `/login` y la API no devuelve el archivo.
- **Automatizable con Playwright:** No

### CP-DO-013

**Acceso directo por id a un documento privado ajeno**

> Comprobar la regla en el servidor (IDOR: Insecure Direct Object Reference, referencia insegura a un objeto)

- **Verifica:** [HU-DO-01](../03-historias-de-usuario/propuesta-futura.md#hu-do-01) CA-2 (seguridad: otro equipo no lo ve ni descarga).
- **Requisitos:** [RNF-DO-01](../02-requisitos/propuesta-futura.md#rnf-do-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Id de un documento `private` de A; sesión de B (y otra prueba sin sesión).
- **Datos de prueba:** visitante sin sesión (ventana de incógnito); Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir el archivo por id.
- **Resultado esperado:** Rechazada y sin bytes del archivo.
- **Automatizable con Playwright:** No

### CP-DO-014

**Archivo disfrazado (extensión no coincide con el contenido)**

> Comprobar que el tipo se valida por el contenido, no solo por el nombre

- **Verifica:** [HU-DO-04](../03-historias-de-usuario/propuesta-futura.md#hu-do-04) CA-1 (seguridad: video o archivo disfrazado se rechaza).
- **Requisitos:** [RF-DO-05](../02-requisitos/propuesta-futura.md#rf-do-05), [RF-DO-06](../02-requisitos/propuesta-futura.md#rf-do-06), [RNF-DO-03](../02-requisitos/propuesta-futura.md#rnf-do-03)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Evento abierto; un video o un ejecutable renombrado a `.pdf`.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Subirlo directo al servidor.
- **Resultado esperado:** Rechazado; no se guarda en Blob ni en `documents`. [SUPUESTO] de inspección de `content_type` real.
- **Automatizable con Playwright:** No

### CP-DO-015

**Los documentos no salen en el CSV a patrocinadores**

> Comprobar que la exportación actual no se ensancha por esta área

- **Verifica:** ningún CA en particular: es un requisito de calidad que aplica a todas las HU del área (ver «Requisitos que cubre»).
- **Requisitos:** [RF-DO-09](../02-requisitos/propuesta-futura.md#rf-do-09)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Proyecto con documentos; participantes con y sin consentimiento; admin con sesión.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Descargar los CSV (Comma-Separated Values, valores separados por comas) de participantes, equipos y proyectos.
- **Resultado esperado:** No incluyen archivos ni URLs (Uniform Resource Locators, direcciones web) de documentos. Si en un futuro se agregaran, solo con `consents`. [SUPUESTO]
- **Automatizable con Playwright:** No

### CP-IN-013

**Con sesión se ven las insignias de otra persona, sin su correo**

> Cubrir HU-IN-04 CA-1: ver las insignias de Ana en `/u/ana` sin ver su correo ni otros datos privados.

- **Verifica:** [HU-IN-04](../03-historias-de-usuario/propuesta-futura.md#hu-in-04) CA-1 (seguridad: veo insignias de otra persona sin su correo).
- **Requisitos:** [RF-IN-06](../02-requisitos/propuesta-futura.md#rf-in-06), [RNF-IN-02](../02-requisitos/propuesta-futura.md#rnf-in-02), [RNF-IN-03](../02-requisitos/propuesta-futura.md#rnf-in-03)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [FUTURO]
- **Precondiciones:** Propuesta futura aprobada. Ana tiene al menos una insignia y Beto tiene sesión.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Abrir `/u/ana`.
  3. Revisar que aparecen las insignias de Ana.
  4. Buscar en la pantalla y en la respuesta del servidor (F12, pestaña Red) el correo `ana@ejemplo.com` u otros datos privados.
- **Resultado esperado:** Beto ve las insignias de Ana y el correo de Ana no aparece ni en la pantalla ni en la respuesta del servidor. Si el área entra al alcance está por definir.
- **Automatizable con Playwright:** No
