# Requisitos · EQ · Equipos

[Volver al índice de requisitos](README.md)

Requisitos funcionales (RF) y no funcionales (RNF) del área. Cada requisito trae su enunciado, tipo, prioridad, alcance y criterios de aceptación (Dado / Cuando / Entonces).

## Resumen

| ID                      | Requisito                                                 | Tipo                         | Prioridad |
| ----------------------- | --------------------------------------------------------- | ---------------------------- | --------- |
| [RF-EQ-01a](#rf-eq-01a) | Crear un equipo y quedar como lead                        | Funcional                    | [ALTA]    |
| [RF-EQ-01b](#rf-eq-01b) | Código de invitación único de 8 caracteres                | Funcional                    | [ALTA]    |
| [RF-EQ-02](#rf-eq-02)   | Unirse con código o con link                              | Funcional                    | [ALTA]    |
| [RF-EQ-03](#rf-eq-03)   | Un equipo por persona por evento                          | Funcional                    | [ALTA]    |
| [RF-EQ-04](#rf-eq-04)   | Máximo 6 miembros                                         | Funcional                    | [ALTA]    |
| [RF-EQ-05](#rf-eq-05)   | Equipos de 1 o 2 solo mientras se arman                   | Funcional                    | [ALTA]    |
| [RF-EQ-06a](#rf-eq-06a) | Cualquier miembro puede salir                             | Funcional                    | [ALTA]    |
| [RF-EQ-06b](#rf-eq-06b) | Si sale el lead, lo reemplaza el miembro más antiguo      | Funcional                    | [ALTA]    |
| [RF-EQ-06c](#rf-eq-06c) | Equipo sin miembros se archiva                            | Funcional                    | [MEDIA]   |
| [RF-EQ-07a](#rf-eq-07a) | El lead regenera el código                                | Funcional                    | [MEDIA]   |
| [RF-EQ-07b](#rf-eq-07b) | El lead saca miembros                                     | Funcional                    | [MEDIA]   |
| [RF-EQ-08](#rf-eq-08)   | Cambios de integrantes solo hasta el cierre               | Funcional                    | [ALTA]    |
| [RF-EQ-09a](#rf-eq-09a) | Proyecto enviado vuelve a borrador si el equipo baja de 3 | Funcional                    | [ALTA]    |
| [RF-EQ-09b](#rf-eq-09b) | Aviso al equipo cuando el proyecto vuelve a borrador      | Funcional                    | [MEDIA]   |
| [RF-EQ-10](#rf-eq-10)   | Jueces y admins no pertenecen a equipos                   | Funcional                    | [ALTA]    |
| [RF-EQ-11a](#rf-eq-11a) | Lista de personas que buscan equipo                       | Funcional                    | [MEDIA]   |
| [RF-EQ-11b](#rf-eq-11b) | Filtro simple por habilidad                               | Funcional                    | [MEDIA]   |
| [RF-EQ-11c](#rf-eq-11c) | `/buscar-equipo` solo para participantes y admins         | Funcional                    | [MEDIA]   |
| [RF-EQ-12](#rf-eq-12)   | Pantalla `/equipo`                                        | Funcional                    | [MEDIA]   |
| [RNF-EQ-01](#rnf-eq-01) | Reglas de equipos validadas en el servidor                | No funcional (seguridad)     | [ALTA]    |
| [RNF-EQ-02](#rnf-eq-02) | Reglas que aguantan solicitudes simultáneas               | No funcional (integridad)    | [ALTA]    |
| [RNF-EQ-03](#rnf-eq-03) | El código de invitación no se adivina con facilidad       | No funcional (seguridad)     | [MEDIA]   |
| [RNF-EQ-04](#rnf-eq-04) | Accesibilidad AA en equipos                               | No funcional (accesibilidad) | [MEDIA]   |
| [RNF-EQ-05](#rnf-eq-05) | Equipos en celular, con voseo e indicador claro           | No funcional (usabilidad)    | [MEDIA]   |

## Detalle

### RF-EQ-01a

**Crear un equipo y quedar como lead**

- **Enunciado:** Un participante sin equipo en el evento crea un equipo y queda como su único miembro con rol `lead`.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana, participante sin equipo, con el evento abierto, Cuando crea «Team Alfa», Entonces existe el equipo y Ana es `lead`.
  - **CA-2:** Dado Ana, que ya está en un equipo, Cuando intenta crear otro, Entonces se rechaza con «Ya estás en un equipo de este evento.».

### RF-EQ-01b

**Código de invitación único de 8 caracteres**

- **Enunciado:** Al crear el equipo se genera un `invite_code` de 8 caracteres que ningún otro equipo tiene.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un equipo nuevo, Cuando se lee su código, Entonces tiene 8 caracteres y no coincide con el de ningún otro equipo.

### RF-EQ-02

**Unirse con código o con link**

- **Enunciado:** Un participante sin equipo se une a un equipo escribiendo el código en `/equipo` o abriendo `/equipo/unirse/[código]`.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Beto sin equipo, Cuando abre el link de Team Alfa y confirma, Entonces queda como `member` de Team Alfa.
  - **CA-2:** Dado Beto sin equipo, Cuando escribe el código en minúsculas, Entonces también se une.
  - **CA-3:** Dado un código que no existe, Cuando se usa, Entonces se rechaza con «El código de invitación no es válido.».

### RF-EQ-03

**Un equipo por persona por evento**

- **Enunciado:** Una persona no puede estar en dos equipos del mismo evento: si ya está en uno, crear o unirse a otro se rechaza.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Beto en Team Alfa, Cuando usa el código de Team Beta, Entonces se rechaza con «Ya estás en un equipo de este evento.» y sigue solo en Team Alfa.

### RF-EQ-04

**Máximo 6 miembros**

- **Enunciado:** Un equipo con 6 miembros no acepta un séptimo.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa con 5 miembros, Cuando entra Laura, Entonces queda con 6.
  - **CA-2:** Dado Team Alfa con 6 miembros, Cuando Mario usa el código, Entonces se rechaza y el equipo sigue con 6.

### RF-EQ-05

**Equipos de 1 o 2 solo mientras se arman**

- **Enunciado:** Un equipo de 1 o 2 personas puede existir y recibir miembros, pero no puede enviar proyecto (la regla de envío es RF-PR-04).
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana sola en Team Alfa, Cuando abre `/equipo`, Entonces el equipo existe y muestra cuántos faltan para entregar.

### RF-EQ-06a

**Cualquier miembro puede salir**

- **Enunciado:** Cualquier miembro, incluido el lead, sale de su equipo con el botón «Salir» mientras el evento esté abierto.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Beto en Team Alfa, Cuando pulsa «Salir», Entonces ya no es miembro y puede unirse a otro equipo.

### RF-EQ-06b

**Si sale el lead, lo reemplaza el miembro más antiguo**

- **Enunciado:** Cuando el lead sale, el rol `lead` pasa al miembro con el `joined_at` más antiguo.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa con Ana (lead, entró primero), Beto (segundo) y Carla (tercera), Cuando Ana sale, Entonces Beto es el nuevo lead.

### RF-EQ-06c

**Equipo sin miembros se archiva**

- **Enunciado:** Si sale la última persona, el equipo queda con `archived_at` y su código ya no sirve para unirse.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana sola en Team Alfa, Cuando sale, Entonces Team Alfa tiene `archived_at` y su código responde «Ese equipo ya no está activo.».

### RF-EQ-07a

**El lead regenera el código**

- **Enunciado:** Solo el lead puede generar un código de invitación nuevo; desde ese momento el código anterior deja de funcionar.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana, lead, Cuando regenera el código, Entonces el código viejo responde «no válido» y el nuevo funciona.
  - **CA-2:** Dado Beto, miembro (no lead), Cuando intenta regenerar con una solicitud directa, Entonces se rechaza con «Solo el lead puede hacer eso.».

### RF-EQ-07b

**El lead saca miembros**

- **Enunciado:** Solo el lead puede sacar a otro miembro del equipo mientras el evento esté abierto.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana, lead de Team Alfa, Cuando saca a Carla, Entonces Carla ya no es miembro.
  - **CA-2:** Dado Beto, miembro, Cuando intenta sacar a Carla con una solicitud directa, Entonces se rechaza.

### RF-EQ-08

**Cambios de integrantes solo hasta el cierre**

- **Enunciado:** Después del cierre nadie entra, sale ni es sacado de un equipo.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el cierre a las 23:59:59 del día X, Cuando Beto intenta salir a las 00:00:00 del día siguiente, Entonces se rechaza con «Las entregas ya cerraron: nadie puede entrar ni salir de un equipo.».
  - **CA-2:** Dado un minuto antes del cierre, Cuando Beto sale, Entonces funciona.

### RF-EQ-09a

**Proyecto enviado vuelve a borrador si el equipo baja de 3**

- **Enunciado:** Si un equipo con proyecto `submitted` queda con menos de 3 miembros (alguien sale o lo sacan), el proyecto pasa a `draft`.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa con 3 miembros y proyecto `submitted`, Cuando Carla sale, Entonces el proyecto queda `draft`.

### RF-EQ-09b

**Aviso al equipo cuando el proyecto vuelve a borrador**

- **Enunciado:** Cuando pasa RF-EQ-09a, los miembros que quedan ven un aviso en la pantalla del equipo o del proyecto.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado que el proyecto de Team Alfa volvió a `draft` por la salida de Carla, Cuando Ana abre `/equipo` o `/proyecto`, Entonces ve un aviso que lo explica.

### RF-EQ-10

**Jueces y admins no pertenecen a equipos**

- **Enunciado:** Una cuenta con rol `judge` o `admin` no puede crear un equipo ni unirse a uno, ni con solicitud directa.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Laura, jueza, Cuando abre `/equipo`, Entonces ve 404.
  - **CA-2:** Dado Laura, jueza, Cuando envía directo la acción de unirse con un código válido, Entonces se rechaza.

### RF-EQ-11a

**Lista de personas que buscan equipo**

- **Enunciado:** `/buscar-equipo` lista a los participantes con «busco equipo» activo, con sus habilidades y un link a su perfil público.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Carla sin equipo y con el interruptor activo, Cuando Beto abre `/buscar-equipo`, Entonces ve a Carla con sus habilidades y un link a `/u/carla`.
  - **CA-2:** Dado Ana con el interruptor activo pero ya en Team Alfa, Cuando se abre la lista, Entonces el resultado está por definir (el código no la muestra).

### RF-EQ-11b

**Filtro simple por habilidad**

- **Enunciado:** En `/buscar-equipo` se escribe una habilidad y la lista muestra solo a las personas que la tienen.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Carla con la habilidad «React», Cuando se filtra por «react», Entonces aparece Carla.
  - **CA-2:** Dado Carla con «Diseño», Cuando se filtra por «diseno», Entonces el resultado está por definir (el código no la encuentra).

### RF-EQ-11c

**`/buscar-equipo` solo para participantes y admins**

- **Enunciado:** Participantes y admins ven `/buscar-equipo`; un juez no la ve.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un admin, Cuando abre `/buscar-equipo`, Entonces ve la lista.
  - **CA-2:** Dado un juez, Cuando abre `/buscar-equipo`, Entonces el resultado está por definir (el código responde 404).

### RF-EQ-12

**Pantalla `/equipo`**

- **Enunciado:** `/equipo` muestra nombre, descripción, miembros, quién es lead, un botón para copiar el link de invitación y cuántos miembros faltan para poder entregar.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa con 2 miembros, Cuando Ana abre `/equipo`, Entonces ve que falta 1 para entregar.
  - **CA-2:** Dado Ana en `/equipo`, Cuando pulsa el botón de copiar, Entonces el portapapeles tiene `/equipo/unirse/` + el código.

### RNF-EQ-01

**Reglas de equipos validadas en el servidor**

- **Enunciado:** Cupo, un equipo por evento, roles y cierre se comprueban en el servidor; una solicitud directa que intente saltarlos se rechaza.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa lleno, Cuando Mario llama directo la acción de unirse, Entonces el servidor la rechaza.

### RNF-EQ-02

**Reglas que aguantan solicitudes simultáneas**

- **Enunciado:** Si dos solicitudes llegan a la vez, el equipo no pasa de 6 miembros y una persona no queda en dos equipos del mismo evento.
- **Tipo:** No funcional (integridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa con 5 miembros, Cuando Laura y Mario se unen en el mismo instante, Entonces solo uno entra.
  - **CA-2:** Dado Beto sin equipo, Cuando se une a Team Alfa y a Team Beta en el mismo instante, Entonces queda solo en uno.

### RNF-EQ-03

**El código de invitación no se adivina con facilidad**

- **Enunciado:** El código de invitación se genera al azar y no se puede adivinar probando códigos en una cantidad razonable de intentos.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado 50 códigos inventados probados en un minuto, Cuando se envían, Entonces el comportamiento esperado está por definir.

### RNF-EQ-04

**Accesibilidad AA en equipos**

- **Enunciado:** `/equipo`, `/equipo/unirse/[código]` y `/buscar-equipo` cumplen contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines), con campos etiquetados y uso con teclado.
- **Tipo:** No funcional (accesibilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado `/equipo`, Cuando se usa solo con teclado, Entonces se puede copiar el link y salir del equipo.

### RNF-EQ-05

**Equipos en celular, con voseo e indicador claro**

- **Enunciado:** Las pantallas de equipo se usan completas en 360 px y en computadora, con textos en voseo, y el indicador dice con números cuántos faltan para entregar.
- **Tipo:** No funcional (usabilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un ancho de 360 px, Cuando Ana abre `/equipo`, Entonces ve «Integrantes: 2 de 6» sin desplazamiento horizontal.
