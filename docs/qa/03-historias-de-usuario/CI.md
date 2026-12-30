# Historias de usuario · CI · Cierre de envíos

[Volver al índice de historias](README.md)

Cada historia dice quién la pide (rol), qué quiere y para qué. Debajo de la tabla está la ficha de cada una con sus criterios de aceptación.

## Resumen

| ID                    | Rol                         | Qué quiere                                                                    | Prioridad |
| --------------------- | --------------------------- | ----------------------------------------------------------------------------- | --------- |
| [HU-CI-01](#hu-ci-01) | organizador de ZEEK (admin) | que las entregas se cierren solas a la hora definida                          | [ALTA]    |
| [HU-CI-02](#hu-ci-02) | participante                | ver cuánto falta para el cierre en hora de Costa Rica                         | [MEDIA]   |
| [HU-CI-03](#hu-ci-03) | miembro del equipo          | que los cambios de integrantes se frenen en el cierre                         | [ALTA]    |
| [HU-CI-04](#hu-ci-04) | juez                        | que los proyectos que quedaron en borrador al cierre no aparezcan en mi lista | [ALTA]    |

## Fichas

### HU-CI-01

**Que las entregas se cierren solas**

- **Descripción general:** Como **organizador de ZEEK (admin)** quiero **que las entregas se cierren solas a la hora definida** para **que todos los equipos tengan el mismo plazo y nadie cambie su proyecto después**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-CI-01](../02-requisitos/CI.md#rf-ci-01), [RF-CI-02](../02-requisitos/CI.md#rf-ci-02), [RF-CI-03a](../02-requisitos/CI.md#rf-ci-03a), [RF-CI-03b](../02-requisitos/CI.md#rf-ci-03b), [RF-CI-03c](../02-requisitos/CI.md#rf-ci-03c), [RF-CI-08](../02-requisitos/CI.md#rf-ci-08), [RF-CI-09](../02-requisitos/CI.md#rf-ci-09), [RNF-CI-01](../02-requisitos/CI.md#rnf-ci-01), [RNF-CI-02](../02-requisitos/CI.md#rnf-ci-02), [RNF-CI-04](../02-requisitos/CI.md#rnf-ci-04)
- **Criterios de aceptación:**
  - **CA-1 (error):** **Dado** el evento cerrado según la hora del servidor, **Cuando** un miembro intenta crear, editar o enviar un proyecto, **Entonces** se rechaza y el proyecto no cambia.
  - **CA-2 (seguridad):** **Dado** el reloj de mi computadora atrasado un día, **Cuando** intento editar después del cierre, **Entonces** igual se rechaza.
  - **CA-3 (límite):** **Dado** que falta 1 minuto para el cierre, **Cuando** edito y envío, **Entonces** se acepta.
  - **CA-4 (por definir):** **Dado** la hora del servidor igual a `submissions_close_at`, **Cuando** intento enviar, **Entonces** hoy se rechaza (el código usa «mayor o igual»); si es lo correcto está por definir.
  - **CA-5 (camino feliz):** **Dado** una fecha de cierre cargada, **Cuando** el admin la cambia con `pnpm event:close-date 2026-12-20`, **Entonces** la nueva fecha rige sin volver a desplegar y queda a las 23:59:59 de Costa Rica guardada en UTC (tiempo universal coordinado).
  - **CA-6 (por definir):** **Dado** `submissions_close_at` vacío, **Cuando** un equipo edita, **Entonces** hoy nunca cierra; si es lo oficial está por definir.

### HU-CI-02

**Ver cuánto falta para el cierre**

- **Descripción general:** Como **participante** quiero **ver cuánto falta para el cierre en hora de Costa Rica** para **organizar mi tiempo**.
- **Prioridad:** [MEDIA]
- **Requisitos relacionados:** [RF-CI-07](../02-requisitos/CI.md#rf-ci-07), [RF-CI-06](../02-requisitos/CI.md#rf-ci-06), [RNF-CI-03](../02-requisitos/CI.md#rnf-ci-03)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que estoy en `/proyecto` antes del cierre, **Cuando** abro la pantalla, **Entonces** veo la fecha o la cuenta regresiva en hora de Costa Rica.
  - **CA-2 (límite):** **Dado** mi navegador configurado en la hora de Madrid, **Cuando** abro la pantalla, **Entonces** la hora sigue mostrándose en hora de Costa Rica.
  - **CA-3 (camino feliz):** **Dado** que ya pasó el cierre, **Cuando** abro la pantalla, **Entonces** veo el proyecto en solo lectura con un aviso que explica por qué.

### HU-CI-03

**Que los integrantes se congelen al cierre**

- **Descripción general:** Como **miembro del equipo** quiero **que los cambios de integrantes se frenen en el cierre** para **que la lista de quienes entregan sea definitiva**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-EQ-08](../02-requisitos/EQ.md#rf-eq-08), [RF-CI-04](../02-requisitos/CI.md#rf-ci-04)
- **Criterios de aceptación:**
  - **CA-1 (error):** **Dado** el evento cerrado, **Cuando** un participante intenta unirse con un código válido o crear un equipo, **Entonces** veo «Las entregas ya cerraron: nadie puede entrar ni salir de un equipo.».
  - **CA-2 (error):** **Dado** el evento cerrado, **Cuando** un miembro intenta salir o el lead intenta sacar a alguien, **Entonces** se rechaza con el mismo mensaje.
  - **CA-3 (por definir):** **Dado** el evento cerrado, **Cuando** un admin intenta mover a alguien, **Entonces** si se permite está por definir.
  - **CA-4 (camino feliz):** **Dado** el evento abierto, **Cuando** alguien se une con un código válido, **Entonces** se une sin problema (la congelación empieza justo en el cierre).

### HU-CI-04

**Que los borradores al cierre no lleguen a los jueces**

- **Descripción general:** Como **juez** quiero **que los proyectos que quedaron en borrador al cierre no aparezcan en mi lista** para **calificar solo lo que realmente se entregó**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-CI-05](../02-requisitos/CI.md#rf-ci-05), [RF-JZ-10](../02-requisitos/JZ.md#rf-jz-10)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** un proyecto en `draft` al cierre, **Cuando** abro `/jueces`, **Entonces** no aparece.
  - **CA-2 (camino feliz):** **Dado** un proyecto `submitted` al cierre, **Cuando** abro `/jueces`, **Entonces** aparece.
  - **CA-3 (por definir):** **Dado** un proyecto con notas que vuelve a `draft` antes del cierre, **Cuando** abro `/jueces`, **Entonces** qué pasa con esas notas está por definir.
  - **CA-4 (límite):** **Dado** un proyecto enviado 1 minuto antes del cierre, **Cuando** abro `/jueces` después del cierre, **Entonces** aparece.
