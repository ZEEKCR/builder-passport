# Casos de prueba · EQ · Equipos

[Volver al índice de casos de prueba](README.md)

Cada caso describe lo que **se espera**: precondiciones, datos, pasos y resultado esperado. Lo que realmente se ejecutó está en [`tests/e2e/`](../../../tests/e2e/README.md) y sus resultados en [08 · Reportes y evaluaciones](../08-reportes-y-evaluaciones/README.md).

## Resumen

| ID                      | Caso                                                            | Tipo                     | Prioridad |
| ----------------------- | --------------------------------------------------------------- | ------------------------ | --------- |
| [CP-EQ-001](#cp-eq-001) | Crear equipo                                                    | Funcional                | [MEDIA]   |
| [CP-EQ-002](#cp-eq-002) | Crear equipo estando ya en uno                                  | Negativo                 | [BAJA]    |
| [CP-EQ-003](#cp-eq-003) | El código tiene 8 caracteres y es único                         | Seguridad                | [ALTA]    |
| [CP-EQ-004](#cp-eq-004) | Unirse con código válido                                        | Funcional                | [ALTA]    |
| [CP-EQ-005](#cp-eq-005) | Unirse con el link `/equipo/unirse/[código]`                    | Funcional                | [MEDIA]   |
| [CP-EQ-006](#cp-eq-006) | Código inexistente o con largo incorrecto                       | Negativo                 | [MEDIA]   |
| [CP-EQ-007](#cp-eq-007) | No se puede estar en dos equipos                                | Negativo                 | [MEDIA]   |
| [CP-EQ-008](#cp-eq-008) | Equipo lleno: el séptimo no entra                               | Funcional                | [MEDIA]   |
| [CP-EQ-009](#cp-eq-009) | Equipo de 5: el sexto sí entra                                  | Funcional                | [BAJA]    |
| [CP-EQ-010](#cp-eq-010) | Dos personas toman el último cupo a la vez                      | Funcional (concurrencia) | [ALTA]    |
| [CP-EQ-011](#cp-eq-011) | Salir siendo `member`                                           | Funcional                | [MEDIA]   |
| [CP-EQ-012](#cp-eq-012) | Salir siendo `lead`: el rol pasa al más antiguo                 | Funcional                | [BAJA]    |
| [CP-EQ-013](#cp-eq-013) | Sale la última persona: equipo archivado                        | Funcional                | [BAJA]    |
| [CP-EQ-014](#cp-eq-014) | El lead regenera el código                                      | Funcional                | [MEDIA]   |
| [CP-EQ-015](#cp-eq-015) | Solo el lead saca miembros y regenera código                    | Seguridad                | [ALTA]    |
| [CP-EQ-016](#cp-eq-016) | El lead saca a un miembro                                       | Funcional                | [BAJA]    |
| [CP-EQ-017](#cp-eq-017) | Juez y admin no crean ni se unen a equipos                      | Seguridad                | [MEDIA]   |
| [CP-EQ-018](#cp-eq-018) | Un equipo con proyecto enviado baja de 3                        | Funcional                | [ALTA]    |
| [CP-EQ-019](#cp-eq-019) | Un equipo de 2 existe pero no entrega                           | Funcional                | [MEDIA]   |
| [CP-EQ-020](#cp-eq-020) | `/buscar-equipo` lista solo a quienes buscan                    | Funcional                | [MEDIA]   |
| [CP-EQ-021](#cp-eq-021) | Quién ve `/buscar-equipo`                                       | Seguridad                | [ALTA]    |
| [CP-EQ-022](#cp-eq-022) | Solicitudes directas sin sesión o sin permiso                   | Seguridad                | [BAJA]    |
| [CP-EQ-023](#cp-eq-023) | Indicador de miembros faltantes                                 | Funcional                | [MEDIA]   |
| [CP-EQ-024](#cp-eq-024) | Equipos en celular y con teclado                                | Accesibilidad            | [MEDIA]   |
| [CP-EQ-025](#cp-eq-025) | El lead intenta sacarse a sí mismo                              | Usabilidad (textos)      | [MEDIA]   |
| [CP-EQ-026](#cp-eq-026) | El código vale en minúsculas y con espacios                     | Funcional                | [ALTA]    |
| [CP-EQ-027](#cp-eq-027) | Proyecto enviado: si el equipo baja de 4 a 3, sigue enviado     | Funcional (límite)       | [ALTA]    |
| [CP-EQ-028](#cp-eq-028) | El equipo vuelve a 3 después de bajar a 2: estado del proyecto  | Funcional                | [MEDIA]   |
| [CP-EQ-029](#cp-eq-029) | Regenerar el código después del cierre                          | Funcional                | [MEDIA]   |
| [CP-EQ-030](#cp-eq-030) | La persona que el lead sacó vuelve a entrar con el mismo código | Funcional                | [MEDIA]   |
| [CP-EQ-031](#cp-eq-031) | Filtro de habilidades sin tilde ni mayúsculas («diseno»)        | Funcional                | [MEDIA]   |
| [CP-EQ-032](#cp-eq-032) | `/equipo` sin equipo ofrece crear o unirme                      | Funcional                | [MEDIA]   |

## Casos

### CP-EQ-001

**Crear equipo**

> Comprobar que quien crea queda como `lead` con código de 8 caracteres

- **Verifica:** [HU-EQ-01](../03-historias-de-usuario/EQ.md#hu-eq-01) CA-1 (camino feliz: quedo como lead con código de 8); [HU-EQ-01](../03-historias-de-usuario/EQ.md#hu-eq-01) CA-4 (límite: nombre de 2 y de 3 caracteres).
- **Requisitos:** [RF-EQ-01a](../02-requisitos/EQ.md#rf-eq-01a), [RF-EQ-01b](../02-requisitos/EQ.md#rf-eq-01b)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Carla sin equipo. Evento abierto.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Carla y abrir `/equipo`.
  2. Crear el equipo con nombre «Team Carla» y descripción «Equipo de prueba».
  3. Anotar el mensaje, el rol de Carla y el código que aparece.
- **Resultado esperado:** Equipo creado; el creador es `lead`; `invite_code` de 8 caracteres.
- **Automatizable con Playwright:** Sí

### CP-EQ-002

**Crear equipo estando ya en uno**

> Comprobar "un equipo por evento" al crear

- **Verifica:** [HU-EQ-01](../03-historias-de-usuario/EQ.md#hu-eq-01) CA-2 (error: ya tengo equipo).
- **Requisitos:** [RF-EQ-03](../02-requisitos/EQ.md#rf-eq-03), [RNF-EQ-01](../02-requisitos/EQ.md#rnf-eq-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [BAJA]
- **Precondiciones:** Participante que ya es miembro de un equipo.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Intentar crear otro equipo desde la pantalla.
  3. Enviar la creación directo al servidor.
- **Resultado esperado:** Rechazado; solo existe un registro en `team_members` para esa persona.
- **Automatizable con Playwright:** Sí

### CP-EQ-003

**El código tiene 8 caracteres y es único**

> Comprobar el formato del código en varios equipos

- **Verifica:** [HU-EQ-01](../03-historias-de-usuario/EQ.md#hu-eq-01) CA-1 (camino feliz: quedo como lead con código de 8).
- **Requisitos:** [RF-EQ-01a](../02-requisitos/EQ.md#rf-eq-01a), [RF-EQ-01b](../02-requisitos/EQ.md#rf-eq-01b)
- **Técnica:** Valores límite · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Evento abierto. Ana sin equipo al empezar.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana, crear el equipo «Prueba 01» y anotar el código.
  2. Salir del equipo y repetir hasta crear 10 equipos («Prueba 01» a «Prueba 10»).
  3. Comparar los 10 códigos: largo y repetidos, y revisar que no tengan 0, 1, I ni O.
- **Resultado esperado:** Los 10 códigos tienen 8 caracteres, no se repiten y no usan 0, 1, I ni O.
- **Automatizable con Playwright:** Sí

### CP-EQ-004

**Unirse con código válido**

> Comprobar el alta como `member`

- **Verifica:** [HU-EQ-02](../03-historias-de-usuario/EQ.md#hu-eq-02) CA-1 (camino feliz: código válido me une).
- **Requisitos:** [RF-EQ-02](../02-requisitos/EQ.md#rf-eq-02)
- **Técnica:** Casos de uso · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 3 integrantes (Ana, Beto y Eli). Carla sin equipo. Se conoce el código de Team Alfa.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Carla.
  2. Abrir `/equipo`, escribir el código en «Código de invitación» y presionar «Unirme».
  3. Anotar el mensaje y el rol que aparece.
- **Resultado esperado:** Queda como `member` y el equipo pasa a 4.
- **Automatizable con Playwright:** Sí

### CP-EQ-005

**Unirse con el link `/equipo/unirse/[código]`**

> Comprobar el flujo por link, con y sin sesión

- **Verifica:** [HU-EQ-02](../03-historias-de-usuario/EQ.md#hu-eq-02) CA-1 (camino feliz: código válido me une); [HU-EQ-02](../03-historias-de-usuario/EQ.md#hu-eq-02) CA-7 (por definir: link sin sesión).
- **Requisitos:** [RF-EQ-02](../02-requisitos/EQ.md#rf-eq-02)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con cupo. Carla sin equipo.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo); visitante sin sesión (ventana de incógnito). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Carla y abrir `/equipo/unirse/[código de Team Alfa]`.
  2. Presionar «Unirme» y anotar el resultado.
  3. Volver a dejar a Carla sin equipo. En una ventana de incógnito (sin sesión), abrir el mismo link y anotar a dónde lleva.
- **Resultado esperado:** Con sesión se une. Sin sesión: redirige a inicio de sesión y el resultado final sin definir.
- **Automatizable con Playwright:** Sí

### CP-EQ-006

**Código inexistente o con largo incorrecto**

> Comprobar que un código malo no une a nadie

- **Verifica:** [HU-EQ-02](../03-historias-de-usuario/EQ.md#hu-eq-02) CA-4 (error: código inválido).
- **Requisitos:** [RF-EQ-02](../02-requisitos/EQ.md#rf-eq-02)
- **Técnica:** Valores límite · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Carla sin equipo.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Carla y abrir `/equipo`.
  2. Escribir `ZZZZ9999` (8 caracteres, no existe; ver Datos de prueba compartidos) y presionar «Unirme».
  3. Repetir con `ZZZ9999` (7) y `ZZZZZ9999` (9), en pantalla y directo al servidor.
- **Resultado esperado:** Todos se rechazan con «El código de invitación no es válido.» y Carla sigue sin equipo. Hoy el campo no deja escribir más de 8 caracteres (`maxLength` 8 en `team-forms.tsx`), así que el de 9 solo se puede probar directo al servidor.
- **Automatizable con Playwright:** Sí

### CP-EQ-007

**No se puede estar en dos equipos**

> Comprobar que quien ya está en un equipo no se une a otro

- **Verifica:** [HU-EQ-02](../03-historias-de-usuario/EQ.md#hu-eq-02) CA-3 (error: ya estoy en otro equipo).
- **Requisitos:** [RF-EQ-03](../02-requisitos/EQ.md#rf-eq-03), [RNF-EQ-01](../02-requisitos/EQ.md#rnf-eq-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Ana en Team Alfa. Se conoce el código de Team Beta (de Dani).
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/equipo`, escribir el código de Team Beta y presionar «Unirme».
  3. Enviar la misma unión directo al servidor.
- **Resultado esperado:** Las dos se rechazan con «Ya estás en un equipo de este evento.» y Ana sigue solo en Team Alfa.
- **Automatizable con Playwright:** Sí

### CP-EQ-008

**Equipo lleno: el séptimo no entra**

> Comprobar el máximo de 6

- **Verifica:** [HU-EQ-02](../03-historias-de-usuario/EQ.md#hu-eq-02) CA-2 (límite: equipo con 6 rechaza).
- **Requisitos:** [RF-EQ-04](../02-requisitos/EQ.md#rf-eq-04), [RNF-EQ-01](../02-requisitos/EQ.md#rnf-eq-01)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con 6 integrantes: Ana, Beto, Eli, Fer, Gabi y Hugo (ver Datos de prueba compartidos). Carla sin equipo. Evento abierto.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana. En `/equipo`, anotar el código de invitación de Team Alfa.
  2. Iniciar sesión en `/login` como Carla.
  3. Abrir `/equipo`, escribir el código en «Código de invitación» y presionar «Unirme».
  4. Enviar la misma unión directo al servidor con la sesión de Carla.
  5. Como Ana, recargar `/equipo` y contar los integrantes.
- **Resultado esperado:** Carla ve «El equipo ya tiene 6 miembros.» en los dos intentos, sigue sin equipo y Team Alfa sigue con 6.
- **Automatizable con Playwright:** Sí

### CP-EQ-009

**Equipo de 5: el sexto sí entra**

> Comprobar que el límite se respeta justo antes

- **Verifica:** [HU-EQ-02](../03-historias-de-usuario/EQ.md#hu-eq-02) CA-2 (límite: equipo con 6 rechaza).
- **Requisitos:** [RF-EQ-04](../02-requisitos/EQ.md#rf-eq-04)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [BAJA]
- **Precondiciones:** Team Alfa con 5 integrantes (Ana, Beto, Eli, Fer y Gabi). Carla sin equipo.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Carla.
  2. En `/equipo`, escribir el código de Team Alfa y presionar «Unirme».
  3. Como Ana, contar los integrantes.
- **Resultado esperado:** Entra; el equipo queda con 6.
- **Automatizable con Playwright:** Sí

### CP-EQ-010

**Dos personas toman el último cupo a la vez**

> Comprobar que el máximo de 6 resiste solicitudes simultáneas

- **Verifica:** [HU-EQ-02](../03-historias-de-usuario/EQ.md#hu-eq-02) CA-6 (seguridad: dos a la vez por el último lugar).
- **Requisitos:** [RF-EQ-04](../02-requisitos/EQ.md#rf-eq-04), [RNF-EQ-02](../02-requisitos/EQ.md#rnf-eq-02)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional (concurrencia) · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 5 integrantes (Ana, Beto, Eli, Fer y Gabi). Carla y Hugo sin equipo, cada uno con sesión en su propio navegador o contexto de Playwright.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Anotar el código de invitación de Team Alfa (como Ana, en `/equipo`).
  2. Preparar en el navegador de Carla y en el de Hugo el código en «Código de invitación».
  3. Presionar «Unirme» en los dos al mismo tiempo (en Playwright: `Promise.all`). Repetir la prueba 10 veces, volviendo a dejar el equipo en 5.
  4. Como Ana, contar los integrantes después de cada intento.
- **Resultado esperado:** En cada intento entra solo una persona; la otra ve «El equipo ya tiene 6 miembros.» y el equipo nunca pasa de 6.
- **Automatizable con Playwright:** Sí

### CP-EQ-011

**Salir siendo `member`**

> Comprobar la salida simple

- **Verifica:** [HU-EQ-03a](../03-historias-de-usuario/EQ.md#hu-eq-03a) CA-1 (camino feliz: miembro sale).
- **Requisitos:** [RF-EQ-06a](../02-requisitos/EQ.md#rf-eq-06a), [RF-EQ-06b](../02-requisitos/EQ.md#rf-eq-06b), [RF-EQ-06c](../02-requisitos/EQ.md#rf-eq-06c)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con 4 integrantes (Ana lead, Beto, Eli y Fer).
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto y abrir `/equipo`.
  2. Presionar «Salí del equipo» y confirmar.
  3. Anotar lo que muestra `/equipo` ahora.
- **Resultado esperado:** Ya no está en `team_members`; el equipo queda con 3; puede crear o unirse a otro.
- **Automatizable con Playwright:** Sí

### CP-EQ-012

**Salir siendo `lead`: el rol pasa al más antiguo**

> Comprobar el traspaso de lead

- **Verifica:** [HU-EQ-03a](../03-historias-de-usuario/EQ.md#hu-eq-03a) CA-2 (camino feliz: sale el lead).
- **Requisitos:** [RF-EQ-06a](../02-requisitos/EQ.md#rf-eq-06a), [RF-EQ-06b](../02-requisitos/EQ.md#rf-eq-06b), [RF-EQ-06c](../02-requisitos/EQ.md#rf-eq-06c)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [BAJA]
- **Precondiciones:** Team Alfa con Ana (lead) y, en este orden de llegada, Beto, Eli y Fer (`joined_at` distintos).
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y presionar «Salí del equipo».
  2. Iniciar sesión como Beto y abrir `/equipo`: anotar si aparece como lead.
  3. Revisar en la base `team_members.role` de los tres.
- **Resultado esperado:** El miembro con menor `joined_at` queda como `lead`. Empate sin definir.
- **Automatizable con Playwright:** Sí

### CP-EQ-013

**Sale la última persona: equipo archivado**

> Comprobar el archivo del equipo

- **Verifica:** [HU-EQ-03a](../03-historias-de-usuario/EQ.md#hu-eq-03a) CA-3 (límite: última persona).
- **Requisitos:** [RF-EQ-06a](../02-requisitos/EQ.md#rf-eq-06a), [RF-EQ-06b](../02-requisitos/EQ.md#rf-eq-06b), [RF-EQ-06c](../02-requisitos/EQ.md#rf-eq-06c)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [BAJA]
- **Precondiciones:** Team Beta con 1 integrante (Dani). Se conoce su código.
- **Datos de prueba:** Dani (`dani@ejemplo.com`, participante, lead de Team Beta); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Dani, abrir `/equipo` y presionar «Salí del equipo».
  2. Como Carla, intentar unirse con el código de Team Beta.
- **Resultado esperado:** `archived_at` con fecha; el equipo no se puede usar para unirse.
- **Automatizable con Playwright:** Sí

### CP-EQ-014

**El lead regenera el código**

> Comprobar que el código anterior deja de servir

- **Verifica:** [HU-EQ-04a](../03-historias-de-usuario/EQ.md#hu-eq-04a) CA-1 (camino feliz: código nuevo, viejo inválido).
- **Requisitos:** [RF-EQ-07a](../02-requisitos/EQ.md#rf-eq-07a)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con cupo. Carla sin equipo.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana, abrir `/equipo` y anotar el código actual (código viejo).
  2. Presionar el botón para regenerar y anotar el código nuevo.
  3. Iniciar sesión como Carla e intentar unirse con el código viejo.
  4. Intentar con el código nuevo.
- **Resultado esperado:** El viejo se rechaza y el nuevo funciona.
- **Automatizable con Playwright:** Sí

### CP-EQ-015

**Solo el lead saca miembros y regenera código**

> Comprobar los permisos del lead frente a un `member`

- **Verifica:** [HU-EQ-04a](../03-historias-de-usuario/EQ.md#hu-eq-04a) CA-2 (seguridad: un member no regenera); [HU-EQ-04b](../03-historias-de-usuario/EQ.md#hu-eq-04b) CA-3 (seguridad: member no saca).
- **Requisitos:** [RF-EQ-07a](../02-requisitos/EQ.md#rf-eq-07a), [RF-EQ-07b](../02-requisitos/EQ.md#rf-eq-07b), [RNF-EQ-01](../02-requisitos/EQ.md#rnf-eq-01)
- **Técnica:** Tabla de decisión · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con Ana (lead), Beto y Eli. Dani es lead de Team Beta. Se conocen los id de Eli y de Team Alfa.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Dani (`dani@ejemplo.com`, participante, lead de Team Beta); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto (member) y abrir `/equipo`: anotar si aparecen opciones para sacar o regenerar.
  2. Con la sesión de Beto, enviar directo sacar a Eli y regenerar el código de Team Alfa.
  3. Repetir el paso 2 con la sesión de Dani.
  4. Como Ana, revisar integrantes y código.
- **Resultado esperado:** Todo se rechaza (hoy el código responde «Solo el lead puede hacer eso.» o «Esa persona no está en tu equipo.») y Team Alfa no cambia: solo Ana puede sacar y regenerar.
- **Automatizable con Playwright:** Sí

### CP-EQ-016

**El lead saca a un miembro**

> Comprobar la expulsión

- **Verifica:** [HU-EQ-04b](../03-historias-de-usuario/EQ.md#hu-eq-04b) CA-1 (camino feliz: sacar a Beto).
- **Requisitos:** [RF-EQ-07b](../02-requisitos/EQ.md#rf-eq-07b)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [BAJA]
- **Precondiciones:** Team Alfa con 4 integrantes (Ana lead, Beto, Eli y Fer).
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir `/equipo`.
  2. Usar la opción para sacar a Beto y confirmar.
  3. Como Beto, abrir `/equipo`.
- **Resultado esperado:** El miembro sale y el equipo queda con 3. La reentrada con el código vigente queda sin definir.
- **Automatizable con Playwright:** Sí

### CP-EQ-017

**Juez y admin no crean ni se unen a equipos**

> Comprobar la regla 13

- **Verifica:** [HU-EQ-01](../03-historias-de-usuario/EQ.md#hu-eq-01) CA-3 (seguridad: jueces y admins no crean).
- **Requisitos:** [RF-EQ-10](../02-requisitos/EQ.md#rf-eq-10), [RNF-EQ-01](../02-requisitos/EQ.md#rnf-eq-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con cupo; se conoce su código.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura.
  2. Abrir `/equipo` (si responde 404, anotarlo) y enviar directo al servidor crear equipo «Equipo Jueces» y unirse con el código de Team Alfa.
  3. Repetir como Admin de prueba.
- **Resultado esperado:** Todo se rechaza (hoy el código responde «Solo los participantes pueden estar en equipos.») y no se crea ningún equipo ni membresía.
- **Automatizable con Playwright:** Sí

### CP-EQ-018

**Un equipo con proyecto enviado baja de 3**

> Comprobar que el proyecto vuelve a `draft` con aviso

- **Verifica:** [HU-EQ-03b](../03-historias-de-usuario/EQ.md#hu-eq-03b) CA-1 (camino feliz: baja de 3 vuelve a draft).
- **Requisitos:** [RF-EQ-09a](../02-requisitos/EQ.md#rf-eq-09a), [RF-EQ-09b](../02-requisitos/EQ.md#rf-eq-09b)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 4 integrantes (Ana, Beto, Eli y Fer) y proyecto `submitted`. Evento abierto.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Fer y salir del equipo. Como Ana, anotar el estado del proyecto (equipo de 3).
  2. Iniciar sesión como Eli y salir del equipo. Como Ana, anotar el estado y el aviso (equipo de 2).
- **Resultado esperado:** Con 3 sigue `submitted`; con 2 pasa a `draft` y el equipo ve el aviso.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-EQ-019

**Un equipo de 2 existe pero no entrega**

> Comprobar la regla 8 desde equipos

- **Verifica:** [HU-EQ-06](../03-historias-de-usuario/EQ.md#hu-eq-06) CA-1 (límite: equipo de 2: necesita 3).
- **Requisitos:** [RF-EQ-05](../02-requisitos/EQ.md#rf-eq-05), [RF-EQ-12](../02-requisitos/EQ.md#rf-eq-12)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con 2 integrantes (Ana lead y Beto). Evento abierto.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir `/equipo`.
  2. Leer el aviso de integrantes.
  3. Para el intento de envío, seguir CP-PR-005.
- **Resultado esperado:** El equipo existe y el aviso dice «Tu equipo necesita al menos 3 integrantes para entregar.» y «Actualmente tenés 2 de 6 integrantes.» (texto del código en `07db48a`).
- **Automatizable con Playwright:** Sí

### CP-EQ-020

**`/buscar-equipo` lista solo a quienes buscan**

> Comprobar la lista y el filtro por habilidad

- **Verifica:** [HU-EQ-05](../03-historias-de-usuario/EQ.md#hu-eq-05) CA-1 (camino feliz: aparezco con habilidades); [HU-EQ-05](../03-historias-de-usuario/EQ.md#hu-eq-05) CA-2 (camino feliz: filtro por habilidad).
- **Requisitos:** [RF-EQ-11a](../02-requisitos/EQ.md#rf-eq-11a), [RF-EQ-11b](../02-requisitos/EQ.md#rf-eq-11b), [RF-EQ-11c](../02-requisitos/EQ.md#rf-eq-11c)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Sin equipo y con «busco equipo» activo: Carla (habilidad «Diseño»), Eli («Frontend») y Fer («Backend»). Gabi sin equipo y con «busco equipo» apagado.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto y abrir `/buscar-equipo`.
  2. Anotar quiénes aparecen y qué habilidades muestra cada uno.
  3. Filtrar por «Diseño».
  4. Abrir el perfil de Carla desde la lista.
- **Resultado esperado:** Aparecen Carla, Eli y Fer (no Gabi), cada uno con sus habilidades y un link a su perfil; con el filtro «Diseño» queda solo Carla.
- **Automatizable con Playwright:** Sí

### CP-EQ-021

**Quién ve `/buscar-equipo`**

> Comprobar el acceso por rol

- **Verifica:** [HU-EQ-05](../03-historias-de-usuario/EQ.md#hu-eq-05) CA-3 (seguridad: juez no entra); [HU-EQ-05](../03-historias-de-usuario/EQ.md#hu-eq-05) CA-4 (camino feliz: admin sí entra).
- **Requisitos:** [RF-EQ-11a](../02-requisitos/EQ.md#rf-eq-11a), [RF-EQ-11b](../02-requisitos/EQ.md#rf-eq-11b), [RF-EQ-11c](../02-requisitos/EQ.md#rf-eq-11c)
- **Técnica:** Tabla de decisión · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Carla tiene «busco equipo» activo.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Admin de prueba (`admin@ejemplo.com`, admin); Laura (`laura@ejemplo.com`, jueza asignada al evento); visitante sin sesión (ventana de incógnito); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto. Abrir `/buscar-equipo` y anotar lo que se ve.
  2. Repetir como Admin de prueba.
  3. Repetir como Laura.
  4. En una ventana de incógnito (sin sesión), abrir `/buscar-equipo`.
  5. Pedir los datos de la lista directo al servidor con la sesión de Laura y sin sesión.
- **Resultado esperado:** Beto (participante) y el Admin de prueba ven la lista, con Carla. Laura (jueza) ve 404 (página no encontrada). Sin sesión, la pantalla manda a `/login`. Las solicitudes directas no devuelven la lista.
- **Automatizable con Playwright:** Sí

### CP-EQ-022

**Solicitudes directas sin sesión o sin permiso**

> Comprobar que el servidor rechaza unirse o crear sin sesión

- **Verifica:** [HU-AU-06](../03-historias-de-usuario/AU.md#hu-au-06) CA-3 (seguridad: operación directa rechazada).
- **Requisitos:** [RNF-EQ-01](../02-requisitos/EQ.md#rnf-eq-01), [RF-AU-08a](../02-requisitos/AU.md#rf-au-08a)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [BAJA]
- **Precondiciones:** Sin sesión.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Sin cookie de sesión, enviar directo al servidor crear equipo «Equipo Fantasma».
  2. Sin cookie de sesión, enviar unirse con el código de Team Alfa.
  3. Revisar que no exista «Equipo Fantasma» y que Team Alfa no cambió.
- **Resultado esperado:** Rechazado; sin cambios en datos.
- **Automatizable con Playwright:** Sí

### CP-EQ-023

**Indicador de miembros faltantes**

> Comprobar el texto y los números del indicador

- **Verifica:** [HU-EQ-06](../03-historias-de-usuario/EQ.md#hu-eq-06) CA-1 (límite: equipo de 2: necesita 3); [HU-EQ-06](../03-historias-de-usuario/EQ.md#hu-eq-06) CA-2 (límite: equipo de 3: ya puede entregar); [HU-EQ-06](../03-historias-de-usuario/EQ.md#hu-eq-06) CA-4 (error: indicador visual de lugares); [HU-EQ-06](../03-historias-de-usuario/EQ.md#hu-eq-06) CA-3 (límite: equipo de 6).
- **Requisitos:** [RF-EQ-05](../02-requisitos/EQ.md#rf-eq-05), [RF-EQ-12](../02-requisitos/EQ.md#rf-eq-12)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Evento abierto. Team Alfa con 2 integrantes: Ana (lead) y Beto (member).
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/equipo`.
  3. Contar los cuadritos del indicador de integrantes y anotar el color de cada uno.
  4. Con las herramientas de desarrollador del navegador (F12), revisar la clase de cada cuadrito.
  5. Repetir con Team Alfa en 3 y en 6 integrantes (sumar a Eli, Fer, Gabi y Hugo con el código del equipo).
- **Resultado esperado:** Con 2 integrantes se ven 6 cuadritos: 2 llenos (color oscuro), 1 marcado como necesario (violeta) y 3 vacíos (gris). Las clases son `slot is-filled`, `slot is-needed` y `slot`. Con 6 integrantes se ven los 6 llenos. Con 2 el texto dice «Tu equipo necesita al menos 3 integrantes para entregar.» y «Actualmente tenés 2 de 6 integrantes.»; con 3, «El equipo ya puede entregar.» y «Son 3 de 6 integrantes.»; con 6, «Integrantes: 6 de 6».
- **Automatizable con Playwright:** Sí

### CP-EQ-024

**Equipos en celular y con teclado**

> Comprobar responsive y accesibilidad

- **Verifica:** ningún CA en particular: es un requisito de calidad que aplica a todas las HU del área (ver «Requisitos que cubre»).
- **Requisitos:** [RNF-EQ-04](../02-requisitos/EQ.md#rnf-eq-04)
- **Técnica:** Basado en experiencia y error · **Tipo:** Accesibilidad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Participante con equipo.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Revisar a 360 px.
  3. Recorrer con teclado.
  4. Verificar etiquetas y contraste AA.
- **Resultado esperado:** Usable, con etiquetas y sin desbordes. Qué cuenta como «AA cumplido» (herramienta y lector de pantalla) está por definir.
- **Automatizable con Playwright:** Parcial

### CP-EQ-025

**El lead intenta sacarse a sí mismo**

> Comprobar que el lead no puede usar «sacar miembro» consigo mismo y que el mensaje coincide con la pantalla.

- **Verifica:** [HU-EQ-04b](../03-historias-de-usuario/EQ.md#hu-eq-04b) CA-2 (error: sacarme a mí).
- **Requisitos:** [RF-EQ-07b](../02-requisitos/EQ.md#rf-eq-07b), [RF-EQ-08](../02-requisitos/EQ.md#rf-eq-08)
- **Técnica:** Basado en experiencia y error · **Tipo:** Usabilidad (textos) · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Evento abierto. Team Alfa con Ana (lead) y Beto (member).
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/equipo` y anotar el texto exacto del botón para salir del equipo.
  3. Con F12 (herramientas de desarrollador), en el formulario para sacar a Beto, cambiar el campo oculto `targetUserId` por el id de Ana y presionar el botón (la pantalla no ofrece sacarse a uno mismo; ver «Cómo hacer una solicitud directa» en Datos de prueba compartidos).
  4. Leer el mensaje de la respuesta y volver a abrir `/equipo`.
- **Resultado esperado:** La acción se rechaza, Ana sigue como lead y el mensaje indica cómo salir nombrando el botón tal como aparece en la pantalla.
- **Automatizable con Playwright:** Parcial

### CP-EQ-026

**El código vale en minúsculas y con espacios**

> Cubrir HU-EQ-02 CA-5.

- **Verifica:** [HU-EQ-02](../03-historias-de-usuario/EQ.md#hu-eq-02) CA-5 (camino feliz: minúsculas y espacios valen).
- **Requisitos:** [RF-EQ-02](../02-requisitos/EQ.md#rf-eq-02), [RF-EQ-03](../02-requisitos/EQ.md#rf-eq-03), [RF-EQ-04](../02-requisitos/EQ.md#rf-eq-04), [RNF-EQ-02](../02-requisitos/EQ.md#rnf-eq-02), [RNF-EQ-03](../02-requisitos/EQ.md#rnf-eq-03)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con cupo. Se conoce su código (por ejemplo `ABCD2345`). Carla sin equipo.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Carla y abrir `/equipo`.
  2. Escribir el código en minúsculas y con un espacio al final (por ejemplo `abcd2345 `) en «Código de invitación» y presionar «Unirme».
  3. Anotar a qué equipo quedó unida.
- **Resultado esperado:** Carla queda unida a Team Alfa: el código quita espacios y pasa a mayúsculas (regla del código, no del plan).
- **Automatizable con Playwright:** Sí

### CP-EQ-027

**Proyecto enviado: si el equipo baja de 4 a 3, sigue enviado**

> Cubrir HU-EQ-03b CA-2.

- **Verifica:** [HU-EQ-03b](../03-historias-de-usuario/EQ.md#hu-eq-03b) CA-2 (límite: de 4 a 3 no cambia).
- **Requisitos:** [RF-EQ-05](../02-requisitos/EQ.md#rf-eq-05), [RF-EQ-09a](../02-requisitos/EQ.md#rf-eq-09a), [RF-EQ-09b](../02-requisitos/EQ.md#rf-eq-09b)
- **Técnica:** Valores límite · **Tipo:** Funcional (límite) · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 4 integrantes (Ana, Beto, Eli y Fer) y proyecto `submitted`. Evento abierto.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Fer y presionar «Salí del equipo» en `/equipo`.
  2. Como Ana, abrir el proyecto de Team Alfa y anotar su estado.
- **Resultado esperado:** El proyecto de Team Alfa sigue `submitted`.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-EQ-028

**El equipo vuelve a 3 después de bajar a 2: estado del proyecto**

> Cubrir HU-EQ-03b CA-3.

- **Verifica:** [HU-EQ-03b](../03-historias-de-usuario/EQ.md#hu-eq-03b) CA-3 (por definir: vuelven a ser 3).
- **Requisitos:** [RF-EQ-05](../02-requisitos/EQ.md#rf-eq-05), [RF-EQ-09a](../02-requisitos/EQ.md#rf-eq-09a), [RF-EQ-09b](../02-requisitos/EQ.md#rf-eq-09b)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa bajó de 3 a 2 integrantes con el proyecto enviado (ver HU-EQ-03b CA-1). Carla sin equipo.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Carla y unirse a Team Alfa con su código.
  2. Como Ana, abrir el proyecto y anotar su estado.
- **Resultado esperado:** Anotar si el proyecto vuelve solo a `submitted` o queda en `draft` hasta reenviar; lo correcto está por definir.
- **Automatizable con Playwright:** Todavía no

### CP-EQ-029

**Regenerar el código después del cierre**

> Cubrir HU-EQ-04a CA-3.

- **Verifica:** [HU-EQ-04a](../03-historias-de-usuario/EQ.md#hu-eq-04a) CA-3 (por definir: después del cierre).
- **Requisitos:** [RF-EQ-07a](../02-requisitos/EQ.md#rf-eq-07a)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con código conocido. Cierre ya pasado.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir `/equipo`.
  2. Presionar el botón para regenerar el código.
  3. Anotar si cambió el código y el mensaje.
- **Resultado esperado:** Hoy el código nuevo se genera; si debe permitirse después del cierre está por definir. Anotar lo que pasa sin marcarlo como falla.
- **Automatizable con Playwright:** Todavía no

### CP-EQ-030

**La persona que el lead sacó vuelve a entrar con el mismo código**

> Cubrir HU-EQ-04b CA-5.

- **Verifica:** [HU-EQ-04b](../03-historias-de-usuario/EQ.md#hu-eq-04b) CA-5 (por definir: el sacado vuelve).
- **Requisitos:** [RF-EQ-07b](../02-requisitos/EQ.md#rf-eq-07b), [RF-EQ-08](../02-requisitos/EQ.md#rf-eq-08)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con Ana y Beto; Ana acaba de sacar a Beto. El código no se regeneró.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto y abrir `/equipo`.
  2. Escribir el mismo código de Team Alfa y presionar «Unirme».
  3. Anotar el resultado.
- **Resultado esperado:** Hoy Beto puede volver a entrar; si es lo correcto está por definir.
- **Automatizable con Playwright:** Todavía no

### CP-EQ-031

**Filtro de habilidades sin tilde ni mayúsculas («diseno»)**

> Cubrir HU-EQ-05 CA-5.

- **Verifica:** [HU-EQ-05](../03-historias-de-usuario/EQ.md#hu-eq-05) CA-5 (por definir: mayúsculas y tildes).
- **Requisitos:** [RF-EQ-11a](../02-requisitos/EQ.md#rf-eq-11a), [RF-EQ-11b](../02-requisitos/EQ.md#rf-eq-11b), [RF-EQ-11c](../02-requisitos/EQ.md#rf-eq-11c)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Carla busca equipo y tiene la habilidad «Diseño» en su perfil.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto y abrir `/buscar-equipo`.
  2. Filtrar por «diseno» (sin tilde, en minúscula).
  3. Repetir con «DISEÑO».
- **Resultado esperado:** Anotar si «diseno» y «DISEÑO» encuentran a Carla; si debe encontrarla está por definir.
- **Automatizable con Playwright:** Todavía no

### CP-EQ-032

**`/equipo` sin equipo ofrece crear o unirme**

> Cubrir HU-EQ-06 CA-6.

- **Verifica:** [HU-EQ-06](../03-historias-de-usuario/EQ.md#hu-eq-06) CA-6 (camino feliz: sin equipo).
- **Requisitos:** [RF-EQ-05](../02-requisitos/EQ.md#rf-eq-05), [RF-EQ-12](../02-requisitos/EQ.md#rf-eq-12), [RNF-EQ-05](../02-requisitos/EQ.md#rnf-eq-05)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Carla sin equipo. Evento abierto.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Carla.
  2. Abrir `/equipo` y anotar las opciones que aparecen.
- **Resultado esperado:** Carla ve las opciones de crear un equipo o unirse con un código.
- **Automatizable con Playwright:** Sí
