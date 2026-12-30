# Requisitos · PR · Proyectos

[Volver al índice de requisitos](README.md)

Requisitos funcionales (RF) y no funcionales (RNF) del área. Cada requisito trae su enunciado, tipo, prioridad, alcance y criterios de aceptación (Dado / Cuando / Entonces).

## Resumen

| ID                      | Requisito                                              | Tipo                         | Prioridad |
| ----------------------- | ------------------------------------------------------ | ---------------------------- | --------- |
| [RF-PR-01a](#rf-pr-01a) | Un solo proyecto por equipo por evento                 | Funcional                    | [ALTA]    |
| [RF-PR-01b](#rf-pr-01b) | El proyecto nace en `draft`                            | Funcional                    | [ALTA]    |
| [RF-PR-02](#rf-pr-02)   | Cualquier miembro edita el proyecto                    | Funcional                    | [ALTA]    |
| [RF-PR-03](#rf-pr-03)   | Campos que guarda el proyecto                          | Funcional                    | [MEDIA]   |
| [RF-PR-04](#rf-pr-04)   | Condiciones para enviar                                | Funcional                    | [ALTA]    |
| [RF-PR-05a](#rf-pr-05a) | Seguir editando y reenviando hasta el cierre           | Funcional                    | [ALTA]    |
| [RF-PR-05b](#rf-pr-05b) | `submitted_at` guarda el último envío                  | Funcional                    | [MEDIA]   |
| [RF-PR-06](#rf-pr-06)   | Los videos nunca se suben                              | Funcional                    | [ALTA]    |
| [RF-PR-07a](#rf-pr-07a) | `/proyecto` solo para miembros del equipo              | Funcional                    | [ALTA]    |
| [RF-PR-07b](#rf-pr-07b) | Sin equipo, `/proyecto` invita a crear o unirse        | Funcional                    | [MEDIA]   |
| [RF-PR-08a](#rf-pr-08a) | «Enviar» explica qué falta                             | Funcional                    | [MEDIA]   |
| [RF-PR-08b](#rf-pr-08b) | El estado del proyecto se ve                           | Funcional                    | [MEDIA]   |
| [RF-PR-09](#rf-pr-09)   | Vuelve a borrador si el equipo baja de 3 (duplicado)   | Funcional                    | [ALTA]    |
| [RNF-PR-01](#rnf-pr-01) | Reglas de envío validadas en el servidor               | No funcional (seguridad)     | [ALTA]    |
| [RNF-PR-02](#rnf-pr-02) | Nadie ajeno ve ni edita el borrador                    | No funcional (seguridad)     | [ALTA]    |
| [RNF-PR-03](#rnf-pr-03) | Un proyecto por equipo aun con solicitudes simultáneas | No funcional (integridad)    | [ALTA]    |
| [RNF-PR-04](#rnf-pr-04) | Proyecto en celular y con voseo                        | No funcional (usabilidad)    | [MEDIA]   |
| [RNF-PR-05](#rnf-pr-05) | Accesibilidad AA en proyecto                           | No funcional (accesibilidad) | [MEDIA]   |
| [RNF-PR-06](#rnf-pr-06) | Texto y links del proyecto sin ejecutar código         | No funcional (seguridad)     | [ALTA]    |

## Detalle

### RF-PR-01a

**Un solo proyecto por equipo por evento**

- **Enunciado:** Un equipo no puede tener más de un proyecto en el mismo evento; un segundo intento de crear proyecto se rechaza o abre el existente.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa con proyecto, Cuando Beto intenta crear otro, Entonces sigue existiendo un solo proyecto de Team Alfa.

### RF-PR-01b

**El proyecto nace en `draft`**

- **Enunciado:** Cuando el equipo crea su proyecto, queda con `status` = `draft`.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa sin proyecto, Cuando Ana lo crea, Entonces su estado es `draft`.

### RF-PR-02

**Cualquier miembro edita el proyecto**

- **Enunciado:** Cualquier miembro del equipo, no solo el lead, puede editar el proyecto de su equipo antes del cierre.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Carla, miembro (no lead) de Team Alfa, Cuando cambia el problema del proyecto y guarda, Entonces el cambio queda guardado.

### RF-PR-03

**Campos que guarda el proyecto**

- **Enunciado:** El proyecto guarda y devuelve sin cambios `name`, `problem`, `solution`, `repo_url`, `demo_url`, `video_url` y `slides_url`.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un borrador, Cuando se guardan los siete campos con textos con tildes y «ñ», Entonces al recargar se ven iguales.

### RF-PR-04

**Condiciones para enviar**

- **Enunciado:** El proyecto solo pasa a `submitted` si tiene nombre, problema, solución, `repo_url` válida y el equipo tiene entre 3 y 6 miembros; si falta algo, sigue en `draft`.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa con 3 miembros y los cuatro campos completos, Cuando envía, Entonces el proyecto queda `submitted`.
  - **CA-2:** Dado Team Alfa con 2 miembros y todo completo, Cuando envía, Entonces sigue `draft`.
  - **CA-3:** Dado Team Alfa con 3 miembros y sin `repo_url`, Cuando envía, Entonces sigue `draft`.

### RF-PR-05a

**Seguir editando y reenviando hasta el cierre**

- **Enunciado:** Un proyecto `submitted` se puede editar y volver a enviar todas las veces que se quiera antes del cierre.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un proyecto enviado, Cuando Ana cambia la solución y reenvía antes del cierre, Entonces queda `submitted` con la solución nueva.

### RF-PR-05b

**`submitted_at` guarda el último envío**

- **Enunciado:** Cada envío actualiza `submitted_at` con la hora del servidor del envío más reciente.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un proyecto enviado a las 10:00, Cuando se reenvía a las 15:00 (hora de Costa Rica), Entonces `submitted_at` corresponde a las 15:00.

### RF-PR-06

**Los videos nunca se suben**

- **Enunciado:** El proyecto no permite subir archivos de video; solo guarda el link (`video_url`) de YouTube, Loom o Drive.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado `/proyecto`, Cuando se busca un control para subir video, Entonces no existe; solo hay un campo de link.

### RF-PR-07a

**`/proyecto` solo para miembros del equipo**

- **Enunciado:** Solo los miembros del equipo ven y editan su proyecto en `/proyecto`.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Beto en Team Alfa, Cuando abre `/proyecto`, Entonces ve el proyecto de Team Alfa y no el de ningún otro equipo.
  - **CA-2:** Dado Carla en Team Beta, Cuando envía una solicitud directa para guardar cambios en el proyecto de Team Alfa, Entonces se rechaza y el proyecto de Team Alfa no cambia (cubre la parte «editan» del enunciado).

### RF-PR-07b

**Sin equipo, `/proyecto` invita a crear o unirse**

- **Enunciado:** Un participante sin equipo que abre `/proyecto` ve un mensaje que lo invita a crear un equipo o unirse a uno, con acceso a `/equipo`.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Mario sin equipo, Cuando abre `/proyecto`, Entonces ve la invitación a crear o unirse y un link a `/equipo`.

### RF-PR-08a

**«Enviar» explica qué falta**

- **Enunciado:** Si el proyecto no cumple RF-PR-04, la pantalla dice exactamente qué falta (campo o cantidad de miembros) en vez de solo fallar.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa con 2 miembros, Cuando Ana pulsa «Enviar», Entonces ve que falta 1 miembro.

### RF-PR-08b

**El estado del proyecto se ve**

- **Enunciado:** `/proyecto` muestra si el proyecto está en borrador o enviado.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un proyecto enviado, Cuando Beto abre `/proyecto`, Entonces ve el estado «Enviado».

### RF-PR-09

**Vuelve a borrador si el equipo baja de 3 (duplicado)**

- **Enunciado:** Duplicado de RF-EQ-09a. Se conserva el ID para la trazabilidad; la lógica la comparten Proyectos y Equipos.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)

### RNF-PR-01

**Reglas de envío validadas en el servidor**

- **Enunciado:** Las condiciones de RF-PR-04, el proyecto único y «solo miembros editan» se comprueban en el servidor; una solicitud directa no las salta.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa con 2 miembros, Cuando se llama directo la acción de enviar, Entonces el proyecto sigue `draft`.

### RNF-PR-02

**Nadie ajeno ve ni edita el borrador**

- **Enunciado:** Una persona de otro equipo, un juez o alguien sin sesión no puede ver ni editar un borrador ajeno, ni con su id.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el borrador de Team Alfa, Cuando Mario (Team Beta) abre su detalle por id, Entonces no ve el contenido.

### RNF-PR-03

**Un proyecto por equipo aun con solicitudes simultáneas**

- **Enunciado:** Si dos miembros crean el proyecto en el mismo instante, el equipo termina con un solo proyecto.
- **Tipo:** No funcional (integridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa sin proyecto, Cuando Ana y Beto lo crean a la vez, Entonces hay un solo proyecto.

### RNF-PR-04

**Proyecto en celular y con voseo**

- **Enunciado:** `/proyecto` se usa completo en 360 px y en computadora, y los mensajes de lo que falta usan voseo.
- **Tipo:** No funcional (usabilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado 360 px, Cuando Ana completa y envía el proyecto, Entonces no hay desplazamiento horizontal.

### RNF-PR-05

**Accesibilidad AA en proyecto**

- **Enunciado:** `/proyecto` cumple contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines), con etiqueta en cada campo y uso con teclado.
- **Tipo:** No funcional (accesibilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado `/proyecto`, Cuando se completa solo con teclado, Entonces se puede enviar.

### RNF-PR-06

**Texto y links del proyecto sin ejecutar código**

- **Enunciado:** El texto del proyecto se muestra como texto y los links con `javascript:` u otros esquemas peligrosos no se ejecutan.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado `demo_url` = `javascript:alert(1)`, Cuando alguien abre el detalle y hace clic, Entonces no se ejecuta nada (o el link se rechazó al guardar).
