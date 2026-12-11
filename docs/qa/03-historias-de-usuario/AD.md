# Historias de usuario · AD · Panel de admin y exportación

[Volver al índice de historias](README.md)

Cada historia dice quién la pide (rol), qué quiere y para qué. Debajo de la tabla está la ficha de cada una con sus criterios de aceptación.

## Resumen

| ID                      | Rol   | Qué quiere                                                                            | Prioridad |
| ----------------------- | ----- | ------------------------------------------------------------------------------------- | --------- |
| [HU-AD-01](#hu-ad-01)   | admin | ver los totales y la lista de participantes con búsqueda                              | [ALTA]    |
| [HU-AD-02a](#hu-ad-02a) | admin | asignar a una persona sin equipo a un equipo con cupo                                 | [ALTA]    |
| [HU-AD-02b](#hu-ad-02b) | admin | mover a una persona de un equipo a otro                                               | [ALTA]    |
| [HU-AD-03a](#hu-ad-03a) | admin | descargar en un clic el CSV de participantes, con la opción «solo con consentimiento» | [ALTA]    |
| [HU-AD-03b](#hu-ad-03b) | admin | descargar en un clic el CSV de equipos                                                | [ALTA]    |
| [HU-AD-04](#hu-ad-04)   | admin | cerrar la calificación cuando los jueces terminen                                     | [ALTA]    |
| [HU-AD-05](#hu-ad-05)   | admin | descargar el CSV de proyectos y el de notas de jueces                                 | [MEDIA]   |
| [HU-AD-06](#hu-ad-06)   | admin | editar los datos básicos de un participante desde `/admin/participantes`              | [ALTA]    |
| [HU-AD-07](#hu-ad-07)   | admin | generar el link de recuperación de contraseña de una persona y copiarlo               | [ALTA]    |

## Fichas

### HU-AD-01

**Ver totales y buscar participantes**

- **Descripción general:** Como **admin** quiero **ver los totales y la lista de participantes con búsqueda** para **saber cómo va el challenge**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AD-01](../02-requisitos/AD.md#rf-ad-01), [RF-AD-02](../02-requisitos/AD.md#rf-ad-02), [RF-AD-03a](../02-requisitos/AD.md#rf-ad-03a), [RNF-AD-01](../02-requisitos/AD.md#rnf-ad-01)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que tengo sesión de admin y 10 participantes, 3 equipos y 2 proyectos enviados de prueba, **Cuando** abro `/admin`, **Entonces** veo 10, 3 y 2.
  - **CA-2 (camino feliz):** **Dado** que busco «car» en `/admin/participantes`, **Cuando** uso la búsqueda, **Entonces** la lista se reduce a quienes tienen «car» en el nombre o el correo.
  - **CA-3 (seguridad):** **Dado** que soy participante o juez, **Cuando** abro `/admin` o `/admin/participantes`, **Entonces** veo un 404 (página no encontrada).
  - **CA-4 (límite):** **Dado** que busco algo que nadie tiene, **Cuando** uso la búsqueda, **Entonces** la pantalla avisa que no hay resultados en vez de quedar en blanco ([SUPUESTO]: ni el plan ni el issue #30 fijan este caso ni su texto).

### HU-AD-02a

**Asignar a una persona a un equipo con cupo**

- **Descripción general:** Como **admin** quiero **asignar a una persona sin equipo a un equipo con cupo** para **ayudar a quienes no consiguieron equipo**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AD-05](../02-requisitos/AD.md#rf-ad-05)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** una persona sin equipo y un equipo con 5, **Cuando** la asigno, **Entonces** queda como `member` y el equipo tiene 6.
  - **CA-2 (límite):** **Dado** un equipo con 6, **Cuando** intento asignar a alguien, **Entonces** se rechaza y el equipo sigue con 6.
  - **CA-3 (error):** **Dado** que la persona es juez o admin, **Cuando** intento asignarla, **Entonces** se rechaza (RF-EQ-10).
  - **CA-4 (por definir):** **Dado** que la persona tenía «busco equipo» activo, **Cuando** la asigno, **Entonces** si el interruptor se apaga está por definir.

### HU-AD-02b

**Mover a una persona entre equipos**

- **Descripción general:** Como **admin** quiero **mover a una persona de un equipo a otro** para **corregir equipos que quedaron mal armados**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AD-06](../02-requisitos/AD.md#rf-ad-06)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** Beto en Team Alfa (4) y Team Beta con 4, **Cuando** lo muevo a Team Beta, **Entonces** Beto queda solo en Team Beta; Alfa tiene 3 y Beta 5.
  - **CA-2 (límite):** **Dado** Team Beta con 6, **Cuando** intento mover a Beto ahí, **Entonces** se rechaza y Beto sigue en Team Alfa.
  - **CA-3 (por definir):** **Dado** Team Alfa con 3 y proyecto enviado, **Cuando** muevo a Beto, **Entonces** si el proyecto de Alfa vuelve a `draft` está por definir (la regla de equipos dice que sí, ver HU-EQ-03b).
  - **CA-4 (seguridad):** **Dado** que muevo a Beto, **Cuando** reviso la base, **Entonces** Beto aparece en un solo equipo del evento.

### HU-AD-03a

**Descargar el CSV de participantes**

- **Descripción general:** Como **admin** quiero **descargar en un clic el CSV de participantes, con la opción «solo con consentimiento»** para **entregarle a los patrocinadores solo los datos autorizados**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AD-08a](../02-requisitos/AD.md#rf-ad-08a), [RF-AD-08b](../02-requisitos/AD.md#rf-ad-08b), [RF-AD-08c](../02-requisitos/AD.md#rf-ad-08c), [RF-AD-09](../02-requisitos/AD.md#rf-ad-09), [RF-AD-11](../02-requisitos/AD.md#rf-ad-11), [RNF-AD-02](../02-requisitos/AD.md#rnf-ad-02), [RNF-AD-03](../02-requisitos/AD.md#rnf-ad-03)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que tengo sesión de admin, **Cuando** presiono el botón de participantes, **Entonces** se descarga `participantes-AAAA-MM-DD.csv` con nombre, correo, username, ciudad, organización, habilidades, links, equipo y consentimiento.
  - **CA-2 (camino feliz):** **Dado** que activo «solo con consentimiento», **Cuando** descargo, **Entonces** no aparece nadie que no aceptó.
  - **CA-3 (camino feliz):** **Dado** una persona llamada «José Ñúñez», **Cuando** abro el archivo en Excel con doble clic, **Entonces** el nombre se ve bien (UTF-8 con BOM).
  - **CA-4 (seguridad):** **Dado** que soy participante o juez, **Cuando** pido la exportación directo al servidor, **Entonces** se rechaza y no se descarga nada.
  - **CA-5 (por definir):** **Dado** una persona con la bio `=HYPERLINK("http://x")`, **Cuando** abro el archivo en Excel, **Entonces** cómo se protege la celda está por definir.

### HU-AD-03b

**Descargar el CSV de equipos**

- **Descripción general:** Como **admin** quiero **descargar en un clic el CSV de equipos** para **saber quién está en cada equipo y en qué estado va su proyecto**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AD-10](../02-requisitos/AD.md#rf-ad-10), [RF-AD-08a](../02-requisitos/AD.md#rf-ad-08a)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que tengo sesión de admin, **Cuando** presiono el botón de equipos, **Entonces** se descarga un CSV con nombre, integrantes con correo, cantidad y estado del proyecto.
  - **CA-2 (límite):** **Dado** un equipo de 1 persona, **Cuando** descargo, **Entonces** aparece con cantidad 1.
  - **CA-3 (por definir):** **Dado** un equipo archivado, **Cuando** descargo, **Entonces** si aparece está por definir.

### HU-AD-04

**Cerrar la calificación**

- **Descripción general:** Como **admin** quiero **cerrar la calificación cuando los jueces terminen** para **que las notas ya no cambien y se puedan decidir los resultados**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AD-07b](../02-requisitos/AD.md#rf-ad-07b), [RF-JZ-04](../02-requisitos/JZ.md#rf-jz-04)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que soy admin y que los jueces ya terminaron, **Cuando** uso la acción de cerrar la calificación (el plan no fija el nombre del botón), **Entonces** la pantalla muestra que la calificación está cerrada.
  - **CA-2 (por definir):** **Dado** que el admin cerró la calificación, **Cuando** un juez intenta cambiar una nota, **Entonces** se rechaza.
  - **CA-3 (por definir):** **Dado** la calificación cerrada, **Cuando** el admin quiere reabrirla, **Entonces** si se puede está por definir.
  - **CA-4 (seguridad):** **Dado** que soy juez, **Cuando** intento cerrar la calificación con una solicitud directa, **Entonces** se rechaza.

### HU-AD-05

**Descargar proyectos y notas (plan B)**

- **Descripción general:** Como **admin** quiero **descargar el CSV de proyectos y el de notas de jueces** para **tener un plan B si la calificación en la plataforma falla**.
- **Prioridad:** [MEDIA]
- **Requisitos relacionados:** [RF-AD-12a](../02-requisitos/AD.md#rf-ad-12a), [RF-AD-12b](../02-requisitos/AD.md#rf-ad-12b), [RNF-AD-06](../02-requisitos/AD.md#rnf-ad-06)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** proyectos enviados, **Cuando** descargo el CSV de proyectos, **Entonces** trae nombre, equipo, integrantes con correo, problema, solución, links, estado, fecha de envío y columnas vacías para notas.
  - **CA-2 (camino feliz):** **Dado** notas guardadas, **Cuando** descargo el CSV de notas, **Entonces** trae proyecto, juez, criterio, nota, comentario y el promedio por proyecto.
  - **CA-3 (camino feliz):** **Dado** el CSV de proyectos abierto en Excel, **Cuando** un juez escribe notas en las columnas vacías y guarda, **Entonces** el archivo conserva las tildes y las columnas.
  - **CA-4 (por definir):** **Dado** notas escritas en Excel, **Cuando** termina el plan B, **Entonces** cómo vuelven al resultado oficial está por definir.
  - **CA-5 (seguridad):** **Dado** que soy participante o juez, **Cuando** pido el CSV de notas directo al servidor, **Entonces** se rechaza: las notas nunca llegan a un participante (RF-JZ-06b).
  - **CA-6 (límite):** **Dado** un proyecto enviado sin ninguna nota, **Cuando** descargo el CSV de notas, **Entonces** el proyecto no inventa un promedio (ni 0).

### HU-AD-06

**Editar datos básicos de un participante**

- **Descripción general:** Como **admin** quiero **editar los datos básicos de un participante desde `/admin/participantes`** para **corregir un dato mal escrito sin pedirle a la persona que lo haga**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AD-03b](../02-requisitos/AD.md#rf-ad-03b)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que soy admin y que Beto escribió mal su ciudad, **Cuando** la corrijo en `/admin/participantes`, **Entonces** el perfil de Beto muestra la ciudad nueva.
  - **CA-2 (seguridad):** **Dado** que soy participante, **Cuando** intento editar a otra persona con una solicitud directa, **Entonces** se rechaza.
  - **CA-3 (error):** **Dado** una bio de 281 caracteres, **Cuando** el admin la guarda, **Entonces** se rechaza igual que en `/perfil` (RN-01, regla de negocio).
  - **CA-4 (por definir):** **Dado** que abro la edición, **Cuando** miro los campos, **Entonces** cuáles se pueden editar (¿correo?, ¿rol?, ¿`username`?) está por definir.

### HU-AD-07

**Generar un link de recuperación para alguien**

- **Descripción general:** Como **admin** quiero **generar el link de recuperación de contraseña de una persona y copiarlo** para **mandárselo a mano por WhatsApp mientras el dominio de correo no esté conectado**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AD-04](../02-requisitos/AD.md#rf-ad-04), [RF-AU-13b](../02-requisitos/AU.md#rf-au-13b)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que soy admin y que Beto olvidó su contraseña, **Cuando** genero su link y lo abro en otro navegador, **Entonces** llego a `/restablecer/[token]` y Beto puede crear una contraseña nueva.
  - **CA-2 (seguridad):** **Dado** que soy participante, **Cuando** intento generar un link para otra persona con una solicitud directa, **Entonces** se rechaza.
  - **CA-3 (error):** **Dado** un link que Beto ya usó, **Cuando** lo abro otra vez, **Entonces** veo «El link venció o ya se usó. Pedí uno nuevo.».
  - **CA-4 (camino feliz):** **Dado** el dominio conectado (#42), **Cuando** se pide recuperar, **Entonces** el link también llega por correo.
