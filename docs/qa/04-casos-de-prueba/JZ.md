# Casos de prueba · JZ · Jueces y calificación

[Volver al índice de casos de prueba](README.md)

Cada caso describe lo que **se espera**: precondiciones, datos, pasos y resultado esperado. Lo que realmente se ejecutó está en [`tests/e2e/`](../../../tests/e2e/README.md) y sus resultados en [08 · Reportes y evaluaciones](../08-reportes-y-evaluaciones/README.md).

## Resumen

| ID                      | Caso                                                    | Tipo                     | Prioridad |
| ----------------------- | ------------------------------------------------------- | ------------------------ | --------- |
| [CP-JZ-001](#cp-jz-001) | El juez ve solo proyectos enviados                      | Funcional                | [MEDIA]   |
| [CP-JZ-002](#cp-jz-002) | Detalle de un borrador por solicitud directa            | Seguridad                | [ALTA]    |
| [CP-JZ-003](#cp-jz-003) | Juez sin asignación del evento                          | Funcional                | [ALTA]    |
| [CP-JZ-004](#cp-jz-004) | El juez es solo lectura                                 | Seguridad                | [MEDIA]   |
| [CP-JZ-005](#cp-jz-005) | Calificar un proyecto con notas válidas                 | Funcional                | [ALTA]    |
| [CP-JZ-006](#cp-jz-006) | Límites de la nota: 0, 1, 5 y 6                         | Funcional                | [MEDIA]   |
| [CP-JZ-007](#cp-jz-007) | Calificación parcial y comentario                       | Funcional                | [MEDIA]   |
| [CP-JZ-008](#cp-jz-008) | Cambiar una nota antes del cierre de la calificación    | Funcional                | [MEDIA]   |
| [CP-JZ-009](#cp-jz-009) | Después de cerrar la calificación no se cambia          | Negativo                 | [MEDIA]   |
| [CP-JZ-010](#cp-jz-010) | Un juez no ve las notas de otro                         | Seguridad                | [ALTA]    |
| [CP-JZ-011](#cp-jz-011) | Los participantes nunca ven notas                       | Seguridad                | [ALTA]    |
| [CP-JZ-012](#cp-jz-012) | El promedio coincide con un cálculo manual              | Funcional                | [ALTA]    |
| [CP-JZ-013](#cp-jz-013) | Indicador de calificados y faltantes                    | Funcional                | [BAJA]    |
| [CP-JZ-014](#cp-jz-014) | Un proyecto vuelve a `draft` después de tener notas     | Funcional                | [MEDIA]   |
| [CP-JZ-015](#cp-jz-015) | Dos solicitudes simultáneas para la misma nota          | Funcional (concurrencia) | [ALTA]    |
| [CP-JZ-016](#cp-jz-016) | Los 5 criterios oficiales están cargados                | Rendimiento              | [ALTA]    |
| [CP-JZ-017](#cp-jz-017) | Calificar en celular y con teclado                      | Accesibilidad            | [MEDIA]   |
| [CP-JZ-018](#cp-jz-018) | Una jueza no puede cambiar la nota de otro juez         | Seguridad                | [ALTA]    |
| [CP-JZ-019](#cp-jz-019) | Promedio cuando un juez calificó solo algunos criterios | Funcional                | [MEDIA]   |

## Casos

### CP-JZ-001

**El juez ve solo proyectos enviados**

> Comprobar que los borradores no aparecen

- **Verifica:** [HU-JZ-01](../03-historias-de-usuario/JZ.md#hu-jz-01) CA-1 (camino feliz: solo submitted).
- **Requisitos:** [RF-JZ-01a](../02-requisitos/JZ.md#rf-jz-01a), [RF-JZ-01b](../02-requisitos/JZ.md#rf-jz-01b), [RF-JZ-10](../02-requisitos/JZ.md#rf-jz-10)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa `submitted`; Team Beta en `draft`.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura.
  2. Abrir `/jueces` y anotar los proyectos de la lista.
- **Resultado esperado:** Solo aparece el `submitted`.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-002

**Detalle de un borrador por solicitud directa**

> Comprobar que el servidor no entrega proyectos que el juez no debe ver

- **Verifica:** [HU-GA-02](../03-historias-de-usuario/GA.md#hu-ga-02) CA-3 (seguridad: un borrador por id tampoco).
- **Requisitos:** [RF-JZ-01a](../02-requisitos/JZ.md#rf-jz-01a), [RF-JZ-01b](../02-requisitos/JZ.md#rf-jz-01b), [RNF-JZ-01](../02-requisitos/JZ.md#rnf-jz-01), [RF-GA-01b](../02-requisitos/GA.md#rf-ga-01b)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Laura es jueza asignada. Team Beta tiene un proyecto en `draft` (no enviado); se conoce su id.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento); Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura.
  2. Abrir `/jueces/[id del proyecto de Team Beta]`.
  3. Pedir los datos del mismo proyecto directo al servidor con la sesión de Laura.
- **Resultado esperado:** Laura no ve ningún dato del borrador; no aparece en su lista ni por id directo. El código de respuesta exacto está por definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-003

**Juez sin asignación del evento**

> Comprobar que solo se ven proyectos del evento asignado

- **Verifica:** [HU-JZ-01](../03-historias-de-usuario/JZ.md#hu-jz-01) CA-2 (error: sin asignación); [HU-GA-02](../03-historias-de-usuario/GA.md#hu-ga-02) CA-2 (por definir: juez sin asignación).
- **Requisitos:** [RF-JZ-01a](../02-requisitos/JZ.md#rf-jz-01a), [RF-JZ-01b](../02-requisitos/JZ.md#rf-jz-01b), [RF-JZ-09](../02-requisitos/JZ.md#rf-jz-09), [RF-GA-01b](../02-requisitos/GA.md#rf-ga-01b)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Juez sin `judge_assignments`; un segundo evento de prueba en el preview.
- **Datos de prueba:** Nora (`nora@ejemplo.com`, jueza sin asignación). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Nora (jueza sin asignación).
  2. Abrir `/jueces` y anotar la lista.
  3. Abrir `/proyectos` y anotar la lista.
- **Resultado esperado:** Nora no ve proyectos en `/jueces`. En `/proyectos` el plan se contradice («jueces ven todos» contra «solo el evento asignado»): anotar lo que pasa sin marcarlo como falla hasta que se responda.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-004

**El juez es solo lectura**

> Comprobar que nunca edita proyectos

- **Verifica:** [HU-JZ-01](../03-historias-de-usuario/JZ.md#hu-jz-01) CA-3 (seguridad: nunca edita).
- **Requisitos:** [RF-JZ-01a](../02-requisitos/JZ.md#rf-jz-01a), [RF-JZ-01b](../02-requisitos/JZ.md#rf-jz-01b)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Laura asignada. Proyecto de Team Alfa `submitted`.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura.
  2. Enviar directo al servidor la edición del proyecto de Team Alfa (nombre «Cambiado por jueza»).
  3. Enviar directo el cambio de estado a `draft`.
  4. Como Ana, abrir el proyecto.
- **Resultado esperado:** Rechazadas; el proyecto no cambia. Ningún dato cambia y la respuesta no muestra datos de otra persona.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-005

**Calificar un proyecto con notas válidas**

> Comprobar el flujo principal de calificación

- **Verifica:** [HU-JZ-02](../03-historias-de-usuario/JZ.md#hu-jz-02) CA-1 (camino feliz: 5 notas guardadas).
- **Requisitos:** [RF-JZ-03a](../02-requisitos/JZ.md#rf-jz-03a), [RF-JZ-03b](../02-requisitos/JZ.md#rf-jz-03b), [RF-JZ-05](../02-requisitos/JZ.md#rf-jz-05)
- **Técnica:** Casos de uso · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Laura asignada. Proyecto de Team Alfa `submitted`. Los 5 criterios cargados con el script de criterios (issue #22, ).
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura.
  2. Abrir `/jueces/[id del proyecto de Team Alfa]`.
  3. Poner 1, 2, 3, 4 y 5 en los 5 criterios (uno distinto en cada uno) y el comentario «Buen problema, falta demo».
  4. Guardar y recargar la página.
- **Resultado esperado:** Las 5 notas y el comentario quedan guardados.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-006

**Límites de la nota: 0, 1, 5 y 6**

> Comprobar el rango de 1 a 5

- **Verifica:** [HU-JZ-02](../03-historias-de-usuario/JZ.md#hu-jz-02) CA-2 (límite: 0, 6 y texto se rechazan).
- **Requisitos:** [RF-JZ-03a](../02-requisitos/JZ.md#rf-jz-03a), [RF-JZ-03b](../02-requisitos/JZ.md#rf-jz-03b), [RF-JZ-05](../02-requisitos/JZ.md#rf-jz-05)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Laura asignada. Proyecto de Team Alfa `submitted`.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura y abrir `/jueces/[id del proyecto de Team Alfa]`.
  2. En el criterio Impacto, guardar uno por uno: 0, 1, 5, 6, 3,5, vacío y «abc».
  3. Repetir los valores directo al servidor.
  4. Anotar cuáles se aceptan.
- **Resultado esperado:** 1 y 5 se aceptan; 0, 6 y texto se rechazan. 3,5 y vacío sin definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-007

**Calificación parcial y comentario**

> Comprobar qué pasa si faltan criterios o el comentario es largo

- **Verifica:** [HU-JZ-02](../03-historias-de-usuario/JZ.md#hu-jz-02) CA-3 (camino feliz: comentario opcional); [HU-JZ-02](../03-historias-de-usuario/JZ.md#hu-jz-02) CA-6 (por definir: nota 3,5).
- **Requisitos:** [RF-JZ-03a](../02-requisitos/JZ.md#rf-jz-03a), [RF-JZ-03b](../02-requisitos/JZ.md#rf-jz-03b)
- **Técnica:** Tabla de decisión · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Laura asignada. Proyecto de Team Alfa `submitted` sin notas de Laura.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura y abrir `/jueces/[id del proyecto de Team Alfa]`.
  2. Poner nota solo en Problema, Solución e Impacto y guardar.
  3. Guardar sin comentario.
  4. Guardar un comentario de 5000 caracteres.
  5. Anotar qué se aceptó en cada paso.
- **Resultado esperado:** Sin comentario se acepta. Parcial y largo máximo sin definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-008

**Cambiar una nota antes del cierre de la calificación**

> Comprobar que se actualiza sin duplicar

- **Verifica:** [HU-JZ-03](../03-historias-de-usuario/JZ.md#hu-jz-03) CA-1 (camino feliz: actualiza sin duplicar).
- **Requisitos:** [RF-JZ-04](../02-requisitos/JZ.md#rf-jz-04), [RF-JZ-05](../02-requisitos/JZ.md#rf-jz-05)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Laura ya puso Impacto = 3 al proyecto de Team Alfa. Calificación abierta.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura y abrir `/jueces/[id del proyecto de Team Alfa]`.
  2. Cambiar Impacto a 4 y guardar.
  3. En la base del preview, contar las filas de `scores` de Laura, ese proyecto y el criterio Impacto, y anotar `updated_at`.
- **Resultado esperado:** Una sola fila con el valor nuevo y `updated_at` posterior.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-009

**Después de cerrar la calificación no se cambia**

> Comprobar el bloqueo por el cierre de la calificación

- **Verifica:** [HU-JZ-03](../03-historias-de-usuario/JZ.md#hu-jz-03) CA-2 (por definir: calificación cerrada); [HU-AD-04](../03-historias-de-usuario/AD.md#hu-ad-04) CA-2 (por definir: después de cerrar no cambian).
- **Requisitos:** [RF-JZ-04](../02-requisitos/JZ.md#rf-jz-04)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Laura ya calificó el proyecto de Team Alfa. El Admin de prueba cerró la calificación.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura y abrir `/jueces/[id del proyecto de Team Alfa]`.
  2. Cambiar una nota y guardar.
  3. Enviar el mismo cambio directo al servidor.
- **Resultado esperado:** Los dos intentos (pantalla y solicitud directa) se rechazan y la nota de Laura queda con el valor que tenía antes del cierre. El mensaje y si la pantalla bloquea los campos los está por definir.
- **Automatizable con Playwright:** Todavía no

### CP-JZ-010

**Un juez no ve las notas de otro**

> Comprobar la privacidad entre jueces

- **Verifica:** [HU-JZ-04](../03-historias-de-usuario/JZ.md#hu-jz-04) CA-3 (seguridad: juez no ve notas ajenas).
- **Requisitos:** [RF-JZ-06a](../02-requisitos/JZ.md#rf-jz-06a), [RF-JZ-06b](../02-requisitos/JZ.md#rf-jz-06b), [RNF-JZ-02](../02-requisitos/JZ.md#rnf-jz-02)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Proyecto de Team Alfa `submitted`: Laura puso Impacto = 4 y Mario Impacto = 5.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento); Mario (`mario@ejemplo.com`, juez asignado al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura.
  2. Abrir `/jueces/[id del proyecto de Team Alfa]` y anotar las notas visibles.
  3. Pedir directo al servidor las notas de Mario para ese proyecto.
- **Resultado esperado:** Laura solo ve sus notas (Impacto 4); el 5 de Mario no aparece en la pantalla ni en ninguna respuesta.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-011

**Los participantes nunca ven notas**

> Comprobar que ni el propio equipo calificado ve notas

- **Verifica:** [HU-JZ-04](../03-historias-de-usuario/JZ.md#hu-jz-04) CA-1 (camino feliz: veo mi proyecto sin notas); [HU-JZ-04](../03-historias-de-usuario/JZ.md#hu-jz-04) CA-2 (seguridad: participante no ve notas).
- **Requisitos:** [RF-JZ-06a](../02-requisitos/JZ.md#rf-jz-06a), [RF-JZ-06b](../02-requisitos/JZ.md#rf-jz-06b), [RNF-JZ-02](../02-requisitos/JZ.md#rnf-jz-02)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Proyecto de Team Alfa `submitted` con notas de Laura y Mario.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Dani (`dani@ejemplo.com`, participante, lead de Team Beta); Laura (`laura@ejemplo.com`, jueza asignada al evento); Mario (`mario@ejemplo.com`, juez asignado al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto (Team Alfa) y recorrer `/proyecto`, `/proyectos` y `/proyectos/[id del proyecto de Team Alfa]`.
  2. Con la sesión de Beto, pedir directo al servidor las notas del proyecto.
  3. Repetir los pasos 1 y 2 como Dani (otro equipo).
- **Resultado esperado:** Ninguna nota ni comentario de jueces aparece en ninguna respuesta.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-012

**El promedio coincide con un cálculo manual**

> Comprobar promedios y conteo de jueces con datos conocidos

- **Verifica:** [HU-JZ-05](../03-historias-de-usuario/JZ.md#hu-jz-05) CA-1 (camino feliz: promedio igual al cálculo).
- **Requisitos:** [RF-JZ-07](../02-requisitos/JZ.md#rf-jz-07)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Proyecto de Team Alfa `submitted` con notas de Laura (3, 4, 5, 4, 3) y de Mario (5, 4, 3, 4, 5) en los 5 criterios.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Laura (`laura@ejemplo.com`, jueza asignada al evento); Mario (`mario@ejemplo.com`, juez asignado al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Calcular a mano el promedio por criterio (4, 4, 4, 4, 4) y el del proyecto (4).
  2. Iniciar sesión en `/login` como Admin de prueba y abrir `/admin/proyectos`.
  3. Comparar con el cálculo a mano.
- **Resultado esperado:** Coincide por criterio y por proyecto (4) y muestra «2 jueces». Cuántos decimales y cómo redondear está por definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-013

**Indicador de calificados y faltantes**

> Comprobar la lista del juez

- **Verifica:** [HU-JZ-01](../03-historias-de-usuario/JZ.md#hu-jz-01) CA-4 (camino feliz: indicador de avance).
- **Requisitos:** [RF-JZ-02](../02-requisitos/JZ.md#rf-jz-02)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [BAJA]
- **Precondiciones:** Laura asignada. Tres proyectos `submitted`; Laura calificó solo el de Team Alfa.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura.
  2. Abrir `/jueces` y anotar qué marca tiene cada proyecto (calificado o pendiente).
- **Resultado esperado:** Cada proyecto muestra si ya fue calificado o falta.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-014

**Un proyecto vuelve a `draft` después de tener notas**

> Comprobar qué pasa con las notas y con la lista del juez

- **Verifica:** [HU-CI-04](../03-historias-de-usuario/CI.md#hu-ci-04) CA-3 (por definir: vuelve a draft con notas).
- **Requisitos:** [RF-JZ-10](../02-requisitos/JZ.md#rf-jz-10)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con 3 integrantes (Ana, Beto y Eli) y proyecto `submitted` con notas de Laura. Evento abierto.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Admin de prueba (`admin@ejemplo.com`, admin); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Eli y presionar «Salí del equipo» (el proyecto baja a `draft`).
  2. Iniciar sesión como Laura y revisar `/jueces`.
  3. Como Admin de prueba, revisar `/admin/proyectos` (promedio) y en la base las filas de `scores` de ese proyecto.
- **Resultado esperado:** Resultado por definir.
- **Automatizable con Playwright:** Todavía no

### CP-JZ-015

**Dos solicitudes simultáneas para la misma nota**

> Comprobar la unicidad por proyecto, juez y criterio

- **Verifica:** [HU-JZ-02](../03-historias-de-usuario/JZ.md#hu-jz-02) CA-5 (límite: doble clic no duplica).
- **Requisitos:** [RF-JZ-05](../02-requisitos/JZ.md#rf-jz-05), [RNF-JZ-03](../02-requisitos/JZ.md#rnf-jz-03)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional (concurrencia) · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Laura es jueza asignada. Proyecto de Team Alfa `submitted` sin notas de Laura.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura y abrir dos pestañas, las dos con `/jueces/[id del proyecto de Team Alfa]`.
  2. Poner Impacto = 3 en una pestaña e Impacto = 5 en la otra.
  3. Guardar en las dos al mismo tiempo (en Playwright: dos solicitudes con `Promise.all`).
  4. Recargar y anotar la nota de Impacto. Como Admin de prueba, contar las notas de Laura para ese proyecto y ese criterio.
- **Resultado esperado:** Queda una sola nota de Laura para Impacto en ese proyecto (3 o 5, la última que se guardó), nunca dos.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-016

**Los 5 criterios oficiales están cargados**

> Comprobar los nombres exactos y que el script se puede repetir

- **Verifica:** [HU-JZ-02](../03-historias-de-usuario/JZ.md#hu-jz-02) CA-4 (camino feliz: criterios oficiales).
- **Requisitos:** [RF-JZ-08a](../02-requisitos/JZ.md#rf-jz-08a), [RF-JZ-08b](../02-requisitos/JZ.md#rf-jz-08b)
- **Técnica:** Partición de equivalencia · **Tipo:** Rendimiento · **Nivel:** Script (terminal).
- **Prioridad:** [ALTA]
- **Precondiciones:** Preview con el script de criterios.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. En la terminal del preview, ejecutar dos veces seguidas el script de criterios (issue #22; todavía, el nombre del comando se confirma cuando exista).
  2. Listar en la base los `criteria` del evento.
  3. Contar los criterios y revisar que no estén repetidos.
- **Resultado esperado:** Exactamente 5: Problema, Solución, Ejecución técnica, Impacto y Presentación, sin duplicados.
- **Automatizable con Playwright:** No

### CP-JZ-017

**Calificar en celular y con teclado**

> Comprobar responsive y accesibilidad de `/jueces`

- **Verifica:** ningún CA en particular: es un requisito de calidad que aplica a todas las HU del área (ver «Requisitos que cubre»).
- **Requisitos:** [RNF-JZ-04](../02-requisitos/JZ.md#rnf-jz-04)
- **Técnica:** Basado en experiencia y error · **Tipo:** Accesibilidad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Juez asignado.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura.
  2. Revisar a 360 px.
  3. Calificar solo con teclado.
  4. Revisar el contraste de textos y botones con una herramienta de contraste (por ejemplo, la de las herramientas del navegador, F12) y anotar lo que no llegue a AA.
- **Resultado esperado:** Usable; cada campo con etiqueta. Qué cuenta como «AA cumplido» (herramienta y lector de pantalla) está por definir.
- **Automatizable con Playwright:** Parcial

### CP-JZ-018

**Una jueza no puede cambiar la nota de otro juez**

> Cubrir HU-JZ-03 CA-3.

- **Verifica:** [HU-JZ-03](../03-historias-de-usuario/JZ.md#hu-jz-03) CA-3 (seguridad: no cambio notas ajenas).
- **Requisitos:** [RF-JZ-04](../02-requisitos/JZ.md#rf-jz-04), [RF-JZ-05](../02-requisitos/JZ.md#rf-jz-05)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Proyecto de Team Alfa `submitted`. Mario ya le puso Impacto = 5. Se conoce el id de esa nota o de Mario.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento); Mario (`mario@ejemplo.com`, juez asignado al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura.
  2. Enviar directo al servidor, con la sesión de Laura, el guardado de la nota de Impacto = 1 usando el id de Mario.
  3. Iniciar sesión como Mario y abrir `/jueces/[id del proyecto de Team Alfa]`.
- **Resultado esperado:** La solicitud se rechaza y Mario sigue viendo su Impacto = 5.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-JZ-019

**Promedio cuando un juez calificó solo algunos criterios**

> Cubrir HU-JZ-05 CA-3.

- **Verifica:** [HU-JZ-05](../03-historias-de-usuario/JZ.md#hu-jz-05) CA-3 (por definir: juez que calificó a medias).
- **Requisitos:** [RF-AD-07a](../02-requisitos/AD.md#rf-ad-07a), [RF-JZ-07](../02-requisitos/JZ.md#rf-jz-07)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Proyecto de Team Alfa `submitted`. Laura calificó todos los criterios; Mario solo Impacto.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Laura (`laura@ejemplo.com`, jueza asignada al evento); Mario (`mario@ejemplo.com`, juez asignado al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Abrir `/admin/proyectos` y anotar el promedio de Team Alfa y la cantidad de jueces.
- **Resultado esperado:** Anotar cómo cuenta el promedio la nota que falta de Mario; lo correcto está por definir.
- **Automatizable con Playwright:** Todavía no
