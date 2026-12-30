# Historias de usuario · JZ · Jueces y calificación

[Volver al índice de historias](README.md)

Cada historia dice quién la pide (rol), qué quiere y para qué. Debajo de la tabla está la ficha de cada una con sus criterios de aceptación.

## Resumen

| ID                    | Rol          | Qué quiere                                                                        | Prioridad |
| --------------------- | ------------ | --------------------------------------------------------------------------------- | --------- |
| [HU-JZ-01](#hu-jz-01) | juez         | ver en `/jueces` solo los proyectos enviados del evento que me asignaron          | [ALTA]    |
| [HU-JZ-02](#hu-jz-02) | juez         | calificar un proyecto del 1 al 5 en cada criterio y dejar un comentario opcional  | [ALTA]    |
| [HU-JZ-03](#hu-jz-03) | juez         | cambiar mis notas mientras la calificación siga abierta                           | [ALTA]    |
| [HU-JZ-04](#hu-jz-04) | participante | tener la certeza de que ni yo ni nadie de mi equipo ve las notas de los jueces    | [ALTA]    |
| [HU-JZ-05](#hu-jz-05) | admin        | ver el promedio por proyecto y por criterio y cuántos jueces calificaron cada uno | [ALTA]    |

## Fichas

### HU-JZ-01

**Ver solo los proyectos enviados de mi evento**

- **Descripción general:** Como **juez** quiero **ver en `/jueces` solo los proyectos enviados del evento que me asignaron** para **calificar únicamente lo que se entregó**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-JZ-01a](../02-requisitos/JZ.md#rf-jz-01a), [RF-JZ-01b](../02-requisitos/JZ.md#rf-jz-01b), [RF-JZ-02](../02-requisitos/JZ.md#rf-jz-02), [RF-JZ-09](../02-requisitos/JZ.md#rf-jz-09), [RF-JZ-10](../02-requisitos/JZ.md#rf-jz-10)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** un proyecto `submitted` y otro `draft` del mismo evento, **Cuando** abro `/jueces`, **Entonces** veo solo el `submitted`.
  - **CA-2 (error):** **Dado** que no tengo asignación al evento, **Cuando** abro `/jueces`, **Entonces** no veo proyectos.
  - **CA-3 (seguridad):** **Dado** que estoy viendo un proyecto, **Cuando** intento editarlo (pantalla o solicitud directa), **Entonces** se rechaza y el proyecto no cambia.
  - **CA-4 (camino feliz):** **Dado** que califiqué 1 de 3 proyectos, **Cuando** abro `/jueces`, **Entonces** veo cuántos me faltan.

### HU-JZ-02

**Calificar del 1 al 5 por criterio**

- **Descripción general:** Como **juez** quiero **calificar un proyecto del 1 al 5 en cada criterio y dejar un comentario opcional** para **dar una evaluación justa y comparable**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-JZ-03a](../02-requisitos/JZ.md#rf-jz-03a), [RF-JZ-03b](../02-requisitos/JZ.md#rf-jz-03b), [RF-JZ-05](../02-requisitos/JZ.md#rf-jz-05), [RF-JZ-08a](../02-requisitos/JZ.md#rf-jz-08a), [RF-JZ-08b](../02-requisitos/JZ.md#rf-jz-08b), [RNF-JZ-03](../02-requisitos/JZ.md#rnf-jz-03)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** un proyecto `submitted`, **Cuando** pongo una nota de 1 a 5 en cada uno de los 5 criterios, **Entonces** las notas quedan guardadas por criterio.
  - **CA-2 (límite):** **Dado** una nota de 0, de 6 o «cinco», **Cuando** guardo (pantalla o solicitud directa), **Entonces** se rechaza; 1 y 5 sí se aceptan.
  - **CA-3 (camino feliz):** **Dado** que no escribo comentario, **Cuando** guardo, **Entonces** se acepta.
  - **CA-4 (camino feliz):** **Dado** que abro `/jueces/[projectId]`, **Cuando** miro los criterios, **Entonces** veo Problema, Solución, Ejecución técnica, Impacto y Presentación (el plan no fija un orden).
  - **CA-5 (límite):** **Dado** que guardo dos veces seguidas, **Cuando** reviso la base, **Entonces** hay una sola nota por juez, proyecto y criterio.
  - **CA-6 (por definir):** **Dado** una nota con decimales, **Cuando** guardo, **Entonces** si se acepta está por definir.

### HU-JZ-03

**Cambiar mis notas mientras la calificación esté abierta**

- **Descripción general:** Como **juez** quiero **cambiar mis notas mientras la calificación siga abierta** para **corregir un error o ajustar mi criterio**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-JZ-04](../02-requisitos/JZ.md#rf-jz-04), [RF-JZ-05](../02-requisitos/JZ.md#rf-jz-05)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que tengo notas guardadas y la calificación abierta, **Cuando** cambio una nota, **Entonces** se actualiza sin crear una segunda fila y cambia `updated_at`.
  - **CA-2 (por definir):** **Dado** que un admin cerró la calificación, **Cuando** intento cambiar una nota (pantalla o solicitud directa), **Entonces** se rechaza.
  - **CA-3 (seguridad):** **Dado** que soy Laura, jueza, **Cuando** mando una solicitud directa para cambiar una nota de Mario, **Entonces** se rechaza y la nota de Mario no cambia.

### HU-JZ-04

**Que nadie de mi equipo vea las notas**

- **Descripción general:** Como **participante** quiero **tener la certeza de que ni yo ni nadie de mi equipo ve las notas de los jueces** para **que la evaluación sea justa**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-JZ-06a](../02-requisitos/JZ.md#rf-jz-06a), [RF-JZ-06b](../02-requisitos/JZ.md#rf-jz-06b), [RNF-JZ-02](../02-requisitos/JZ.md#rnf-jz-02), [RNF-JZ-01](../02-requisitos/JZ.md#rnf-jz-01)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que soy participante de un equipo calificado, **Cuando** abro `/proyecto`, **Entonces** veo mi proyecto completo y ninguna sección de notas ni promedios.
  - **CA-2 (seguridad):** **Dado** que soy participante de un equipo calificado, **Cuando** abro cualquier pantalla o pido datos al servidor, **Entonces** no aparece ninguna nota ni comentario de jueces.
  - **CA-3 (seguridad):** **Dado** que soy Laura, jueza, y que Mario ya calificó el mismo proyecto, **Cuando** abro `/jueces/[projectId]`, **Entonces** veo solo mis notas, no las de Mario.
  - **CA-4 (seguridad):** **Dado** después del cierre, **Cuando** abro `/proyectos/[id]`, **Entonces** no aparece ninguna nota.

### HU-JZ-05

**Ver promedios y cuántos jueces calificaron**

- **Descripción general:** Como **admin** quiero **ver el promedio por proyecto y por criterio y cuántos jueces calificaron cada uno** para **saber el resultado y detectar proyectos con pocas notas**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-JZ-07](../02-requisitos/JZ.md#rf-jz-07), [RF-AD-07a](../02-requisitos/AD.md#rf-ad-07a)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** 2 jueces con notas conocidas en un proyecto (4 y 5 en Impacto), **Cuando** abro `/admin/proyectos`, **Entonces** veo 4,5 en Impacto, el promedio del proyecto igual a mi cálculo y que calificaron 2 jueces redondeo.
  - **CA-2 (límite):** **Dado** un proyecto sin ninguna nota, **Cuando** abro `/admin/proyectos`, **Entonces** veo que calificaron 0 jueces y ningún promedio inventado (ni siquiera un 0); el texto exacto no lo fija el plan.
  - **CA-3 (por definir):** **Dado** un juez que calificó solo 3 criterios, **Cuando** miro el promedio, **Entonces** cómo cuenta está por definir.
