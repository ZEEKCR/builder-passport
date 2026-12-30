# Requisitos · JZ · Jueces y calificación

[Volver al índice de requisitos](README.md)

Requisitos funcionales (RF) y no funcionales (RNF) del área. Cada requisito trae su enunciado, tipo, prioridad, alcance y criterios de aceptación (Dado / Cuando / Entonces).

## Resumen

| ID                      | Requisito                                           | Tipo                                      | Prioridad |
| ----------------------- | --------------------------------------------------- | ----------------------------------------- | --------- |
| [RF-JZ-01a](#rf-jz-01a) | El juez ve solo proyectos enviados de su evento     | Funcional                                 | [ALTA]    |
| [RF-JZ-01b](#rf-jz-01b) | El juez nunca edita un proyecto                     | Funcional                                 | [ALTA]    |
| [RF-JZ-02](#rf-jz-02)   | Lista `/jueces` con indicador de avance             | Funcional                                 | [MEDIA]   |
| [RF-JZ-03a](#rf-jz-03a) | Nota de 1 a 5 por criterio                          | Funcional                                 | [ALTA]    |
| [RF-JZ-03b](#rf-jz-03b) | Comentario opcional                                 | Funcional                                 | [MEDIA]   |
| [RF-JZ-04](#rf-jz-04)   | Cambiar notas hasta el cierre de la calificación    | Funcional                                 | [ALTA]    |
| [RF-JZ-05](#rf-jz-05)   | Una sola nota por juez, proyecto y criterio         | Funcional                                 | [ALTA]    |
| [RF-JZ-06a](#rf-jz-06a) | Cada juez ve solo sus notas                         | Funcional                                 | [ALTA]    |
| [RF-JZ-06b](#rf-jz-06b) | Los participantes nunca ven notas                   | Funcional                                 | [ALTA]    |
| [RF-JZ-07](#rf-jz-07)   | El admin ve promedios y cuántos jueces calificaron  | Funcional                                 | [ALTA]    |
| [RF-JZ-08a](#rf-jz-08a) | Criterios cargados con un script                    | Funcional                                 | [MEDIA]   |
| [RF-JZ-08b](#rf-jz-08b) | Los cinco criterios oficiales                       | Funcional                                 | [ALTA]    |
| [RF-JZ-09](#rf-jz-09)   | Juez sin asignación no ve proyectos                 | Funcional                                 | [ALTA]    |
| [RF-JZ-10](#rf-jz-10)   | Los borradores nunca aparecen a los jueces          | Funcional                                 | [ALTA]    |
| [RNF-JZ-01](#rnf-jz-01) | Permisos de jueces validados en el servidor         | No funcional (seguridad)                  | [ALTA]    |
| [RNF-JZ-02](#rnf-jz-02) | Ninguna respuesta filtra notas ajenas               | No funcional (privacidad)                 | [ALTA]    |
| [RNF-JZ-03](#rnf-jz-03) | Sin notas repetidas aun con solicitudes simultáneas | No funcional (integridad)                 | [ALTA]    |
| [RNF-JZ-04](#rnf-jz-04) | Calificar en celular y con teclado                  | No funcional (usabilidad y accesibilidad) | [MEDIA]   |
| [RNF-JZ-05](#rnf-jz-05) | Plan B de los jueces (duplicado)                    | No funcional (continuidad)                | [MEDIA]   |

## Detalle

### RF-JZ-01a

**El juez ve solo proyectos enviados de su evento**

- **Enunciado:** Un juez ve únicamente proyectos con `status` = `submitted` del evento que tiene asignado en `judge_assignments`.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Laura, jueza asignada, y dos proyectos (uno `submitted`, uno `draft`), Cuando abre `/jueces`, Entonces ve solo el enviado.

### RF-JZ-01b

**El juez nunca edita un proyecto**

- **Enunciado:** Un juez puede leer todo el proyecto, pero el servidor rechaza cualquier cambio que intente hacerle.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Laura, jueza, Cuando envía directo la acción de editar el proyecto de Team Alfa, Entonces se rechaza y el proyecto no cambia.

### RF-JZ-02

**Lista `/jueces` con indicador de avance**

- **Enunciado:** `/jueces` lista los proyectos que el juez puede calificar y marca cuáles ya calificó y cuáles le faltan.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Laura con 1 de 3 proyectos calificados, Cuando abre `/jueces`, Entonces ve 1 marcado como calificado y 2 como pendientes.

### RF-JZ-03a

**Nota de 1 a 5 por criterio**

- **Enunciado:** El juez pone a cada proyecto una nota entera de 1 a 5 en cada criterio del evento; 0 y 6 se rechazan.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Laura en `/jueces/[projectId]`, Cuando pone 5 en «Impacto», Entonces se guarda.
  - **CA-2:** Dado lo mismo, Cuando envía 6 con una solicitud directa, Entonces se rechaza.

### RF-JZ-03b

**Comentario opcional**

- **Enunciado:** El juez puede agregar un comentario a su nota o dejarlo vacío; la nota se guarda en los dos casos.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Laura, Cuando guarda una nota sin comentario, Entonces se guarda.

### RF-JZ-04

**Cambiar notas hasta el cierre de la calificación**

- **Enunciado:** El juez puede cambiar sus notas hasta que un admin cierre la calificación; después, el servidor rechaza los cambios.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado la calificación abierta, Cuando Laura cambia un 3 por un 4, Entonces queda 4.
  - **CA-2:** Dado la calificación cerrada, Cuando Laura intenta cambiarla, Entonces se rechaza.

### RF-JZ-05

**Una sola nota por juez, proyecto y criterio**

- **Enunciado:** No pueden existir dos filas de `scores` con el mismo (`project_id`, `judge_id`, `criterion_id`); volver a calificar actualiza la nota existente.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Laura con nota 3 en «Solución» de Team Alfa, Cuando guarda 4 en el mismo criterio, Entonces hay una sola fila con 4.

### RF-JZ-06a

**Cada juez ve solo sus notas**

- **Enunciado:** Un juez ve sus propias notas y nunca las de otro juez, ni en pantalla ni en la respuesta del servidor.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Laura y Mario calificaron a Team Alfa, Cuando Laura abre ese proyecto, Entonces ve solo sus notas.

### RF-JZ-06b

**Los participantes nunca ven notas**

- **Enunciado:** Ningún participante ve notas ni comentarios de jueces en ninguna pantalla ni respuesta del servidor.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa calificado, Cuando Ana abre `/proyecto` y `/proyectos/[id]`, Entonces no aparece ninguna nota ni comentario.

### RF-JZ-07

**El admin ve promedios y cuántos jueces calificaron**

- **Enunciado:** El admin ve, por proyecto, el promedio general, el promedio por criterio y cuántos jueces lo calificaron.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa con notas de Laura (4) y Mario (5) en «Impacto», Cuando el admin lo revisa, Entonces ve 4,5 en «Impacto» y 2 jueces.

### RF-JZ-08a

**Criterios cargados con un script**

- **Enunciado:** Los criterios del evento se cargan en `criteria` con un script, no a mano en la base ni escritos en las pantallas.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado una base nueva, Cuando se corre el script de criterios, Entonces `criteria` tiene una fila por criterio con su `order`.

### RF-JZ-08b

**Los cinco criterios oficiales**

- **Enunciado:** Los criterios son exactamente cinco: Problema, Solución, Ejecución técnica, Impacto y Presentación.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el script corrido, Cuando un juez abre un proyecto, Entonces ve esos cinco criterios con esos nombres y ninguno más.

### RF-JZ-09

**Juez sin asignación no ve proyectos**

- **Enunciado:** Un juez sin fila en `judge_assignments` para el evento no ve ningún proyecto de ese evento.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Mario, juez sin asignación, Cuando abre `/jueces`, Entonces la lista está vacía.

### RF-JZ-10

**Los borradores nunca aparecen a los jueces**

- **Enunciado:** Un proyecto en `draft`, en cualquier momento, no aparece en la lista ni en el detalle de los jueces.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el proyecto de Team Alfa que volvió a `draft`, Cuando Laura abre `/jueces`, Entonces ya no lo ve.

### RNF-JZ-01

**Permisos de jueces validados en el servidor**

- **Enunciado:** Qué proyectos ve un juez y qué notas puede cambiar se comprueba en el servidor.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Laura, Cuando envía directo una nota para un proyecto de un evento que no tiene asignado, Entonces se rechaza.

### RNF-JZ-02

**Ninguna respuesta filtra notas ajenas**

- **Enunciado:** Ninguna respuesta del servidor entrega a un juez las notas de otro juez, ni a un participante ninguna nota.
- **Tipo:** No funcional (privacidad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado las herramientas del navegador abiertas, Cuando Laura carga un proyecto, Entonces la respuesta no contiene notas de Mario.

### RNF-JZ-03

**Sin notas repetidas aun con solicitudes simultáneas**

- **Enunciado:** Dos guardados simultáneos de la misma nota terminan en una sola fila de `scores`.
- **Tipo:** No funcional (integridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Laura con dos pestañas, Cuando guarda la misma nota en las dos a la vez, Entonces hay una sola fila.

### RNF-JZ-04

**Calificar en celular y con teclado**

- **Enunciado:** `/jueces` y `/jueces/[projectId]` se usan completos en 360 px y en computadora, con etiquetas y teclado.
- **Tipo:** No funcional (usabilidad y accesibilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un celular de 360 px, Cuando Laura califica los cinco criterios, Entonces lo logra sin desplazamiento horizontal.

### RNF-JZ-05

**Plan B de los jueces (duplicado)**

- **Enunciado:** Duplicado de RNF-AD-06. Se conserva el ID para la trazabilidad.
- **Tipo:** No funcional (continuidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
