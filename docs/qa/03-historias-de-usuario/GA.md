# Historias de usuario · GA · Galería de proyectos

[Volver al índice de historias](README.md)

Cada historia dice quién la pide (rol), qué quiere y para qué. Debajo de la tabla está la ficha de cada una con sus criterios de aceptación.

## Resumen

| ID                    | Rol                | Qué quiere                                              | Prioridad |
| --------------------- | ------------------ | ------------------------------------------------------- | --------- |
| [HU-GA-01](#hu-ga-01) | participante       | ver solo el proyecto de mi equipo antes del cierre      | [ALTA]    |
| [HU-GA-02](#hu-ga-02) | juez o admin       | ver todos los proyectos enviados antes del cierre       | [ALTA]    |
| [HU-GA-03](#hu-ga-03) | usuario con sesión | ver la galería de proyectos enviados después del cierre | [ALTA]    |

## Fichas

### HU-GA-01

**Antes del cierre, ver solo el proyecto de mi equipo**

- **Descripción general:** Como **participante** quiero **ver solo el proyecto de mi equipo antes del cierre** para **que nadie copie nuestro trabajo**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-GA-01a](../02-requisitos/GA.md#rf-ga-01a), [RF-GA-04](../02-requisitos/GA.md#rf-ga-04), [RNF-GA-01](../02-requisitos/GA.md#rnf-ga-01)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** el evento abierto y mi equipo con proyecto, **Cuando** abro `/proyectos`, **Entonces** veo solo el de mi equipo.
  - **CA-2 (seguridad):** **Dado** el id del proyecto de otro equipo, **Cuando** abro `/proyectos/[id]` o lo pido directo al servidor, **Entonces** no veo sus datos; si la respuesta es 404 (no existe) o 403 (prohibido) está por definir.
  - **CA-3 (límite):** **Dado** el evento ya cerrado (un segundo después de la hora de cierre), **Cuando** abro `/proyectos`, **Entonces** ya veo todos los enviados (ver HU-GA-03).

### HU-GA-02

**Antes del cierre, ver todos los enviados**

- **Descripción general:** Como **juez o admin** quiero **ver todos los proyectos enviados antes del cierre** para **ir revisando**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-GA-01b](../02-requisitos/GA.md#rf-ga-01b)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** el evento abierto, **Cuando** abro `/proyectos` como juez o admin, **Entonces** veo todos los `submitted` y ningún `draft`.
  - **CA-2 (por definir):** **Dado** un juez sin asignación a este evento, **Cuando** abro `/proyectos`, **Entonces** la galería dice «jueces ven todos» y la regla de jueces dice «solo el evento asignado»; cuál gana está por definir.
  - **CA-3 (seguridad):** **Dado** un proyecto en `draft`, **Cuando** el juez abre `/proyectos/[id]` de ese borrador, **Entonces** no ve sus datos.

### HU-GA-03

**Después del cierre, ver la galería**

- **Descripción general:** Como **usuario con sesión** quiero **ver la galería de proyectos enviados después del cierre** para **conocer lo que construyeron los equipos**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-GA-02](../02-requisitos/GA.md#rf-ga-02), [RF-GA-03](../02-requisitos/GA.md#rf-ga-03), [RF-GA-05](../02-requisitos/GA.md#rf-ga-05), [RNF-GA-02](../02-requisitos/GA.md#rnf-ga-02)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** el evento cerrado y tener sesión, **Cuando** abro `/proyectos`, **Entonces** veo todos los proyectos `submitted` y ningún `draft`.
  - **CA-2 (seguridad):** **Dado** que no tengo sesión, **Cuando** abro `/proyectos`, **Entonces** me manda a `/login` y no veo ningún proyecto.
  - **CA-3 (camino feliz):** **Dado** el evento cerrado, **Cuando** abro `/proyectos/[id]` de un enviado, **Entonces** veo nombre, problema, solución, links y equipo.
  - **CA-4 (seguridad):** **Dado** el detalle de un proyecto, **Cuando** reviso la página y la respuesta del servidor, **Entonces** no aparece ningún correo ni ninguna nota.
