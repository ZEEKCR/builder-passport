# Casos de prueba · PR · Proyectos

[Volver al índice de casos de prueba](README.md)

Cada caso describe lo que **se espera**: precondiciones, datos, pasos y resultado esperado. Lo que realmente se ejecutó está en [`tests/e2e/`](../../../tests/e2e/README.md) y sus resultados en [08 · Reportes y evaluaciones](../08-reportes-y-evaluaciones/README.md).

## Resumen

| ID                      | Caso                                                        | Tipo                     | Prioridad |
| ----------------------- | ----------------------------------------------------------- | ------------------------ | --------- |
| [CP-PR-001](#cp-pr-001) | Crear el borrador                                           | Funcional                | [MEDIA]   |
| [CP-PR-002](#cp-pr-002) | Sin equipo, `/proyecto` invita a crear o unirse             | Funcional                | [MEDIA]   |
| [CP-PR-003](#cp-pr-003) | Equipo de 1 o 2 y el borrador                               | Funcional                | [MEDIA]   |
| [CP-PR-004](#cp-pr-004) | Enviar con equipo de 3 y datos completos                    | Funcional                | [ALTA]    |
| [CP-PR-005](#cp-pr-005) | Enviar con equipo de 2 falla                                | Negativo                 | [ALTA]    |
| [CP-PR-006](#cp-pr-006) | Servidor rechaza enviar con equipo de 2 (solicitud directa) | Seguridad                | [ALTA]    |
| [CP-PR-007](#cp-pr-007) | Enviar con equipo de 6                                      | Funcional                | [MEDIA]   |
| [CP-PR-008](#cp-pr-008) | Campos obligatorios, uno por uno                            | Funcional                | [MEDIA]   |
| [CP-PR-009](#cp-pr-009) | `repo_url` inválida o vacía de contenido                    | Negativo                 | [MEDIA]   |
| [CP-PR-010](#cp-pr-010) | Reenviar actualiza `submitted_at`                           | Funcional                | [MEDIA]   |
| [CP-PR-011](#cp-pr-011) | Editar un proyecto enviado sin reenviar                     | Funcional                | [MEDIA]   |
| [CP-PR-012](#cp-pr-012) | Proyecto enviado vuelve a `draft` si el equipo baja de 3    | Funcional                | [ALTA]    |
| [CP-PR-013](#cp-pr-013) | Cualquier miembro edita (no solo el lead)                   | Funcional                | [ALTA]    |
| [CP-PR-014](#cp-pr-014) | Editar el proyecto de otro equipo (solicitud directa)       | Seguridad                | [ALTA]    |
| [CP-PR-015](#cp-pr-015) | Un equipo no puede tener dos proyectos                      | Funcional (concurrencia) | [ALTA]    |
| [CP-PR-016](#cp-pr-016) | Video: solo link, no subida                                 | Negativo                 | [ALTA]    |
| [CP-PR-017](#cp-pr-017) | Contenido con código en los textos del proyecto             | Seguridad                | [ALTA]    |
| [CP-PR-018](#cp-pr-018) | `/proyecto` en celular y con teclado                        | Accesibilidad            | [MEDIA]   |
| [CP-PR-019](#cp-pr-019) | Guardar todos los campos del proyecto                       | Funcional                | [MEDIA]   |
| [CP-PR-020](#cp-pr-020) | Link de repositorio de un dominio distinto de GitHub        | Funcional                | [MEDIA]   |
| [CP-PR-021](#cp-pr-021) | Cada participante ve solo el proyecto de su equipo          | Funcional                | [MEDIA]   |

## Casos

### CP-PR-001

**Crear el borrador**

> Comprobar que un miembro crea el proyecto en `draft`

- **Verifica:** [HU-PR-01](../03-historias-de-usuario/PR.md#hu-pr-01) CA-1 (camino feliz: crear borrador).
- **Requisitos:** [RF-PR-01a](../02-requisitos/PR.md#rf-pr-01a), [RF-PR-01b](../02-requisitos/PR.md#rf-pr-01b), [RF-PR-02](../02-requisitos/PR.md#rf-pr-02)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con 3 integrantes (Ana, Beto y Eli) y sin proyecto. Evento abierto.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto y abrir `/proyecto`.
  2. Crear el proyecto con el nombre «Proyecto Alfa».
  3. Iniciar sesión como Dani (otro equipo) y abrir `/proyecto`.
- **Resultado esperado:** Proyecto del equipo en `draft`, visible solo para sus miembros.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-002

**Sin equipo, `/proyecto` invita a crear o unirse**

> Comprobar la pantalla de una persona sin equipo

- **Verifica:** [HU-PR-01](../03-historias-de-usuario/PR.md#hu-pr-01) CA-4 (error: sin equipo).
- **Requisitos:** [RF-PR-07b](../02-requisitos/PR.md#rf-pr-07b)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Participante sin equipo.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Carla.
  2. Abrir `/proyecto`.
- **Resultado esperado:** Se invita a crear o unirse a un equipo; no se puede crear proyecto.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-003

**Equipo de 1 o 2 y el borrador**

> Comprobar si un equipo que se está armando puede crear borrador

- **Verifica:** [HU-PR-01](../03-historias-de-usuario/PR.md#hu-pr-01) CA-5 (por definir: equipo de 1 o 2).
- **Requisitos:** [RF-PR-01a](../02-requisitos/PR.md#rf-pr-01a), [RF-PR-01b](../02-requisitos/PR.md#rf-pr-01b)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Beta con 1 integrante (Dani). Team Alfa con 2 (Ana y Beto).
- **Datos de prueba:** Dani (`dani@ejemplo.com`, participante, lead de Team Beta); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Dani, abrir `/proyecto` e intentar crear y editar el borrador.
  2. Repetir como Ana (equipo de 2).
  3. Anotar qué se permite en cada caso.
- **Resultado esperado:** Resultado por definir.
- **Automatizable con Playwright:** Todavía no

### CP-PR-004

**Enviar con equipo de 3 y datos completos**

> Comprobar el envío válido en el límite inferior del equipo

- **Verifica:** [HU-PR-02](../03-historias-de-usuario/PR.md#hu-pr-02) CA-1 (camino feliz: envío válido).
- **Requisitos:** [RF-PR-04](../02-requisitos/PR.md#rf-pr-04)
- **Técnica:** Casos de uso · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Evento abierto. Team Alfa con 3 integrantes (Ana, Beto y Eli). Proyecto en `draft` con nombre, problema, solución y `repo_url` `https://github.com/ejemplo/alfa` (datos válidos).
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir el proyecto de Team Alfa.
  3. Presionar «Enviar».
  4. Anotar el estado que muestra la pantalla y la hora.
- **Resultado esperado:** El proyecto queda `submitted`, `submitted_at` guarda la hora del envío y la pantalla muestra el estado «enviado».
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-005

**Enviar con equipo de 2 falla**

> Comprobar la regla "no existen equipos de 2 para entregar"

- **Verifica:** [HU-PR-02](../03-historias-de-usuario/PR.md#hu-pr-02) CA-2 (límite: equipo de 2 no envía).
- **Requisitos:** [RF-PR-04](../02-requisitos/PR.md#rf-pr-04), [RF-PR-08a](../02-requisitos/PR.md#rf-pr-08a), [RF-PR-08b](../02-requisitos/PR.md#rf-pr-08b)
- **Técnica:** Valores límite · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Evento abierto. Team Alfa con 2 integrantes (Ana y Beto). Proyecto en `draft` con todos los datos.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir el proyecto de Team Alfa.
  3. Presionar «Enviar» (si el botón está desactivado, anotarlo).
  4. Enviar el envío directo al servidor con la sesión de Ana.
- **Resultado esperado:** El envío se rechaza y el proyecto sigue en `draft` (regla del plan). Que el botón explique que faltan integrantes es [SUPUESTO] (issue #24).
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-006

**Servidor rechaza enviar con equipo de 2 (solicitud directa)**

> Comprobar que la regla de 3 a 6 vive en el servidor

- **Verifica:** [HU-PR-02](../03-historias-de-usuario/PR.md#hu-pr-02) CA-2 (límite: equipo de 2 no envía).
- **Requisitos:** [RF-PR-04](../02-requisitos/PR.md#rf-pr-04), [RNF-PR-01](../02-requisitos/PR.md#rnf-pr-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 2 integrantes (Ana y Beto) y proyecto completo en `draft`.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Enviar directo al servidor la solicitud de envío del proyecto, sin usar el botón.
  3. Abrir el proyecto y anotar su estado.
- **Resultado esperado:** Rechazada; el estado sigue `draft`.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-007

**Enviar con equipo de 6**

> Comprobar el límite superior

- **Verifica:** [HU-PR-02](../03-historias-de-usuario/PR.md#hu-pr-02) CA-3 (límite: equipo de 6 sí envía).
- **Requisitos:** [RF-PR-04](../02-requisitos/PR.md#rf-pr-04)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con 6 integrantes (Ana, Beto, Eli, Fer, Gabi y Hugo) y proyecto completo en `draft`.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir el proyecto y presionar «Enviar».
  3. Anotar el estado.
- **Resultado esperado:** Se envía. Con 7 no se puede probar porque el equipo no admite más (ver CP-EQ-008)
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-008

**Campos obligatorios, uno por uno**

> Comprobar cada campo requerido para enviar

- **Verifica:** [HU-PR-02](../03-historias-de-usuario/PR.md#hu-pr-02) CA-4 (error: falta un campo).
- **Requisitos:** [RF-PR-04](../02-requisitos/PR.md#rf-pr-04), [RF-PR-08a](../02-requisitos/PR.md#rf-pr-08a), [RF-PR-08b](../02-requisitos/PR.md#rf-pr-08b), [RNF-PR-01](../02-requisitos/PR.md#rnf-pr-01)
- **Técnica:** Tabla de decisión · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Equipo de 3; proyecto en borrador.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Dejar vacío solo el nombre y enviar.
  3. Repetir con solo el problema, solo la solución y solo la `repo_url`.
  4. Repetir directo al servidor.
- **Resultado esperado:** En los 4 casos se rechaza y la pantalla dice qué falta; con todos presentes se envía.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-009

**`repo_url` inválida o vacía de contenido**

> Comprobar qué se considera una `repo_url` válida

- **Verifica:** [HU-PR-02](../03-historias-de-usuario/PR.md#hu-pr-02) CA-5 (por definir: repo_url rara).
- **Requisitos:** [RF-PR-04](../02-requisitos/PR.md#rf-pr-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con proyecto en `draft`.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir el proyecto.
  2. En el link del repositorio, guardar uno por uno: `hola`, `github.com/x` (sin `https://`), `https://github.com/a b` (con espacio) y `javascript:alert(1)`.
  3. Anotar el mensaje de cada uno y revisar que el link guardado no cambió.
- **Resultado esperado:** Todas rechazadas. El criterio exacto de "válida" sin definir.
- **Automatizable con Playwright:** Todavía no

### CP-PR-010

**Reenviar actualiza `submitted_at`**

> Comprobar que `submitted_at` guarda el último envío

- **Verifica:** [HU-PR-03](../03-historias-de-usuario/PR.md#hu-pr-03) CA-1 (camino feliz: reenvío actualiza la hora).
- **Requisitos:** [RF-PR-05a](../02-requisitos/PR.md#rf-pr-05a), [RF-PR-05b](../02-requisitos/PR.md#rf-pr-05b)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con 3 integrantes y proyecto `submitted`. Evento abierto.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir el proyecto.
  2. Anotar la fecha y hora de envío (`submitted_at`).
  3. Cambiar la solución, guardar y presionar «Enviar» de nuevo.
  4. Anotar la nueva fecha y hora de envío.
- **Resultado esperado:** `submitted_at` posterior al anterior; sigue `submitted`.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-011

**Editar un proyecto enviado sin reenviar**

> Comprobar el estado y lo que ven los jueces

- **Verifica:** [HU-PR-03](../03-historias-de-usuario/PR.md#hu-pr-03) CA-3 (por definir: editar sin reenviar).
- **Requisitos:** [RF-PR-05a](../02-requisitos/PR.md#rf-pr-05a), [RF-PR-05b](../02-requisitos/PR.md#rf-pr-05b)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con 3 integrantes y proyecto `submitted`. Evento abierto.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir el proyecto.
  2. Cambiar la solución y guardar sin presionar «Enviar».
  3. Anotar el estado que muestra la pantalla.
- **Resultado esperado:** Resultado por definir.
- **Automatizable con Playwright:** Todavía no

### CP-PR-012

**Proyecto enviado vuelve a `draft` si el equipo baja de 3**

> Comprobar la interacción con Equipos (regla 12) desde la vista del proyecto

- **Verifica:** [HU-EQ-03b](../03-historias-de-usuario/EQ.md#hu-eq-03b) CA-1 (camino feliz: baja de 3 vuelve a draft).
- **Requisitos:** [RF-EQ-09a](../02-requisitos/EQ.md#rf-eq-09a), [RF-EQ-09b](../02-requisitos/EQ.md#rf-eq-09b)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 3 integrantes (Ana, Beto y Eli) y proyecto `submitted`. Evento abierto.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Eli y presionar «Salí del equipo» en `/equipo`.
  2. Iniciar sesión como Ana y abrir `/proyecto`.
  3. Anotar el estado y el aviso que aparece.
- **Resultado esperado:** Proyecto en `draft` y aviso visible. Ver CP-EQ-018.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-013

**Cualquier miembro edita (no solo el lead)**

> Comprobar la regla 1 de Proyectos

- **Verifica:** [HU-PR-01](../03-historias-de-usuario/PR.md#hu-pr-01) CA-2 (camino feliz: otro miembro edita).
- **Requisitos:** [RF-PR-02](../02-requisitos/PR.md#rf-pr-02)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 3 integrantes (Ana lead, Beto y Eli) y proyecto en `draft`.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto (member).
  2. Abrir el proyecto, cambiar el problema a «Problema editado por Beto» y guardar.
  3. Recargar la página.
- **Resultado esperado:** El cambio se guarda y se sigue viendo después de recargar.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-014

**Editar el proyecto de otro equipo (solicitud directa)**

> Comprobar que solo miembros del equipo editan

- **Verifica:** [HU-PR-05](../03-historias-de-usuario/PR.md#hu-pr-05) CA-2 (seguridad: no edito el de otro).
- **Requisitos:** [RF-PR-07a](../02-requisitos/PR.md#rf-pr-07a), [RNF-PR-02](../02-requisitos/PR.md#rnf-pr-02)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Beta (de Dani) tiene un proyecto; se conoce su id. Beto es de Team Alfa.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Enviar directo al servidor la edición del proyecto de Team Beta (nombre «Hackeado»), cambiando el id por el de Team Beta.
  3. Enviar también el envío (`submit`) de ese proyecto.
  4. Como Dani, abrir el proyecto de Team Beta.
- **Resultado esperado:** Las dos solicitudes se rechazan y el proyecto de Team Beta no cambia (ni nombre ni estado).
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-015

**Un equipo no puede tener dos proyectos**

> Comprobar la unicidad del proyecto por equipo

- **Verifica:** [HU-PR-01](../03-historias-de-usuario/PR.md#hu-pr-01) CA-3 (límite: un solo proyecto).
- **Requisitos:** [RF-PR-01a](../02-requisitos/PR.md#rf-pr-01a), [RF-PR-01b](../02-requisitos/PR.md#rf-pr-01b), [RNF-PR-03](../02-requisitos/PR.md#rnf-pr-03)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional (concurrencia) · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa ya tiene un proyecto.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Enviar directo al servidor la creación de un proyecto nuevo para Team Alfa.
  3. Dejar Team Alfa sin proyecto y enviar dos creaciones a la vez (`Promise.all`).
  4. Contar los proyectos de Team Alfa.
- **Resultado esperado:** Solo existe un proyecto del equipo.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-016

**Video: solo link, no subida**

> Comprobar que no se pueden subir videos

- **Verifica:** [HU-PR-04](../03-historias-de-usuario/PR.md#hu-pr-04) CA-1 (camino feliz: link de video se guarda); [HU-PR-04](../03-historias-de-usuario/PR.md#hu-pr-04) CA-2 (seguridad: no hay forma de subir video).
- **Requisitos:** [RF-PR-06](../02-requisitos/PR.md#rf-pr-06)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Proyecto en borrador.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Guardar un link de YouTube, otro de Loom y otro de Drive.
  3. Intentar subir un archivo de video.
- **Resultado esperado:** Los links se guardan; la subida no existe o se rechaza.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-017

**Contenido con código en los textos del proyecto**

> Comprobar que el texto no ejecuta código para quien lo lee

- **Verifica:** [HU-PR-04](../03-historias-de-usuario/PR.md#hu-pr-04) CA-3 (seguridad: link con código).
- **Requisitos:** [RNF-PR-06](../02-requisitos/PR.md#rnf-pr-06)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con proyecto en `draft`.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Laura (`laura@ejemplo.com`, jueza asignada al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y escribir `<script>alert(1)</script>` en problema y solución. Guardar y recargar.
  2. Enviar el proyecto (si el equipo tiene 3).
  3. Iniciar sesión como Laura y abrir el proyecto en `/jueces/[id]`.
- **Resultado esperado:** Se ve como texto, sin ventana emergente. Práctica de QA no escrita en el plan.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-018

**`/proyecto` en celular y con teclado**

> Comprobar responsive y accesibilidad

- **Verifica:** ningún CA en particular: es un requisito de calidad que aplica a todas las HU del área (ver «Requisitos que cubre»).
- **Requisitos:** [RNF-PR-04](../02-requisitos/PR.md#rnf-pr-04), [RNF-PR-05](../02-requisitos/PR.md#rnf-pr-05)
- **Técnica:** Basado en experiencia y error · **Tipo:** Accesibilidad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Miembro de un equipo.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Revisar a 360 px.
  3. Completar el formulario solo con teclado.
  4. Revisar el contraste de textos y botones con una herramienta de contraste (por ejemplo, la de las herramientas del navegador, F12) y anotar lo que no llegue a AA.
- **Resultado esperado:** Usable y con etiqueta en cada campo. Qué cuenta como «AA cumplido» (herramienta y lector de pantalla) está por definir.
- **Automatizable con Playwright:** Parcial

### CP-PR-019

**Guardar todos los campos del proyecto**

> Comprobar que cada campo del proyecto se guarda y se muestra

- **Verifica:** [HU-PR-01](../03-historias-de-usuario/PR.md#hu-pr-01) CA-2 (camino feliz: otro miembro edita).
- **Requisitos:** [RF-PR-03](../02-requisitos/PR.md#rf-pr-03)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Miembro de un equipo con borrador.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Completar `name`, `problem`, `solution`, `repo_url`, `demo_url`, `video_url` y `slides_url` con valores válidos.
  3. Guardar y recargar.
- **Resultado esperado:** Los 7 campos quedan guardados y visibles. Validación de cada URL (Uniform Resource Locator, dirección web) sin definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-PR-020

**Link de repositorio de un dominio distinto de GitHub**

> Cubrir HU-PR-04 CA-4.

- **Verifica:** [HU-PR-04](../03-historias-de-usuario/PR.md#hu-pr-04) CA-4 (por definir: otro dominio).
- **Requisitos:** [RF-PR-03](../02-requisitos/PR.md#rf-pr-03), [RF-PR-06](../02-requisitos/PR.md#rf-pr-06), [RNF-PR-06](../02-requisitos/PR.md#rnf-pr-06)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con proyecto en `draft`.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto y abrir el proyecto de Team Alfa.
  2. Escribir en el link del repositorio `https://gitlab.com/ejemplo/alfa` y guardar.
  3. Anotar si se guarda o el mensaje.
- **Resultado esperado:** Anotar si el link de GitLab se guarda o se rechaza; lo correcto está por definir.
- **Automatizable con Playwright:** Todavía no

### CP-PR-021

**Cada participante ve solo el proyecto de su equipo**

> Cubrir HU-PR-05 CA-1.

- **Verifica:** [HU-PR-05](../03-historias-de-usuario/PR.md#hu-pr-05) CA-1 (camino feliz: veo solo el mío).
- **Requisitos:** [RF-PR-07a](../02-requisitos/PR.md#rf-pr-07a), [RNF-PR-02](../02-requisitos/PR.md#rnf-pr-02)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa y Team Beta tienen proyecto.
- **Datos de prueba:** Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Dani (Team Beta).
  2. Abrir `/proyecto` y anotar qué proyecto aparece.
- **Resultado esperado:** Dani ve solo el proyecto de Team Beta.
- **Automatizable con Playwright:** Sí, cuando exista
