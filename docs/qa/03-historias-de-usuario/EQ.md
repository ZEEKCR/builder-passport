# Historias de usuario · EQ · Equipos

[Volver al índice de historias](README.md)

Cada historia dice quién la pide (rol), qué quiere y para qué. Debajo de la tabla está la ficha de cada una con sus criterios de aceptación.

## Resumen

| ID                      | Rol                     | Qué quiere                                                                                         | Prioridad |
| ----------------------- | ----------------------- | -------------------------------------------------------------------------------------------------- | --------- |
| [HU-EQ-01](#hu-eq-01)   | participante sin equipo | crear un equipo en `/equipo`                                                                       | [ALTA]    |
| [HU-EQ-02](#hu-eq-02)   | participante            | unirme a un equipo con su código o con el link `/equipo/unirse/[código]`                           | [ALTA]    |
| [HU-EQ-03a](#hu-eq-03a) | miembro                 | salir de mi equipo                                                                                 | [ALTA]    |
| [HU-EQ-03b](#hu-eq-03b) | miembro del equipo      | que, si alguien sale y quedamos menos de 3, nuestro proyecto enviado vuelva a `draft` con un aviso | [ALTA]    |
| [HU-EQ-04a](#hu-eq-04a) | lead                    | regenerar el código de invitación de mi equipo                                                     | [MEDIA]   |
| [HU-EQ-04b](#hu-eq-04b) | lead                    | sacar a un miembro de mi equipo                                                                    | [MEDIA]   |
| [HU-EQ-05](#hu-eq-05)   | participante sin equipo | aparecer en `/buscar-equipo` y ver a las demás personas que buscan, con un filtro por habilidad    | [MEDIA]   |
| [HU-EQ-06](#hu-eq-06)   | participante            | ver en `/equipo` mis compañeros, el código y cuántos miembros faltan para poder entregar           | [MEDIA]   |

## Fichas

### HU-EQ-01

**Crear un equipo**

- **Descripción general:** Como **participante sin equipo** quiero **crear un equipo en `/equipo`** para **ser su lead y poder invitar a otras personas**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-EQ-01a](../02-requisitos/EQ.md#rf-eq-01a), [RF-EQ-01b](../02-requisitos/EQ.md#rf-eq-01b), [RF-EQ-03](../02-requisitos/EQ.md#rf-eq-03), [RF-EQ-10](../02-requisitos/EQ.md#rf-eq-10)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que no tengo equipo y el evento abierto, **Cuando** creo un equipo, **Entonces** quedo como `lead` y el equipo tiene un código de 8 caracteres sin 0, 1, I ni O.
  - **CA-2 (error):** **Dado** ya estar en un equipo, **Cuando** intento crear otro (también con una solicitud directa), **Entonces** veo «Ya estás en un equipo de este evento.» y no se crea nada.
  - **CA-3 (seguridad):** **Dado** que soy juez o admin, **Cuando** intento crear un equipo con una solicitud directa, **Entonces** veo «Solo los participantes pueden estar en equipos.».
  - **CA-4 (límite):** **Dado** un nombre de 2 caracteres y otro de 3, **Cuando** creo el equipo, **Entonces** el de 2 se rechaza y el de 3 se acepta.
  - **CA-5 (por definir):** **Dado** el evento en estado `upcoming`, **Cuando** intento crear un equipo, **Entonces** hoy se rechaza con el mensaje de «ya cerraron»; qué debe decir está por definir.

### HU-EQ-02

**Unirme a un equipo con código o link**

- **Descripción general:** Como **participante** quiero **unirme a un equipo con su código o con el link `/equipo/unirse/[código]`** para **trabajar con mis compañeros**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-EQ-02](../02-requisitos/EQ.md#rf-eq-02), [RF-EQ-03](../02-requisitos/EQ.md#rf-eq-03), [RF-EQ-04](../02-requisitos/EQ.md#rf-eq-04), [RNF-EQ-02](../02-requisitos/EQ.md#rnf-eq-02), [RNF-EQ-03](../02-requisitos/EQ.md#rnf-eq-03)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** un código válido y un equipo con 5 miembros, **Cuando** me uno, **Entonces** quedo como `member` y el equipo tiene 6.
  - **CA-2 (límite):** **Dado** un equipo con 6 miembros, **Cuando** intento unirme, **Entonces** veo «El equipo ya tiene 6 miembros.» y el equipo sigue con 6.
  - **CA-3 (error):** **Dado** ya estar en otro equipo, **Cuando** uso otro código, **Entonces** veo «Ya estás en un equipo de este evento.».
  - **CA-4 (error):** **Dado** un código de 7 caracteres o uno que no existe, **Cuando** intento unirme, **Entonces** veo «El código de invitación no es válido.».
  - **CA-5 (camino feliz):** **Dado** el código `ABCD2345`, **Cuando** escribo `abcd2345` o el código con un espacio al final, **Entonces** me une al mismo equipo (el código quita espacios y pasa a mayúsculas: regla del código, no del plan).
  - **CA-6 (seguridad):** **Dado** un equipo con 5 miembros, **Cuando** dos personas se unen al mismo tiempo, **Entonces** solo una entra y el equipo queda con 6.
  - **CA-7 (por definir):** **Dado** que no tengo sesión, **Cuando** abro `/equipo/unirse/ABCD2345`, **Entonces** me manda a `/login`; si después debe volver al link está por definir.

### HU-EQ-03a

**Salir de mi equipo**

- **Descripción general:** Como **miembro** quiero **salir de mi equipo** para **poder unirme a otro si mi plan cambia**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-EQ-06a](../02-requisitos/EQ.md#rf-eq-06a), [RF-EQ-06b](../02-requisitos/EQ.md#rf-eq-06b), [RF-EQ-06c](../02-requisitos/EQ.md#rf-eq-06c), [RF-EQ-08](../02-requisitos/EQ.md#rf-eq-08)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que soy `member` de un equipo de 4, **Cuando** salgo, **Entonces** ya no estoy en el equipo y puedo unirme a otro.
  - **CA-2 (camino feliz):** **Dado** que soy `lead` y que Carla sea la más antigua de los demás, **Cuando** salgo, **Entonces** Carla queda como `lead`.
  - **CA-3 (límite):** **Dado** que soy la única persona del equipo, **Cuando** salgo, **Entonces** el equipo queda archivado (`archived_at`) y quien use su código ve «Ese equipo ya no está activo.».
  - **CA-4 (error):** **Dado** el evento cerrado, **Cuando** intento salir, **Entonces** veo «Las entregas ya cerraron: nadie puede entrar ni salir de un equipo.» si aplica también al admin.

### HU-EQ-03b

**Que el proyecto vuelva a borrador si el equipo baja de 3**

- **Descripción general:** Como **miembro del equipo** quiero **que, si alguien sale y quedamos menos de 3, nuestro proyecto enviado vuelva a `draft` con un aviso** para **saber que ya no cumplimos la regla y que hay que buscar otra persona antes del cierre**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-EQ-09a](../02-requisitos/EQ.md#rf-eq-09a), [RF-EQ-09b](../02-requisitos/EQ.md#rf-eq-09b), [RF-EQ-05](../02-requisitos/EQ.md#rf-eq-05)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** un equipo de 3 con proyecto `submitted`, **Cuando** una persona sale, **Entonces** el proyecto queda en `draft` y el equipo ve un aviso.
  - **CA-2 (límite):** **Dado** un equipo de 4 con proyecto `submitted`, **Cuando** una persona sale, **Entonces** el proyecto sigue `submitted`.
  - **CA-3 (por definir):** **Dado** el proyecto que volvió a `draft`, **Cuando** entra una tercera persona, **Entonces** si vuelve solo a `submitted` o hay que reenviar está por definir.

### HU-EQ-04a

**Regenerar el código de invitación**

- **Descripción general:** Como **lead** quiero **regenerar el código de invitación de mi equipo** para **que el código viejo deje de servir si se compartió con quien no debía**.
- **Prioridad:** [MEDIA]
- **Requisitos relacionados:** [RF-EQ-07a](../02-requisitos/EQ.md#rf-eq-07a)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que soy `lead`, **Cuando** regenero el código, **Entonces** hay un código nuevo y el anterior da «El código de invitación no es válido.».
  - **CA-2 (seguridad):** **Dado** que soy `member`, **Cuando** intento regenerar con una solicitud directa, **Entonces** veo «Solo el lead puede hacer eso.».
  - **CA-3 (por definir):** **Dado** el evento cerrado, **Cuando** regenero el código, **Entonces** hoy funciona; si debe permitirse está por definir.

### HU-EQ-04b

**Sacar a un miembro**

- **Descripción general:** Como **lead** quiero **sacar a un miembro de mi equipo** para **controlar quién está en el equipo**.
- **Prioridad:** [MEDIA]
- **Requisitos relacionados:** [RF-EQ-07b](../02-requisitos/EQ.md#rf-eq-07b), [RF-EQ-08](../02-requisitos/EQ.md#rf-eq-08)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que soy `lead` y que Beto es `member`, **Cuando** saco a Beto, **Entonces** Beto ya no está en el equipo.
  - **CA-2 (error):** **Dado** que soy `lead`, **Cuando** intento sacarme a mí con una solicitud directa, **Entonces** veo «Para salir del equipo usá el botón Salir.». Detalle menor de redacción: el botón real de `/equipo` dice «Salí del equipo», no «Salir»; como el mensaje solo aparece con una solicitud directa, casi nadie lo verá.
  - **CA-3 (seguridad):** **Dado** que soy `member`, **Cuando** intento sacar a otro con una solicitud directa, **Entonces** veo «Solo el lead puede hacer eso.».
  - **CA-4 (error):** **Dado** el evento cerrado, **Cuando** intento sacar a alguien, **Entonces** se rechaza con el mensaje de cierre.
  - **CA-5 (por definir):** **Dado** que saqué a Beto y el código no cambió, **Cuando** Beto usa el mismo código, **Entonces** hoy puede volver a entrar; si es lo correcto está por definir.

### HU-EQ-05

**Buscar equipo y ver quién busca**

- **Descripción general:** Como **participante sin equipo** quiero **aparecer en `/buscar-equipo` y ver a las demás personas que buscan, con un filtro por habilidad** para **formar un equipo**.
- **Prioridad:** [MEDIA]
- **Requisitos relacionados:** [RF-EQ-11a](../02-requisitos/EQ.md#rf-eq-11a), [RF-EQ-11b](../02-requisitos/EQ.md#rf-eq-11b), [RF-EQ-11c](../02-requisitos/EQ.md#rf-eq-11c)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que tengo «busco equipo» activo y no tener equipo, **Cuando** otra persona abre `/buscar-equipo`, **Entonces** aparezco con mis habilidades y un link a mi perfil público.
  - **CA-2 (camino feliz):** **Dado** personas con «React» y con «Diseño», **Cuando** filtro por «React», **Entonces** solo veo a quienes tienen «React».
  - **CA-3 (seguridad):** **Dado** que soy juez, **Cuando** abro `/buscar-equipo`, **Entonces** veo un 404 (página no encontrada).
  - **CA-4 (camino feliz):** **Dado** que soy admin, **Cuando** abro `/buscar-equipo`, **Entonces** veo la lista.
  - **CA-5 (por definir):** **Dado** una persona con «Diseño», **Cuando** filtro por «diseno», **Entonces** si debe encontrarla está por definir.

### HU-EQ-06

**Ver cuántos miembros faltan para entregar**

- **Descripción general:** Como **participante** quiero **ver en `/equipo` mis compañeros, el código y cuántos miembros faltan para poder entregar** para **saber si mi equipo ya puede enviar el proyecto**.
- **Prioridad:** [MEDIA]
- **Requisitos relacionados:** [RF-EQ-12](../02-requisitos/EQ.md#rf-eq-12), [RF-EQ-05](../02-requisitos/EQ.md#rf-eq-05), [RNF-EQ-05](../02-requisitos/EQ.md#rnf-eq-05)
- **Criterios de aceptación:**
  - **CA-1 (límite):** **Dado** que estoy en un equipo de 2, **Cuando** abro `/equipo`, **Entonces** veo «Tu equipo necesita al menos 3 integrantes para entregar.» y «Actualmente tenés 2 de 6 integrantes.».
  - **CA-2 (límite):** **Dado** que estoy en un equipo de 3, **Cuando** abro `/equipo`, **Entonces** veo «El equipo ya puede entregar.» y «Son 3 de 6 integrantes.».
  - **CA-3 (límite):** **Dado** que estoy en un equipo de 6, **Cuando** abro `/equipo`, **Entonces** veo «Integrantes: 6 de 6» (el plan no pide un aviso de «lleno»).
  - **CA-4 (error):** **Dado** que estoy en un equipo de 2, **Cuando** miro los 6 cuadritos del indicador, **Entonces** se ven 2 llenos y 1 marcado como necesario. Posible defecto: en `src/app/equipo/page.tsx` la clase se arma como `slot${…}` sin espacio, así que un lugar lleno queda con la clase `slotis-filled` y uno necesario con `slotis-needed`. Ninguna existe en el CSS (Cascading Style Sheets, hoja de estilos), y además pierden la clase base `.slot`, que es la que les da tamaño. Predicción: en un equipo de 2 solo se verían los 3 lugares vacíos en gris; los llenos y el necesario medirían 0 y no se verían. En un equipo de 6 no se vería ningún cuadrito. Confirmar en un preview.
  - **CA-5 (error):** **Dado** el evento cerrado, **Cuando** abro `/equipo`, **Entonces** veo «Las entregas ya cerraron.» y que nadie puede entrar ni salir.
  - **CA-6 (camino feliz):** **Dado** que no tengo equipo, **Cuando** abro `/equipo`, **Entonces** veo las opciones de crear o unirme.
