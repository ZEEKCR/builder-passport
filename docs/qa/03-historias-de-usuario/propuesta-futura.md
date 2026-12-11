# Historias de usuario · Propuesta futura (IN, HI y DO) [FUTURO]

[Volver al índice de historias](README.md)

[FUTURO] Historias de la propuesta de Insignias (IN), Historial (HI) y Documentos (DO). Están fuera del alcance actual del plan.

## Resumen

| ID                    | Rol                                             | Qué quiere                                                                            | Prioridad |
| --------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------- | --------- |
| [HU-IN-01](#hu-in-01) | participante                                    | ver en mi perfil las insignias de los eventos en los que participé                    | [FUTURO]  |
| [HU-IN-02](#hu-in-02) | participante de un equipo que envió su proyecto | recibir la insignia de proyecto enviado                                               | [FUTURO]  |
| [HU-IN-03](#hu-in-03) | admin                                           | otorgar la insignia de premio según el resultado oficial de los jueces                | [FUTURO]  |
| [HU-IN-04](#hu-in-04) | persona con sesión                              | ver las insignias de otra persona en `/u/[username]`                                  | [FUTURO]  |
| [HU-HI-01](#hu-hi-01) | builder (participante)                          | ver los eventos en los que participé con su equipo y su proyecto                      | [FUTURO]  |
| [HU-HI-02](#hu-hi-02) | builder (participante)                          | ver mi resultado oficial cuando la calificación se cierre                             | [FUTURO]  |
| [HU-HI-03](#hu-hi-03) | persona con sesión                              | ver un resumen público del recorrido de otra persona en `/u/[username]`               | [FUTURO]  |
| [HU-HI-04](#hu-hi-04) | admin                                           | consultar el historial de un participante                                             | [FUTURO]  |
| [HU-DO-01](#hu-do-01) | miembro del equipo                              | subir un documento privado a nuestro proyecto                                         | [FUTURO]  |
| [HU-DO-02](#hu-do-02) | miembro del equipo                              | marcar un documento del proyecto como público                                         | [FUTURO]  |
| [HU-DO-03](#hu-do-03) | persona con sesión                              | ver los documentos públicos de un proyecto enviado después del cierre                 | [FUTURO]  |
| [HU-DO-04](#hu-do-04) | miembro del equipo                              | que el servidor rechace videos y archivos demasiado pesados o de un tipo no permitido | [FUTURO]  |
| [HU-DO-05](#hu-do-05) | participante                                    | adjuntar un documento a mi perfil y decidir si es privado o público                   | [FUTURO]  |

## Fichas

### HU-IN-01

**Ver mis insignias en el perfil**

- **Descripción general:** Como **participante** quiero **ver en mi perfil las insignias de los eventos en los que participé** para **que otras personas vean mi recorrido de builder**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-IN-02](../02-requisitos/propuesta-futura.md#rf-in-02), [RF-IN-03](../02-requisitos/propuesta-futura.md#rf-in-03), [RF-IN-06](../02-requisitos/propuesta-futura.md#rf-in-06), [RF-IN-08](../02-requisitos/propuesta-futura.md#rf-in-08), [RNF-IN-04](../02-requisitos/propuesta-futura.md#rnf-in-04)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que soy miembro de un equipo del evento y se otorgó la insignia de participación, **Cuando** abro `/perfil`, **Entonces** veo esa insignia asociada al evento, en solo lectura.
  - **CA-2 (camino feliz):** **Dado** que tengo insignias de dos eventos distintos, **Cuando** abro `/u/[mi username]` con sesión, **Entonces** aparecen las de ambos eventos en el mismo perfil global.

### HU-IN-02

**Recibir la insignia de proyecto enviado**

- **Descripción general:** Como **participante de un equipo que envió su proyecto** quiero **recibir la insignia de proyecto enviado** para **dejar constancia de que completamos la entrega**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-IN-04](../02-requisitos/propuesta-futura.md#rf-in-04), [RF-IN-07](../02-requisitos/propuesta-futura.md#rf-in-07), [RNF-IN-01](../02-requisitos/propuesta-futura.md#rnf-in-01)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que el proyecto de mi equipo está `submitted` al cierre (`events.submissions_close_at`), **Cuando** el servidor otorga insignias de ese evento, **Entonces** los miembros del equipo reciben la insignia de envío.
  - **CA-2 (error):** **Dado** que el proyecto sigue en `draft` al cierre, **Cuando** se ejecuta el mismo proceso, **Entonces** nadie de ese equipo recibe la insignia de envío.
  - **CA-3 (seguridad):** **Dado** que tengo sesión de participante, **Cuando** intento crearme una insignia de envío con una solicitud directa al servidor, **Entonces** se rechaza y no se inserta ninguna fila en `user_badges` (tabla propuesta).

### HU-IN-03

**Otorgar la insignia de premio**

- **Descripción general:** Como **admin** quiero **otorgar la insignia de premio según el resultado oficial de los jueces** para **reconocer a los equipos ganadores sin publicar las notas**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-IN-05](../02-requisitos/propuesta-futura.md#rf-in-05), [RF-IN-01](../02-requisitos/propuesta-futura.md#rf-in-01), [RNF-IN-02](../02-requisitos/propuesta-futura.md#rnf-in-02)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que la calificación del evento ya fue cerrada por un admin y hay un resultado oficial, **Cuando** otorgo la insignia de premio al equipo ganador, **Entonces** cada miembro recibe la insignia de premio de ese evento.
  - **CA-2 (seguridad):** **Dado** que la insignia ya está en el perfil público, **Cuando** una persona con sesión abre `/u/[username]`, **Entonces** ve el premio y no ve notas ni comentarios de jueces.

### HU-IN-04

**Ver las insignias de otra persona**

- **Descripción general:** Como **persona con sesión** quiero **ver las insignias de otra persona en `/u/[username]`** para **conocer su participación sin acceder a sus datos privados**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-IN-06](../02-requisitos/propuesta-futura.md#rf-in-06), [RNF-IN-02](../02-requisitos/propuesta-futura.md#rnf-in-02), [RNF-IN-03](../02-requisitos/propuesta-futura.md#rnf-in-03)
- **Criterios de aceptación:**
  - **CA-1 (seguridad):** **Dado** que Ana tiene insignias y yo tengo sesión, **Cuando** abro `/u/ana`, **Entonces** veo sus insignias y no veo su correo ni otros datos privados.
  - **CA-2 (por definir):** **Dado** que no tengo sesión, **Cuando** abro `/u/ana`, **Entonces** voy a `/login` y no recibo la lista de insignias ([SUPUESTO], alineado a las rutas de usuario actuales)..

### HU-HI-01

**Ver mis eventos pasados**

- **Descripción general:** Como **builder (participante)** quiero **ver los eventos en los que participé con su equipo y su proyecto** para **tener un pasaporte de mi recorrido**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-HI-01](../02-requisitos/propuesta-futura.md#rf-hi-01), [RF-HI-02](../02-requisitos/propuesta-futura.md#rf-hi-02), [RF-HI-06](../02-requisitos/propuesta-futura.md#rf-hi-06), [RF-HI-07](../02-requisitos/propuesta-futura.md#rf-hi-07), [RNF-HI-03](../02-requisitos/propuesta-futura.md#rnf-hi-03), [RNF-HI-04](../02-requisitos/propuesta-futura.md#rnf-hi-04)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que participé en un evento pasado con un equipo y un proyecto, **Cuando** abro la ruta propuesta `/historial`, **Entonces** veo ese evento, el nombre del equipo, mi rol y el proyecto con su estado.
  - **CA-2 (camino feliz):** **Dado** que el evento actual sigue abierto o la calificación no se ha cerrado, **Cuando** abro el historial, **Entonces** el evento en curso aparece como "en progreso" y sin resultado oficial.

### HU-HI-02

**Ver mi resultado oficial**

- **Descripción general:** Como **builder (participante)** quiero **ver mi resultado oficial cuando la calificación se cierre** para **conocer el desenlace sin ver las notas de los jueces**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-HI-03](../02-requisitos/propuesta-futura.md#rf-hi-03), [RNF-HI-02](../02-requisitos/propuesta-futura.md#rnf-hi-02)
- **Criterios de aceptación:**
  - **CA-1 (seguridad):** **Dado** que la calificación del evento aún no cierra, **Cuando** abro mi historial, **Entonces** no veo puesto, promedio ni notas.
  - **CA-2 (por definir):** **Dado** que un admin ya cerró la calificación y hay un resultado oficial, **Cuando** abro mi historial, **Entonces** veo ese resultado (puesto o premio, según se defina) y sigo sin ver notas ni comentarios..

### HU-HI-03

**Ver el recorrido público de otra persona**

- **Descripción general:** Como **persona con sesión** quiero **ver un resumen público del recorrido de otra persona en `/u/[username]`** para **conocer su participación sin entrar a sus datos privados**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-HI-04](../02-requisitos/propuesta-futura.md#rf-hi-04), [RF-HI-08](../02-requisitos/propuesta-futura.md#rf-hi-08), [RNF-HI-01](../02-requisitos/propuesta-futura.md#rnf-hi-01), [RNF-HI-02](../02-requisitos/propuesta-futura.md#rnf-hi-02)
- **Criterios de aceptación:**
  - **CA-1 (seguridad):** **Dado** que Ana participó en un evento y yo tengo sesión, **Cuando** abro `/u/ana`, **Entonces** veo el resumen público acordado (por ejemplo eventos y proyectos enviados) y no veo su correo ni sus notas.
  - **CA-2 (seguridad):** **Dado** que no tengo sesión, **Cuando** abro `/u/ana` o pido el historial directo al servidor, **Entonces** voy a `/login` y la API (Application Programming Interface, interfaz de programación; aquí: solicitud directa al servidor, sin pasar por la pantalla) no devuelve el historial. [SUPUESTO], alineado a las rutas de usuario actuales.

### HU-HI-04

**Consultar el historial de un participante**

- **Descripción general:** Como **admin** quiero **consultar el historial de un participante** para **entender su participación en eventos pasados cuando haya que dar soporte o revisar un caso**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-HI-08](../02-requisitos/propuesta-futura.md#rf-hi-08), [RF-HI-05](../02-requisitos/propuesta-futura.md#rf-hi-05)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que soy admin y Ana participó en un evento, **Cuando** abro su historial desde el panel (ubicación exacta por definir), **Entonces** veo sus eventos, equipos y proyectos.
  - **CA-2 (seguridad):** **Dado** que soy un participante, **Cuando** intento pedir el historial privado de Ana directo al servidor, **Entonces** se rechaza y no veo sus datos privados.

### HU-DO-01

**Subir un documento privado al proyecto**

- **Descripción general:** Como **miembro del equipo** quiero **subir un documento privado a nuestro proyecto** para **que solo el equipo y el admin lo vean**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-DO-01](../02-requisitos/propuesta-futura.md#rf-do-01), [RF-DO-03](../02-requisitos/propuesta-futura.md#rf-do-03), [RF-DO-07](../02-requisitos/propuesta-futura.md#rf-do-07), [RNF-DO-01](../02-requisitos/propuesta-futura.md#rnf-do-01), [RNF-DO-05](../02-requisitos/propuesta-futura.md#rnf-do-05)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que soy miembro del equipo, el evento no ha cerrado y tengo un PDF (Portable Document Format, formato de documento portátil) permitido, **Cuando** lo subo en `/proyecto` marcado como privado, **Entonces** queda guardado y lo vemos el equipo y el admin.
  - **CA-2 (seguridad):** **Dado** que ese documento ya es privado, **Cuando** un miembro de otro equipo abre `/proyectos/[id]` o pide el archivo directo al servidor, **Entonces** no lo ve y no puede descargarlo.

### HU-DO-02

**Marcar un documento del proyecto como público**

- **Descripción general:** Como **miembro del equipo** quiero **marcar un documento del proyecto como público** para **que después del cierre otras personas con sesión puedan verlo**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-DO-04](../02-requisitos/propuesta-futura.md#rf-do-04), [RF-DO-08](../02-requisitos/propuesta-futura.md#rf-do-08), [RF-DO-07](../02-requisitos/propuesta-futura.md#rf-do-07)
- **Criterios de aceptación:**
  - **CA-1 (seguridad):** **Dado** que el evento sigue abierto y subí un PDF público al proyecto, **Cuando** un participante de otro equipo intenta verlo, **Entonces** no lo ve (misma idea que la galería antes del cierre).
  - **CA-2 (camino feliz):** **Dado** que el proyecto está `submitted` y ya pasó `events.submissions_close_at`, **Cuando** una persona con sesión abre `/proyectos/[id]`, **Entonces** ve y puede abrir ese documento público.

### HU-DO-03

**Ver documentos públicos después del cierre**

- **Descripción general:** Como **persona con sesión** quiero **ver los documentos públicos de un proyecto enviado después del cierre** para **conocer mejor el trabajo del equipo**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-DO-04](../02-requisitos/propuesta-futura.md#rf-do-04), [RNF-DO-01](../02-requisitos/propuesta-futura.md#rnf-do-01)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que el evento ya cerró y el proyecto enviado tiene un documento público y uno privado, **Cuando** abro `/proyectos/[id]`, **Entonces** veo solo el público.
  - **CA-2 (seguridad):** **Dado** que no tengo sesión, **Cuando** pido esos documentos al servidor, **Entonces** no recibo los archivos y la pantalla va a `/login`.

### HU-DO-04

**Rechazar videos y archivos no permitidos**

- **Descripción general:** Como **miembro del equipo** quiero **que el servidor rechace videos y archivos demasiado pesados o de un tipo no permitido** para **no romper la regla del plan ni llenar el almacenamiento**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-DO-05](../02-requisitos/propuesta-futura.md#rf-do-05), [RF-DO-06](../02-requisitos/propuesta-futura.md#rf-do-06), [RNF-DO-02](../02-requisitos/propuesta-futura.md#rnf-do-02), [RNF-DO-03](../02-requisitos/propuesta-futura.md#rnf-do-03)
- **Criterios de aceptación:**
  - **CA-1 (seguridad):** **Dado** que intento subir un video (`mp4`) o un archivo que es video aunque se llame `.pdf`, **Cuando** lo envío por la pantalla o directo al servidor, **Entonces** se rechaza y no se guarda nada en Vercel Blob ni en `documents` (tabla propuesta).
  - **CA-2 (seguridad):** **Dado** un archivo permitido que supera el tamaño máximo (y otro que está justo en el límite), **Cuando** los subo directo al servidor, **Entonces** el que se pasa se rechaza; el del límite queda está por definir (caso en espera en el borde exacto).

### HU-DO-05

**Adjuntar un documento a mi perfil**

- **Descripción general:** Como **participante** quiero **adjuntar un documento a mi perfil y decidir si es privado o público** para **compartir un CV (currículum vitae) o dejar un archivo solo para mí y el admin**.
- **Prioridad:** [FUTURO]
- **Requisitos relacionados:** [RF-DO-02](../02-requisitos/propuesta-futura.md#rf-do-02), [RF-DO-03](../02-requisitos/propuesta-futura.md#rf-do-03), [RF-DO-08](../02-requisitos/propuesta-futura.md#rf-do-08), [RF-DO-07](../02-requisitos/propuesta-futura.md#rf-do-07)
- **Criterios de aceptación:**
  - **CA-1 (seguridad):** **Dado** que tengo sesión y un PDF permitido, **Cuando** lo subo en `/perfil` como privado, **Entonces** lo veo yo y el admin; otra persona con sesión no lo ve en `/u/[mi username]`.
  - **CA-2 (por definir):** **Dado** que marco un documento de perfil como público, **Cuando** otra persona con sesión abre `/u/[mi username]`, **Entonces** puede verlo. [SUPUESTO].
