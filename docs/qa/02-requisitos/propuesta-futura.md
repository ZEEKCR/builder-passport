# Requisitos · Propuesta futura (IN, HI y DO) [FUTURO]

[Volver al índice de requisitos](README.md)

[FUTURO] Estos requisitos cubren Insignias (IN), Historial (HI) y Documentos públicos y privados (DO). Son una propuesta de QA fuera del alcance actual del plan: no se prueban hasta que el equipo los apruebe.

## Resumen

| ID                      | Requisito                                        | Tipo                            | Prioridad |
| ----------------------- | ------------------------------------------------ | ------------------------------- | --------- |
| [RF-IN-01](#rf-in-01)   | Catálogo de insignias (`badges`)                 | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-IN-02](#rf-in-02)   | Insignias otorgadas (`user_badges`) por evento   | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-IN-03](#rf-in-03)   | Insignia de participación                        | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-IN-04](#rf-in-04)   | Insignia de proyecto enviado                     | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-IN-05](#rf-in-05)   | Insignia de premio la otorga un admin            | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-IN-06](#rf-in-06)   | Insignias visibles en el perfil                  | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-IN-07](#rf-in-07)   | Solo el servidor otorga o revoca                 | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-IN-08](#rf-in-08)   | Insignias de varios eventos en un perfil         | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-HI-01](#rf-hi-01)   | Lista de eventos en que participó                | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-HI-02](#rf-hi-02)   | Equipo, rol y proyecto por evento                | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-HI-03](#rf-hi-03)   | Resultado oficial sin notas                      | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-HI-04](#rf-hi-04)   | Dónde se ve el historial                         | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-HI-05](#rf-hi-05)   | Historial de solo lectura                        | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-HI-06](#rf-hi-06)   | Evento en curso «en progreso»                    | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-HI-07](#rf-hi-07)   | Vista sobre datos existentes, sin tabla paralela | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-HI-08](#rf-hi-08)   | Historial privado de cada persona                | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-DO-01](#rf-do-01)   | Documentos del proyecto                          | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-DO-02](#rf-do-02)   | Documentos del perfil                            | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-DO-03](#rf-do-03)   | Quién ve un documento privado                    | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-DO-04](#rf-do-04)   | Documento público visible después del cierre     | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-DO-05](#rf-do-05)   | Los videos nunca se suben                        | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-DO-06](#rf-do-06)   | Tipo y tamaño validados en el servidor           | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-DO-07](#rf-do-07)   | Quién sube o borra, y solo lectura al cierre     | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-DO-08](#rf-do-08)   | Visibilidad privada o pública                    | Funcional (propuesta futura)    | [FUTURO]  |
| [RF-DO-09](#rf-do-09)   | Documentos fuera de los CSV                      | Funcional (propuesta futura)    | [FUTURO]  |
| [RNF-IN-01](#rnf-in-01) | Insignias validadas en el servidor               | No funcional (propuesta futura) | [FUTURO]  |
| [RNF-IN-02](#rnf-in-02) | Insignias sin datos privados                     | No funcional (propuesta futura) | [FUTURO]  |
| [RNF-IN-03](#rnf-in-03) | Insignias en celular, con voseo y AA             | No funcional (propuesta futura) | [FUTURO]  |
| [RNF-IN-04](#rnf-in-04) | Perfil usable con muchas insignias               | No funcional (propuesta futura) | [FUTURO]  |
| [RNF-HI-01](#rnf-hi-01) | Historial validado en el servidor                | No funcional (propuesta futura) | [FUTURO]  |
| [RNF-HI-02](#rnf-hi-02) | Historial sin datos privados                     | No funcional (propuesta futura) | [FUTURO]  |
| [RNF-HI-03](#rnf-hi-03) | Historial en celular, con voseo y AA             | No funcional (propuesta futura) | [FUTURO]  |
| [RNF-HI-04](#rnf-hi-04) | Vista usable con varios eventos                  | No funcional (propuesta futura) | [FUTURO]  |
| [RNF-DO-01](#rnf-do-01) | Permisos de documentos en el servidor            | No funcional (propuesta futura) | [FUTURO]  |
| [RNF-DO-02](#rnf-do-02) | Tipos y tamaño máximo                            | No funcional (propuesta futura) | [FUTURO]  |
| [RNF-DO-03](#rnf-do-03) | Videos rechazados también por contenido          | No funcional (propuesta futura) | [FUTURO]  |
| [RNF-DO-04](#rnf-do-04) | Documentos en celular, con voseo y AA            | No funcional (propuesta futura) | [FUTURO]  |
| [RNF-DO-05](#rnf-do-05) | Almacenamiento en Vercel Blob                    | No funcional (propuesta futura) | [FUTURO]  |

## Detalle

### RF-IN-01

**Catálogo de insignias (`badges`)**

- **Enunciado:** Existirá un catálogo de tipos de insignia en la tabla propuesta `badges`, con nombre, descripción, ícono y un `kind` propuesto (`participation`, `submission`, `prize`).
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-IN-02

**Insignias otorgadas (`user_badges`) por evento**

- **Enunciado:** Cada otorgamiento se guarda en la tabla propuesta `user_badges`, unido a `users` (el perfil es global) y a `events` (los datos van por evento), con `granted_at`.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-IN-03

**Insignia de participación**

- **Enunciado:** La insignia de participación se otorga cuando la persona es miembro de un equipo del evento (`team_members`).
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-IN-04

**Insignia de proyecto enviado**

- **Enunciado:** La insignia de proyecto enviado se otorga si el proyecto del equipo queda en `submitted` y sigue así al cierre (`events.submissions_close_at`). Un `draft` no la recibe.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-IN-05

**Insignia de premio la otorga un admin**

- **Enunciado:** La insignia de premio de jueces la otorga un admin a partir del resultado oficial, nunca a partir de una autoasignación, y no muestra notas ni comentarios de jueces.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-IN-06

**Insignias visibles en el perfil**

- **Enunciado:** Las insignias se muestran en `/u/[username]` a usuarios con sesión, junto al perfil público, y nunca revelan correo ni datos privados. También aparecen en solo lectura en `/perfil` para la persona dueña.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-IN-07

**Solo el servidor otorga o revoca**

- **Enunciado:** Solo el servidor otorga o revoca insignias (proceso automático o un admin). Un participante no puede crearse, editarse ni borrarse una insignia con una solicitud directa.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-IN-08

**Insignias de varios eventos en un perfil**

- **Enunciado:** Una misma persona acumula insignias de varios eventos en su perfil global; cada una sigue indicando de qué evento viene.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-HI-01

**Lista de eventos en que participó**

- **Enunciado:** El historial lista los eventos en los que la persona participó como miembro de un equipo (`team_members` + `events`).
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-HI-02

**Equipo, rol y proyecto por evento**

- **Enunciado:** Por cada evento se muestra el equipo, el rol en el equipo (lead o miembro) y el proyecto (nombre y estado `draft` o `submitted`).
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-HI-03

**Resultado oficial sin notas**

- **Enunciado:** Si hay resultado oficial, se muestra solo después de que un admin cierre la calificación, y nunca incluye notas ni comentarios de jueces.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-HI-04

**Dónde se ve el historial**

- **Enunciado:** La persona dueña ve su historial en la ruta propuesta `/historial` y en `/perfil`. Otra persona con sesión ve solo el resumen público en `/u/[username]`.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-HI-05

**Historial de solo lectura**

- **Enunciado:** El historial es de solo lectura para el participante: no se puede crear, editar ni borrar un equipo, un proyecto o un resultado pasado desde esa vista, ni con una solicitud directa.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-HI-06

**Evento en curso «en progreso»**

- **Enunciado:** El evento en curso puede aparecer como "en progreso", sin resultado oficial, mientras no se cierre la calificación.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-HI-07

**Vista sobre datos existentes, sin tabla paralela**

- **Enunciado:** El historial es una vista sobre los datos por evento ya existentes (`events`, `team_members`, `teams`, `projects`) más el perfil global; no reemplaza ni duplica `profiles`.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-HI-08

**Historial privado de cada persona**

- **Enunciado:** Una persona no ve el historial privado de otra (solo el resumen público acordado) y, sin participación en un evento, ese evento no aparece en su propia lista. El historial de un juez queda por definir.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-DO-01

**Documentos del proyecto**

- **Enunciado:** Un miembro del equipo puede adjuntar documentos al proyecto de su equipo en la tabla propuesta `documents` (`scope` = `project`), antes de `events.submissions_close_at`.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-DO-02

**Documentos del perfil**

- **Enunciado:** Una persona puede adjuntar documentos a su perfil (`scope` = `profile`) desde `/perfil`.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-DO-03

**Quién ve un documento privado**

- **Enunciado:** Un documento privado de proyecto lo ven solo los miembros de ese equipo y el admin. Un documento privado de perfil lo ven solo la persona dueña y el admin.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-DO-04

**Documento público visible después del cierre**

- **Enunciado:** Un documento público de un proyecto `submitted` se vuelve visible para usuarios con sesión después de `events.submissions_close_at`, en `/proyectos/[id]`. Antes del cierre solo lo ven el equipo y el admin.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-DO-05

**Los videos nunca se suben**

- **Enunciado:** Los videos nunca se suben: el servidor rechaza tipos de video (por ejemplo `video/mp4`) aunque se salte la pantalla, en coherencia con "los videos nunca se suben".
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-DO-06

**Tipo y tamaño validados en el servidor**

- **Enunciado:** El tipo y el tamaño permitidos se validan en el servidor, no solo en el formulario.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-DO-07

**Quién sube o borra, y solo lectura al cierre**

- **Enunciado:** Antes del cierre, solo los miembros del equipo (proyecto) o la persona dueña (perfil) pueden subir, borrar o cambiar la visibilidad. Después de `events.submissions_close_at`, los documentos de proyecto quedan en solo lectura.
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-DO-08

**Visibilidad privada o pública**

- **Enunciado:** Cada documento tiene visibilidad `private` o `public` (valores propuestos) y se puede cambiar solo mientras la edición esté permitida (RF-DO-07).
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RF-DO-09

**Documentos fuera de los CSV**

- **Enunciado:** Los documentos no forman parte de los CSV de exportación a patrocinadores del MVP. Si en un futuro se exportaran, solo con consentimiento (`consents`).
- **Tipo:** Funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-IN-01

**Insignias validadas en el servidor**

- **Enunciado:** Seguridad: otorgar, revocar y consultar insignias se valida en el servidor, nunca solo en la interfaz.
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-IN-02

**Insignias sin datos privados**

- **Enunciado:** Privacidad: la vista de insignias no muestra correos, notas de jueces ni otros datos privados.
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-IN-03

**Insignias en celular, con voseo y AA**

- **Enunciado:** Usabilidad y accesibilidad: textos en español de Costa Rica con voseo, contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines, accesibilidad web), etiquetas y uso con teclado; funciona en celular (360 px) y en computadora.
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-IN-04

**Perfil usable con muchas insignias**

- **Enunciado:** Rendimiento: el perfil público sigue siendo usable aunque la persona tenga insignias de varios eventos.
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-HI-01

**Historial validado en el servidor**

- **Enunciado:** Seguridad: qué historial se ve y qué se oculta lo decide el servidor; no se puede leer el historial privado de otra persona por un id directo.
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-HI-02

**Historial sin datos privados**

- **Enunciado:** Privacidad: el historial no muestra correos, notas de jueces ni comentarios.
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-HI-03

**Historial en celular, con voseo y AA**

- **Enunciado:** Usabilidad y accesibilidad: español de Costa Rica con voseo, contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines, accesibilidad web), teclado y uso en celular (360 px).
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-HI-04

**Vista usable con varios eventos**

- **Enunciado:** Rendimiento: la vista sigue siendo usable con varios eventos pasados.
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-DO-01

**Permisos de documentos en el servidor**

- **Enunciado:** Seguridad: la visibilidad y los permisos de subida, borrado y cambio se aplican en el servidor; un id directo no filtra un documento privado ajeno.
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-DO-02

**Tipos y tamaño máximo**

- **Enunciado:** Límites: solo se aceptan los tipos acordados y un tamaño máximo (propuesta de partida: PDF e imágenes, 10 MB). El borde exacto (si 10 MB se acepta o se rechaza) lo decide el PM (gerente de proyecto) (PM).
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-DO-03

**Videos rechazados también por contenido**

- **Enunciado:** Los videos se rechazan siempre, también por contenido y no solo por la extensión del nombre (PLAN L113).
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-DO-04

**Documentos en celular, con voseo y AA**

- **Enunciado:** Usabilidad y accesibilidad: mensajes en español de Costa Rica con voseo, contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines, accesibilidad web), campos con etiqueta, teclado y uso en celular (360 px).
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual

### RNF-DO-05

**Almacenamiento en Vercel Blob**

- **Enunciado:** Almacenamiento propuesto en Vercel Blob (como la foto de perfil), nunca en el repositorio ni en el código.
- **Tipo:** No funcional (propuesta futura) · **Prioridad:** [FUTURO] · **Alcance:** [FUTURO] Propuesta fuera del alcance actual
