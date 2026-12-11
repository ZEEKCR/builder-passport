# Requisitos · GA · Galería de proyectos

[Volver al índice de requisitos](README.md)

Requisitos funcionales (RF) y no funcionales (RNF) del área. Cada requisito trae su enunciado, tipo, prioridad, alcance y criterios de aceptación (Dado / Cuando / Entonces).

## Resumen

| ID                      | Requisito                                               | Tipo                                      | Prioridad |
| ----------------------- | ------------------------------------------------------- | ----------------------------------------- | --------- |
| [RF-GA-01a](#rf-ga-01a) | Antes del cierre, cada participante ve solo su proyecto | Funcional                                 | [ALTA]    |
| [RF-GA-01b](#rf-ga-01b) | Jueces y admins ven todos los enviados                  | Funcional                                 | [ALTA]    |
| [RF-GA-02](#rf-ga-02)   | Después del cierre, todos con sesión ven los enviados   | Funcional                                 | [ALTA]    |
| [RF-GA-03](#rf-ga-03)   | Detalle del proyecto                                    | Funcional                                 | [MEDIA]   |
| [RF-GA-04](#rf-ga-04)   | Una sola función decide la visibilidad                  | Funcional                                 | [BAJA]    |
| [RF-GA-05](#rf-ga-05)   | Sin sesión no hay galería                               | Funcional                                 | [MEDIA]   |
| [RNF-GA-01](#rnf-ga-01) | La visibilidad se decide en el servidor                 | No funcional (seguridad)                  | [ALTA]    |
| [RNF-GA-02](#rnf-ga-02) | La galería no muestra correos ni notas                  | No funcional (privacidad)                 | [ALTA]    |
| [RNF-GA-03](#rnf-ga-03) | Galería en celular, con teclado y AA                    | No funcional (usabilidad y accesibilidad) | [MEDIA]   |

## Detalle

### RF-GA-01a

**Antes del cierre, cada participante ve solo su proyecto**

- **Enunciado:** Antes del cierre, en `/proyectos` un participante ve solo el proyecto de su equipo, y no ve ningún otro aunque esté enviado.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado antes del cierre, Team Alfa y Team Beta con proyectos enviados, Cuando Ana (Team Alfa) abre `/proyectos`, Entonces ve solo el de Team Alfa.

### RF-GA-01b

**Jueces y admins ven todos los enviados**

- **Enunciado:** Antes y después del cierre, jueces (de su evento asignado) y admins ven en la galería todos los proyectos enviados.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado antes del cierre y 3 proyectos enviados, Cuando un admin abre `/proyectos`, Entonces ve los 3.

### RF-GA-02

**Después del cierre, todos con sesión ven los enviados**

- **Enunciado:** Después del cierre, cualquier persona con sesión ve en `/proyectos` todos los proyectos enviados y ningún borrador.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado después del cierre, Cuando Mario (Team Beta) abre `/proyectos`, Entonces ve el proyecto enviado de Team Alfa.

### RF-GA-03

**Detalle del proyecto**

- **Enunciado:** `/proyectos/[id]` muestra el equipo, el problema, la solución y los links del proyecto que la persona tiene permiso de ver.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un proyecto visible, Cuando se abre su detalle, Entonces se ven nombre del equipo, problema, solución y los links cargados.

### RF-GA-04

**Una sola función decide la visibilidad**

- **Enunciado:** La galería y el detalle usan la misma función (`getVisibleProjects`) para decidir qué proyectos ve cada persona.
- **Tipo:** Funcional · **Prioridad:** [BAJA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un proyecto que no aparece en la galería de Ana, Cuando Ana abre su detalle por id, Entonces tampoco lo ve.

### RF-GA-05

**Sin sesión no hay galería**

- **Enunciado:** Una persona sin sesión que abre `/proyectos` o `/proyectos/[id]` llega a `/login`.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un visitante, Cuando abre `/proyectos`, Entonces llega a `/login`.

### RNF-GA-01

**La visibilidad se decide en el servidor**

- **Enunciado:** Abrir `/proyectos/[id]` con el id de un proyecto que la persona no puede ver no entrega ningún dato de ese proyecto.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado antes del cierre, Cuando Mario abre el id del proyecto de Team Alfa, Entonces no ve su contenido.

### RNF-GA-02

**La galería no muestra correos ni notas**

- **Enunciado:** Ni la galería ni el detalle muestran notas de jueces. [SUPUESTO]: tampoco muestran correos de los integrantes (el plan lo pide para el perfil público; para la galería no lo dice).
- **Tipo:** No funcional (privacidad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un proyecto calificado, Cuando Mario abre su detalle después del cierre, Entonces no ve correos ni notas.

### RNF-GA-03

**Galería en celular, con teclado y AA**

- **Enunciado:** `/proyectos` y `/proyectos/[id]` se usan en 360 px y en computadora, con contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines) y teclado.
- **Tipo:** No funcional (usabilidad y accesibilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado 360 px, Cuando se recorre la galería con teclado, Entonces se puede abrir un detalle.
