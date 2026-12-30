# Historias de usuario · PR · Proyectos

[Volver al índice de historias](README.md)

Cada historia dice quién la pide (rol), qué quiere y para qué. Debajo de la tabla está la ficha de cada una con sus criterios de aceptación.

## Resumen

| ID                    | Rol                                    | Qué quiere                                                                        | Prioridad |
| --------------------- | -------------------------------------- | --------------------------------------------------------------------------------- | --------- |
| [HU-PR-01](#hu-pr-01) | miembro del equipo                     | crear y editar el borrador del proyecto de mi equipo en `/proyecto`               | [ALTA]    |
| [HU-PR-02](#hu-pr-02) | miembro de un equipo de 3 a 6 personas | enviar nuestro proyecto cuando esté completo                                      | [ALTA]    |
| [HU-PR-03](#hu-pr-03) | miembro del equipo                     | corregir y reenviar el proyecto antes del cierre                                  | [ALTA]    |
| [HU-PR-04](#hu-pr-04) | miembro del equipo                     | poner el link de mi video (YouTube, Loom o Drive) en vez de subirlo               | [ALTA]    |
| [HU-PR-05](#hu-pr-05) | miembro del equipo                     | que ninguna persona de otro equipo vea ni edite nuestro proyecto antes del cierre | [ALTA]    |

## Fichas

### HU-PR-01

**Crear y editar el borrador del proyecto**

- **Descripción general:** Como **miembro del equipo** quiero **crear y editar el borrador del proyecto de mi equipo en `/proyecto`** para **ir armando la entrega sin presión**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-PR-01a](../02-requisitos/PR.md#rf-pr-01a), [RF-PR-01b](../02-requisitos/PR.md#rf-pr-01b), [RF-PR-02](../02-requisitos/PR.md#rf-pr-02), [RF-PR-03](../02-requisitos/PR.md#rf-pr-03), [RF-PR-07b](../02-requisitos/PR.md#rf-pr-07b)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que soy miembro de un equipo sin proyecto, **Cuando** abro `/proyecto` y lo creo, **Entonces** queda un proyecto en `draft` de mi equipo.
  - **CA-2 (camino feliz):** **Dado** que ya existe el proyecto de mi equipo, **Cuando** Beto, otro integrante, lo edita y guarda, **Entonces** los cambios se guardan y Ana los ve al recargar.
  - **CA-3 (límite):** **Dado** que el equipo ya tiene proyecto, **Cuando** alguien intenta crear un segundo (también con una solicitud directa), **Entonces** se rechaza y sigue habiendo uno solo.
  - **CA-4 (error):** **Dado** que no tengo equipo, **Cuando** abro `/proyecto`, **Entonces** veo una invitación a crear o unirme a un equipo ([SUPUESTO] del issue #24, no del plan).
  - **CA-5 (por definir):** **Dado** un equipo de 2, **Cuando** intenta crear el borrador, **Entonces** si puede está por definir (el plan solo exige 3 para enviar).

### HU-PR-02

**Enviar el proyecto completo**

- **Descripción general:** Como **miembro de un equipo de 3 a 6 personas** quiero **enviar nuestro proyecto cuando esté completo** para **que los jueces lo evalúen**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-PR-04](../02-requisitos/PR.md#rf-pr-04), [RF-PR-08a](../02-requisitos/PR.md#rf-pr-08a), [RF-PR-08b](../02-requisitos/PR.md#rf-pr-08b), [RNF-PR-01](../02-requisitos/PR.md#rnf-pr-01)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** un proyecto con nombre, problema, solución, `repo_url` válida y un equipo de 3, **Cuando** lo envío, **Entonces** queda `submitted`, `submitted_at` guarda la hora y la pantalla muestra el estado «enviado».
  - **CA-2 (límite):** **Dado** un equipo de 2, **Cuando** intento enviar (pantalla o solicitud directa), **Entonces** se rechaza (regla del plan); que el botón explique que faltan miembros es [SUPUESTO] del issue #24.
  - **CA-3 (límite):** **Dado** un equipo de 6 con todo completo, **Cuando** envío, **Entonces** se acepta.
  - **CA-4 (error):** **Dado** que falta el nombre, el problema, la solución o la `repo_url`, **Cuando** intento enviar, **Entonces** se rechaza (regla del plan); que la pantalla diga qué falta es [SUPUESTO] del issue #24.
  - **CA-5 (por definir):** **Dado** una `repo_url` `http://` o de un sitio que no es GitHub, **Cuando** intento enviar, **Entonces** si es válida está por definir.

### HU-PR-03

**Corregir y reenviar antes del cierre**

- **Descripción general:** Como **miembro del equipo** quiero **corregir y reenviar el proyecto antes del cierre** para **mejorar la entrega hasta el último momento**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-PR-05a](../02-requisitos/PR.md#rf-pr-05a), [RF-PR-05b](../02-requisitos/PR.md#rf-pr-05b)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** un proyecto enviado y el evento abierto, **Cuando** edito y reenvío, **Entonces** `submitted_at` cambia a la hora del último envío.
  - **CA-2 (límite):** **Dado** que falta 1 minuto para el cierre, **Cuando** reenvío, **Entonces** se acepta.
  - **CA-3 (por definir):** **Dado** un proyecto enviado, **Cuando** edito y guardo sin reenviar, **Entonces** si sigue `submitted` o vuelve a `draft` está por definir.

### HU-PR-04

**Poner el link de mi video**

- **Descripción general:** Como **miembro del equipo** quiero **poner el link de mi video (YouTube, Loom o Drive) en vez de subirlo** para **no depender de la plataforma para guardar archivos pesados**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-PR-06](../02-requisitos/PR.md#rf-pr-06), [RF-PR-03](../02-requisitos/PR.md#rf-pr-03), [RNF-PR-06](../02-requisitos/PR.md#rnf-pr-06)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que estoy editando el proyecto, **Cuando** pego un link de YouTube en `video_url`, **Entonces** se guarda el link.
  - **CA-2 (seguridad):** **Dado** que estoy editando el proyecto, **Cuando** busco un campo para subir archivos de video (también con una solicitud directa que manda un archivo), **Entonces** no existe ninguno y el servidor no guarda archivos de video.
  - **CA-3 (seguridad):** **Dado** un `video_url` `javascript:alert(1)`, **Cuando** guardo y luego abro el proyecto, **Entonces** no se guarda o no se ejecuta nada al hacer clic.
  - **CA-4 (por definir):** **Dado** un link de Vimeo, **Cuando** guardo, **Entonces** si se acepta está por definir.

### HU-PR-05

**Que nadie ajeno vea ni edite nuestro borrador**

- **Descripción general:** Como **miembro del equipo** quiero **que ninguna persona de otro equipo vea ni edite nuestro proyecto antes del cierre** para **que nadie copie nuestro trabajo**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-PR-07a](../02-requisitos/PR.md#rf-pr-07a), [RNF-PR-02](../02-requisitos/PR.md#rnf-pr-02)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que soy Carla, que ya se unió a Team Beta, **Cuando** abro `/proyecto`, **Entonces** veo solo el proyecto de Team Beta.
  - **CA-2 (seguridad):** **Dado** que soy Carla, que ya se unió a Team Beta, **Cuando** mando una solicitud directa para guardar cambios en el proyecto de Team Alfa, **Entonces** se rechaza y el proyecto de Team Alfa no cambia.
  - **CA-3 (seguridad):** **Dado** que soy Carla, **Cuando** pido el proyecto de Team Alfa por su id en `/proyectos/[id]` antes del cierre, **Entonces** no veo sus datos (lo cubre también HU-GA-01).
