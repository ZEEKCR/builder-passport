# Requisitos · CI · Cierre de envíos

[Volver al índice de requisitos](README.md)

Requisitos funcionales (RF) y no funcionales (RNF) del área. Cada requisito trae su enunciado, tipo, prioridad, alcance y criterios de aceptación (Dado / Cuando / Entonces).

## Resumen

| ID                      | Requisito                                                       | Tipo                          | Prioridad |
| ----------------------- | --------------------------------------------------------------- | ----------------------------- | --------- |
| [RF-CI-01](#rf-ci-01)   | Después del cierre no se crea, edita ni envía ningún proyecto   | Funcional                     | [ALTA]    |
| [RF-CI-02](#rf-ci-02)   | El cierre usa la hora del servidor                              | Funcional                     | [ALTA]    |
| [RF-CI-03a](#rf-ci-03a) | El cierre se carga cuando ZEEK confirme la fecha                | Funcional                     | [ALTA]    |
| [RF-CI-03b](#rf-ci-03b) | Cierre a las 23:59 de Costa Rica guardado en UTC                | Funcional                     | [ALTA]    |
| [RF-CI-03c](#rf-ci-03c) | La fecha de cierre nunca se escribe fija en el código           | Funcional                     | [MEDIA]   |
| [RF-CI-04](#rf-ci-04)   | Nadie entra ni sale de un equipo después del cierre (duplicado) | Funcional                     | [ALTA]    |
| [RF-CI-05](#rf-ci-05)   | Un borrador al cierre no participa                              | Funcional                     | [ALTA]    |
| [RF-CI-06](#rf-ci-06)   | Horas guardadas en UTC y mostradas en hora de Costa Rica        | Funcional                     | [MEDIA]   |
| [RF-CI-07](#rf-ci-07)   | `/proyecto` muestra la fecha del cierre o una cuenta regresiva  | Funcional                     | [MEDIA]   |
| [RF-CI-08](#rf-ci-08)   | Estados del evento                                              | Funcional                     | [MEDIA]   |
| [RF-CI-09](#rf-ci-09)   | Una sola función de cierre compartida                           | Funcional                     | [BAJA]    |
| [RNF-CI-01](#rnf-ci-01) | El cierre no se salta                                           | No funcional (seguridad)      | [ALTA]    |
| [RNF-CI-02](#rnf-ci-02) | El cambio a «cerrado» ocurre en el instante correcto            | No funcional (precisión)      | [ALTA]    |
| [RNF-CI-03](#rnf-ci-03) | Se entiende por qué ya no se puede editar                       | No funcional (usabilidad)     | [MEDIA]   |
| [RNF-CI-04](#rnf-ci-04) | Cambiar la fecha no exige volver a desplegar                    | No funcional (mantenibilidad) | [MEDIA]   |

## Detalle

### RF-CI-01

**Después del cierre no se crea, edita ni envía ningún proyecto**

- **Enunciado:** Desde el instante del cierre (`events.submissions_close_at`), el servidor rechaza crear, editar o enviar cualquier proyecto.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el cierre a las 23:59 del día X, Cuando Ana guarda su proyecto un minuto antes, Entonces se guarda.
  - **CA-2:** Dado el cierre a las 23:59 del día X, Cuando Ana intenta guardar o enviar un minuto después, Entonces se rechaza y el proyecto no cambia.
  - **CA-3:** Dado el instante exacto del cierre, Cuando Ana guarda, Entonces el resultado está por definir (el código ya lo da por cerrado).

### RF-CI-02

**El cierre usa la hora del servidor**

- **Enunciado:** La comparación con el cierre usa la hora del servidor; cambiar el reloj del navegador o del celular no cambia el resultado.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el evento cerrado, Cuando Beto atrasa el reloj de su computadora un día y trata de salir del equipo, Entonces se rechaza.

### RF-CI-03a

**El cierre se carga cuando ZEEK confirme la fecha**

- **Enunciado:** `submissions_close_at` se llena con la fecha que confirme ZEEK; mientras no esté confirmada, el comportamiento de la plataforma es el que decida el PM (gerente de proyecto).
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el campo vacío, Cuando un participante edita su equipo, Entonces el resultado está por definir (el código lo permite).

### RF-CI-03b

**Cierre a las 23:59 de Costa Rica guardado en UTC**

- **Enunciado:** El cierre siempre es a las 23:59 hora de Costa Rica (UTC-6) y se guarda en UTC (Coordinated Universal Time, tiempo universal coordinado): por ejemplo, 23:59 del 20 de diciembre en Costa Rica se guarda como 05:59 del 21 de diciembre en UTC.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado `pnpm event:close-date 2026-12-20`, Cuando se lee la base, Entonces `submissions_close_at` = 2026-12-21 05:59:59 UTC.

### RF-CI-03c

**La fecha de cierre nunca se escribe fija en el código**

- **Enunciado:** La fecha de cierre se lee de la base de datos; en el código de la aplicación no hay ninguna fecha de cierre escrita.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el código en `07db48a`, Cuando se busca una fecha de diciembre de 2026 en `src/`, Entonces no hay ninguna usada como cierre.

### RF-CI-04

**Nadie entra ni sale de un equipo después del cierre (duplicado)**

- **Enunciado:** Duplicado de RF-EQ-08. Se conserva el ID para la trazabilidad.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)

### RF-CI-05

**Un borrador al cierre no participa**

- **Enunciado:** Un proyecto que sigue en `draft` en el instante del cierre no aparece en la lista de los jueces ni en la galería después del cierre.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Beta con proyecto en `draft` al cierre, Cuando un juez abre `/jueces`, Entonces no ve el proyecto de Team Beta.
  - **CA-2:** Dado lo mismo, Cuando cualquier persona con sesión abre `/proyectos` después del cierre, Entonces no ve el proyecto de Team Beta.

### RF-CI-06

**Horas guardadas en UTC y mostradas en hora de Costa Rica**

- **Enunciado:** Toda fecha y hora se guarda en UTC (`timestamptz`) y se muestra en hora de Costa Rica (`America/Costa_Rica`).
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el cierre 2026-12-21 05:59 UTC, Cuando un admin abre `/admin`, Entonces ve 20 de diciembre de 2026, 23:59.

### RF-CI-07

**`/proyecto` muestra la fecha del cierre o una cuenta regresiva**

- **Enunciado:** `/proyecto` muestra la fecha y hora del cierre en hora de Costa Rica o una cuenta regresiva hasta el cierre.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el cierre cargado, Cuando Ana abre `/proyecto`, Entonces ve la fecha del cierre o el tiempo que falta.

### RF-CI-08

**Estados del evento**

- **Enunciado:** `events.status` solo acepta `upcoming`, `open` o `closed`.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado la base, Cuando se intenta guardar `status` = `pausado`, Entonces se rechaza.

### RF-CI-09

**Una sola función de cierre compartida**

- **Enunciado:** Proyectos y Equipos usan la misma función para saber si el evento cerró, de modo que nunca den respuestas distintas en el mismo instante.
- **Tipo:** Funcional · **Prioridad:** [BAJA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un minuto después del cierre, Cuando Beto intenta salir del equipo y Ana intenta editar el proyecto, Entonces los dos se rechazan.

### RNF-CI-01

**El cierre no se salta**

- **Enunciado:** Después del cierre, ni el reloj del navegador ni una solicitud directa permiten cambiar equipos o proyectos.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el evento cerrado, Cuando se llama directo la acción de unirse a un equipo, Entonces se rechaza.

### RNF-CI-02

**El cambio a «cerrado» ocurre en el instante correcto**

- **Enunciado:** El paso de abierto a cerrado ocurre en el instante guardado, sin corrimientos por zona horaria (ni 6 horas antes ni 6 después).
- **Tipo:** No funcional (precisión) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el cierre a las 23:59 de Costa Rica, Cuando son las 18:00 de Costa Rica del mismo día (00:00 UTC del día siguiente), Entonces todavía está por definir.

### RNF-CI-03

**Se entiende por qué ya no se puede editar**

- **Enunciado:** Después del cierre, las pantallas de equipo y proyecto quedan en solo lectura y muestran un mensaje que dice que las entregas cerraron.
- **Tipo:** No funcional (usabilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el evento cerrado, Cuando Ana abre `/equipo`, Entonces no ve botones activos para salir o sacar miembros y entiende que cerró.

### RNF-CI-04

**Cambiar la fecha no exige volver a desplegar**

- **Enunciado:** Cambiar `submissions_close_at` en la base de un despliegue de prueba cambia el comportamiento de inmediato, sin volver a desplegar.
- **Tipo:** No funcional (mantenibilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un preview abierto, Cuando se corre `pnpm event:close-date:remote` con una fecha pasada, Entonces la siguiente acción de equipo se rechaza sin redeploy.
