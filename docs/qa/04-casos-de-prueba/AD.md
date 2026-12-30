# Casos de prueba · AD · Panel de admin y exportación

[Volver al índice de casos de prueba](README.md)

Cada caso describe lo que **se espera**: precondiciones, datos, pasos y resultado esperado. Lo que realmente se ejecutó está en [`tests/e2e/`](../../../tests/e2e/README.md) y sus resultados en [08 · Reportes y evaluaciones](../08-reportes-y-evaluaciones/README.md).

## Resumen

| ID                      | Caso                                                                        | Tipo               | Prioridad |
| ----------------------- | --------------------------------------------------------------------------- | ------------------ | --------- |
| [CP-AD-001](#cp-ad-001) | Solo el admin entra al panel                                                | Seguridad          | [MEDIA]   |
| [CP-AD-002](#cp-ad-002) | Totales del inicio del admin                                                | Funcional          | [MEDIA]   |
| [CP-AD-003](#cp-ad-003) | Búsqueda de participantes                                                   | Funcional          | [BAJA]    |
| [CP-AD-004](#cp-ad-004) | Editar datos básicos de un participante                                     | Negativo           | [MEDIA]   |
| [CP-AD-005](#cp-ad-005) | Link de recuperación generado por el admin                                  | Funcional          | [MEDIA]   |
| [CP-AD-006](#cp-ad-006) | Asignar a alguien que busca equipo                                          | Funcional          | [MEDIA]   |
| [CP-AD-007](#cp-ad-007) | El admin no puede asignar a un equipo lleno ni a un juez o admin            | Negativo           | [ALTA]    |
| [CP-AD-008](#cp-ad-008) | Mover a una persona a otro equipo                                           | Seguridad          | [ALTA]    |
| [CP-AD-009](#cp-ad-009) | Panel de proyectos y promedios                                              | Funcional          | [ALTA]    |
| [CP-AD-010](#cp-ad-010) | Cerrar la calificación                                                      | Funcional          | [MEDIA]   |
| [CP-AD-011](#cp-ad-011) | Nombre del archivo y codificación del CSV                                   | Funcional          | [ALTA]    |
| [CP-AD-012](#cp-ad-012) | Columnas del CSV de participantes                                           | Funcional          | [ALTA]    |
| [CP-AD-013](#cp-ad-013) | Columnas del CSV de equipos                                                 | Funcional          | [ALTA]    |
| [CP-AD-014](#cp-ad-014) | Filtro "solo con consentimiento"                                            | Funcional          | [ALTA]    |
| [CP-AD-015](#cp-ad-015) | Datos con comas, comillas y fórmulas en el CSV                              | Seguridad          | [MEDIA]   |
| [CP-AD-016](#cp-ad-016) | Exportar sin ser admin (solicitud directa)                                  | Rendimiento        | [MEDIA]   |
| [CP-AD-017](#cp-ad-017) | CSV de proyectos y de notas de jueces (comodín)                             | Funcional          | [ALTA]    |
| [CP-AD-018](#cp-ad-018) | Exportación con la escala esperada                                          | Rendimiento        | [MEDIA]   |
| [CP-AD-019](#cp-ad-019) | Panel de admin en celular y con teclado                                     | Accesibilidad      | [MEDIA]   |
| [CP-AD-020](#cp-ad-020) | Búsqueda de participantes sin resultados                                    | Funcional (límite) | [ALTA]    |
| [CP-AD-021](#cp-ad-021) | El admin no puede mover a alguien a un equipo lleno                         | Funcional (límite) | [MEDIA]   |
| [CP-AD-022](#cp-ad-022) | CSV de equipos con un equipo de 1 integrante                                | Funcional (límite) | [MEDIA]   |
| [CP-AD-023](#cp-ad-023) | CSV de equipos con un equipo archivado                                      | Funcional          | [MEDIA]   |
| [CP-AD-024](#cp-ad-024) | Reabrir la calificación después de cerrarla                                 | Funcional          | [MEDIA]   |
| [CP-AD-025](#cp-ad-025) | Un participante o un juez no puede cerrar la calificación                   | Seguridad          | [ALTA]    |
| [CP-AD-026](#cp-ad-026) | Calificar en Excel con el CSV de proyectos (comodín)                        | Funcional          | [MEDIA]   |
| [CP-AD-027](#cp-ad-027) | Cómo vuelven las notas del plan B al resultado oficial                      | Funcional          | [MEDIA]   |
| [CP-AD-028](#cp-ad-028) | CSV de notas con un proyecto sin calificar                                  | Funcional (límite) | [ALTA]    |
| [CP-AD-029](#cp-ad-029) | Un participante no puede editar el perfil de otra persona                   | Seguridad          | [ALTA]    |
| [CP-AD-030](#cp-ad-030) | La edición de perfil por el admin aplica las mismas validaciones            | Negativo           | [MEDIA]   |
| [CP-AD-031](#cp-ad-031) | Qué campos del perfil puede editar el admin                                 | Funcional          | [MEDIA]   |
| [CP-AD-032](#cp-ad-032) | Un participante no puede generar un link de recuperación para otra persona  | Seguridad          | [ALTA]    |
| [CP-AD-033](#cp-ad-033) | El link de recuperación generado por el admin no sirve dos veces            | Negativo           | [MEDIA]   |
| [CP-AD-034](#cp-ad-034) | Con dominio de correo configurado, el link de recuperación llega por correo | Funcional          | [MEDIA]   |

## Casos

### CP-AD-001

**Solo el admin entra al panel**

> Comprobar el acceso a `/admin` y sus subrutas por rol

- **Verifica:** [HU-AD-01](../03-historias-de-usuario/AD.md#hu-ad-01) CA-3 (seguridad: participante o juez ven 404).
- **Requisitos:** [RF-AD-01](../02-requisitos/AD.md#rf-ad-01)
- **Técnica:** Tabla de decisión · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Un admin, un participante, un juez y sin sesión.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Laura (`laura@ejemplo.com`, jueza asignada al evento); visitante sin sesión (ventana de incógnito). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba y abrir `/admin`, `/admin/participantes`, `/admin/equipos`, `/admin/proyectos`, `/admin/jueces` y `/admin/exportar` (las que existan).
  2. Repetir como Beto.
  3. Repetir como Laura.
  4. Repetir en una ventana de incógnito (sin sesión).
- **Resultado esperado:** Admin entra a todas; participante y juez ven 404. Sin sesión: sin definir si 404 o `/login` (el plan dice 404 para quien no es admin)
- **Automatizable con Playwright:** Sí

### CP-AD-002

**Totales del inicio del admin**

> Comprobar los números de `/admin`

- **Verifica:** [HU-AD-01](../03-historias-de-usuario/AD.md#hu-ad-01) CA-1 (camino feliz: totales).
- **Requisitos:** [RF-AD-02](../02-requisitos/AD.md#rf-ad-02)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Datos conocidos: 10 participantes, 3 equipos, 2 enviados, 2 jueces.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Laura (`laura@ejemplo.com`, jueza asignada al evento); Mario (`mario@ejemplo.com`, juez asignado al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Preparar los datos conocidos: 10 participantes (las 8 personas participantes de Datos de prueba compartidos más 2 correos nuevos), 3 equipos (Team Alfa, Team Beta y uno de Eli), 2 proyectos enviados y 2 jueces (Laura y Mario). Anotar los números antes de empezar.
  2. Iniciar sesión en `/login` como Admin de prueba.
  3. Abrir `/admin` y comparar cada total con los datos conocidos.
- **Resultado esperado:** Los totales coinciden con los datos conocidos.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-003

**Búsqueda de participantes**

> Comprobar la búsqueda por nombre, correo, equipo y consentimiento

- **Verifica:** [HU-AD-01](../03-historias-de-usuario/AD.md#hu-ad-01) CA-2 (camino feliz: búsqueda).
- **Requisitos:** [RF-AD-03a](../02-requisitos/AD.md#rf-ad-03a)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [BAJA]
- **Precondiciones:** Varios participantes.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba y abrir `/admin/participantes`.
  2. Buscar «Carla» (nombre), `beto@ejemplo.com` (correo) y «Team Alfa» (equipo).
  3. Buscar «Zzz» (sin resultados).
- **Resultado esperado:** Cada búsqueda muestra solo a quien coincide (Carla; Beto; los integrantes de Team Alfa) y «Zzz» muestra un aviso sin romper la pantalla.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-004

**Editar datos básicos de un participante**

> Comprobar que el admin edita y un participante ajeno no

- **Verifica:** [HU-AD-06](../03-historias-de-usuario/AD.md#hu-ad-06) CA-1 (camino feliz: edito la ciudad).
- **Requisitos:** [RF-AD-03b](../02-requisitos/AD.md#rf-ad-03b)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Admin y participante con sesión.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba y editar el nombre de Carla a «Carla QA» y su ciudad a «Heredia». Guardar.
  2. Abrir `/u/[username de Carla]` y revisar los cambios.
  3. Iniciar sesión como Beto y enviar directo al servidor la misma edición de admin sobre Carla (nombre «Cambiado por Beto»).
- **Resultado esperado:** El cambio del admin se guarda y se ve en `/u/[username de Carla]`; la solicitud de Beto se rechaza y el nombre de Carla no cambia.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-005

**Link de recuperación generado por el admin**

> Comprobar el botón "Copiar link" de recuperación

- **Verifica:** [HU-AD-07](../03-historias-de-usuario/AD.md#hu-ad-07) CA-1 (camino feliz: link que funciona).
- **Requisitos:** [RF-AD-04](../02-requisitos/AD.md#rf-ad-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Admin con sesión; participante existente.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba y generar el link de recuperación de Carla.
  2. En una ventana de incógnito, abrir el link y guardar la contraseña nueva `clave-QA-2027`.
  3. Iniciar sesión como Carla con `clave-QA-2027`.
  4. Abrir el mismo link otra vez y anotar lo que se ve.
  5. Al terminar, volver a dejar `clave-QA-2026`.
- **Resultado esperado:** El link funciona una sola vez: la segunda vez (paso 4) avisa que ya no es válido. Ver CP-AU-012 y CP-AU-013.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-006

**Asignar a alguien que busca equipo**

> Comprobar la asignación con cupo

- **Verifica:** [HU-AD-02a](../03-historias-de-usuario/AD.md#hu-ad-02a) CA-1 (camino feliz: queda como member); [HU-AD-02a](../03-historias-de-usuario/AD.md#hu-ad-02a) CA-4 (por definir: busco equipo).
- **Requisitos:** [RF-AD-05](../02-requisitos/AD.md#rf-ad-05)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Alfa con 5 integrantes. Carla con «busco equipo» activo.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Asignar a Carla a Team Alfa desde el panel de admin.
  3. Como Carla, abrir `/equipo` y `/perfil`.
- **Resultado esperado:** Carla queda como `member` y el equipo queda con 6 integrantes. Anotar si su «busco equipo» se apagó solo en `/perfil`; qué debe pasar está por definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-007

**El admin no puede asignar a un equipo lleno ni a un juez o admin**

> Comprobar que el admin también respeta las reglas

- **Verifica:** [HU-AD-02a](../03-historias-de-usuario/AD.md#hu-ad-02a) CA-2 (límite: equipo con 6); [HU-AD-02a](../03-historias-de-usuario/AD.md#hu-ad-02a) CA-3 (error: juez o admin).
- **Requisitos:** [RF-EQ-04](../02-requisitos/EQ.md#rf-eq-04), [RF-EQ-10](../02-requisitos/EQ.md#rf-eq-10), [RF-AD-06](../02-requisitos/AD.md#rf-ad-06), [RF-AD-05](../02-requisitos/AD.md#rf-ad-05)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 6 integrantes. Team Beta con cupo. Carla sin equipo.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo); Laura (`laura@ejemplo.com`, jueza asignada al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Intentar asignar a Carla a Team Alfa (lleno).
  3. Intentar asignar a Laura (jueza) y al propio Admin de prueba a Team Beta (con cupo).
- **Resultado esperado:** Los tres intentos se rechazan: Team Alfa sigue con 6 y ni Laura ni el Admin de prueba quedan en Team Beta.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-008

**Mover a una persona a otro equipo**

> Comprobar el movimiento entre equipos y el efecto en el proyecto

- **Verifica:** [HU-AD-02b](../03-historias-de-usuario/AD.md#hu-ad-02b) CA-1 (camino feliz: mover a Beto); [HU-AD-02b](../03-historias-de-usuario/AD.md#hu-ad-02b) CA-3 (por definir: el origen baja de 3); [HU-AD-02b](../03-historias-de-usuario/AD.md#hu-ad-02b) CA-4 (seguridad: nunca dos equipos).
- **Requisitos:** [RF-AD-06](../02-requisitos/AD.md#rf-ad-06)
- **Técnica:** Transición de estados · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa con 3 integrantes (Ana, Beto y Eli) y proyecto `submitted`. Team Beta con cupo.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Mover a Beto de Team Alfa a Team Beta desde el panel.
  3. Abrir el proyecto de Team Alfa y anotar su estado.
  4. Como Beto, abrir `/equipo`.
- **Resultado esperado:** Beto queda solo en Team Beta y el proyecto de Team Alfa pasa a `draft` por bajar de 3.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-009

**Panel de proyectos y promedios**

> Comprobar la lista y los promedios del admin

- **Verifica:** [HU-JZ-05](../03-historias-de-usuario/JZ.md#hu-jz-05) CA-1 (camino feliz: promedio igual al cálculo); [HU-JZ-05](../03-historias-de-usuario/JZ.md#hu-jz-05) CA-2 (límite: sin notas).
- **Requisitos:** [RF-JZ-07](../02-requisitos/JZ.md#rf-jz-07), [RF-AD-07a](../02-requisitos/AD.md#rf-ad-07a)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Evento abierto. Proyecto de Team Alfa `submitted` con notas de Laura y Mario (Impacto: Laura 4 y Mario 5). Proyecto de Team Beta en `draft` sin notas.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Laura (`laura@ejemplo.com`, jueza asignada al evento); Mario (`mario@ejemplo.com`, juez asignado al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Abrir `/admin/proyectos`.
  3. Buscar la fila de Team Alfa y anotar la nota de Impacto, el promedio del proyecto y cuántos jueces calificaron.
  4. Calcular a mano el promedio de Impacto con las notas de la precondición ((4 + 5) / 2 = 4,5) y compararlo.
  5. Buscar la fila de Team Beta y anotar lo que muestra en promedio y jueces.
- **Resultado esperado:** Team Alfa muestra 4,5 en Impacto, un promedio igual al cálculo a mano y «2 jueces». Team Beta muestra 0 jueces y ningún promedio (ni siquiera 0). El redondeo está por definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-010

**Cerrar la calificación**

> Comprobar el botón de cierre y sus efectos

- **Verifica:** [HU-AD-04](../03-historias-de-usuario/AD.md#hu-ad-04) CA-1 (camino feliz: cerrar la calificación).
- **Requisitos:** [RF-AD-07b](../02-requisitos/AD.md#rf-ad-07b)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Jueces con notas.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Laura (`laura@ejemplo.com`, jueza asignada al evento); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba y presionar el botón de cerrar la calificación.
  2. Iniciar sesión como Laura e intentar cambiar una nota del proyecto de Team Alfa.
  3. Iniciar sesión como Beto y enviar directo al servidor el cierre de la calificación.
- **Resultado esperado:** Después del cierre los jueces no cambian notas; solo el admin puede cerrarla.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-011

**Nombre del archivo y codificación del CSV**

> Comprobar el nombre con fecha y el UTF-8 con BOM

- **Verifica:** [HU-AD-03a](../03-historias-de-usuario/AD.md#hu-ad-03a) CA-3 (camino feliz: tildes en Excel).
- **Requisitos:** [RF-AD-08a](../02-requisitos/AD.md#rf-ad-08a), [RF-AD-08b](../02-requisitos/AD.md#rf-ad-08b), [RF-AD-08c](../02-requisitos/AD.md#rf-ad-08c), [RNF-AD-03](../02-requisitos/AD.md#rnf-ad-03)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Admin de prueba con sesión. Una persona de relleno se llama «José Ñúñez» (ver Datos de prueba compartidos).
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba y abrir `/admin/exportar`.
  2. Descargar el CSV de personas.
  3. Anotar el nombre del archivo y revisar sus primeros 3 bytes con un editor hexadecimal (deben ser `EF BB BF`, el BOM).
  4. Abrirlo en Excel con doble clic y buscar «José Ñúñez».
  5. Revisar el contraste de textos y botones con una herramienta de contraste (por ejemplo, la de las herramientas del navegador, F12) y anotar lo que no llegue a AA.
- **Resultado esperado:** El archivo se llama `participantes-AAAA-MM-DD.csv` (con la fecha del día), empieza con `EF BB BF` (BOM) y al abrirlo en Excel «José Ñúñez» se ve igual que en la app.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-012

**Columnas del CSV de participantes**

> Comprobar las columnas del plan

- **Verifica:** [HU-AD-03a](../03-historias-de-usuario/AD.md#hu-ad-03a) CA-1 (camino feliz: archivo con columnas del plan).
- **Requisitos:** [RF-AD-09](../02-requisitos/AD.md#rf-ad-09)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Ana con todos los campos del perfil completos.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba y abrir `/admin/exportar`.
  2. Descargar el CSV de personas.
  3. Comparar los encabezados y la fila de Ana con su perfil (y con la base del preview).
- **Resultado esperado:** Columnas: nombre, correo, `username`, ciudad, organización, habilidades, links, equipo y consentimiento; los datos coinciden.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-013

**Columnas del CSV de equipos**

> Comprobar las columnas del plan

- **Verifica:** [HU-AD-03b](../03-historias-de-usuario/AD.md#hu-ad-03b) CA-1 (camino feliz: columnas del plan).
- **Requisitos:** [RF-AD-10](../02-requisitos/AD.md#rf-ad-10)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Alfa (3 integrantes, con proyecto `submitted`), Team Beta (1 integrante, sin proyecto).
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba y abrir `/admin/exportar`.
  2. Descargar el CSV de equipos.
  3. Comparar encabezados y las filas de Team Alfa y Team Beta con la base.
- **Resultado esperado:** Columnas: nombre, integrantes con correo, cantidad y estado del proyecto; cantidad correcta.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-014

**Filtro "solo con consentimiento"**

> Comprobar que se excluye a quien no aceptó

- **Verifica:** [HU-AD-03a](../03-historias-de-usuario/AD.md#hu-ad-03a) CA-2 (camino feliz: filtro de consentimiento); [HU-PF-05](../03-historias-de-usuario/PF.md#hu-pf-05) CA-4 (camino feliz: efecto en la exportación).
- **Requisitos:** [RF-PF-09a](../02-requisitos/PF.md#rf-pf-09a), [RF-PF-09b](../02-requisitos/PF.md#rf-pf-09b), [RF-AD-11](../02-requisitos/AD.md#rf-ad-11), [RNF-AD-02](../02-requisitos/AD.md#rnf-ad-02)
- **Técnica:** Tabla de decisión · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Ana aceptó compartir sus datos con los patrocinadores; Beto no (situación inicial de Datos de prueba compartidos).
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Abrir `/admin/exportar` y descargar el CSV de personas sin filtro.
  3. Descargar el mismo CSV con el filtro «solo con consentimiento».
  4. Abrir los dos archivos y buscar `ana@ejemplo.com` y `beto@ejemplo.com`.
- **Resultado esperado:** El archivo sin filtro trae a los dos. El archivo con filtro trae a Ana y no trae a Beto. El nombre exacto del filtro está por definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-015

**Datos con comas, comillas y fórmulas en el CSV**

> Comprobar que el archivo no se rompe ni se ejecuta como fórmula

- **Verifica:** [HU-AD-03a](../03-historias-de-usuario/AD.md#hu-ad-03a) CA-5 (por definir: celda que empieza con =).
- **Requisitos:** [RF-AD-08a](../02-requisitos/AD.md#rf-ad-08a), [RF-AD-08b](../02-requisitos/AD.md#rf-ad-08b), [RF-AD-08c](../02-requisitos/AD.md#rf-ad-08c), [RNF-AD-02](../02-requisitos/AD.md#rnf-ad-02)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Ana tiene en la bio el texto `Hola, "QA"` con un salto de línea y, en otra prueba, `=HYPERLINK("http://x")` (ver Datos de prueba compartidos).
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y guardar esa bio en `/perfil`.
  2. Iniciar sesión como Admin de prueba y descargar el CSV de personas en `/admin/exportar`.
  3. Abrir el archivo en Excel y revisar la fila de Ana.
- **Resultado esperado:** Cada dato queda en su celda; ninguna celda ejecuta una fórmula.
- **Automatizable con Playwright:** Todavía no

### CP-AD-016

**Exportar sin ser admin (solicitud directa)**

> Comprobar que ningún otro rol descarga datos personales

- **Verifica:** [HU-AD-03a](../03-historias-de-usuario/AD.md#hu-ad-03a) CA-4 (seguridad: solo el admin); [HU-AD-05](../03-historias-de-usuario/AD.md#hu-ad-05) CA-5 (seguridad: solo el admin).
- **Requisitos:** [RNF-AD-02](../02-requisitos/AD.md#rnf-ad-02), [RF-AD-12a](../02-requisitos/AD.md#rf-ad-12a)
- **Técnica:** Basado en experiencia y error · **Tipo:** Rendimiento · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Participante, juez y sin sesión.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Laura (`laura@ejemplo.com`, jueza asignada al evento); visitante sin sesión (ventana de incógnito). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto y pedir directo al servidor cada archivo de exportación (participantes, equipos, proyectos y notas de jueces).
  2. Repetir como Laura.
  3. Repetir sin sesión.
- **Resultado esperado:** Todos rechazados y sin datos personales en la respuesta.
- **Automatizable con Playwright:** No

### CP-AD-017

**CSV de proyectos y de notas de jueces (comodín)**

> Comprobar los archivos del plan B

- **Verifica:** [HU-AD-05](../03-historias-de-usuario/AD.md#hu-ad-05) CA-1 (camino feliz: CSV de proyectos); [HU-AD-05](../03-historias-de-usuario/AD.md#hu-ad-05) CA-2 (camino feliz: CSV de notas).
- **Requisitos:** [RNF-JZ-05](../02-requisitos/JZ.md#rnf-jz-05), [RF-AD-12a](../02-requisitos/AD.md#rf-ad-12a), [RF-AD-12b](../02-requisitos/AD.md#rf-ad-12b), [RNF-AD-06](../02-requisitos/AD.md#rnf-ad-06)
- **Técnica:** Casos de uso · **Tipo:** Funcional · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Proyecto de Team Alfa `submitted` con notas de Laura y Mario en todos los criterios.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Laura (`laura@ejemplo.com`, jueza asignada al evento); Mario (`mario@ejemplo.com`, juez asignado al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Abrir `/admin/exportar` y descargar el CSV de proyectos.
  3. Descargar el CSV de notas de jueces.
  4. Abrir los dos archivos y anotar las columnas y la fila de Team Alfa.
- **Resultado esperado:** El CSV de proyectos trae nombre, equipo, integrantes con correo, problema, solución, links, estado, fecha de envío y columnas vacías para notas. El de notas trae proyecto, juez, criterio, nota, comentario y el promedio por proyecto.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-018

**Exportación con la escala esperada**

> Comprobar que la exportación aguanta 150 participantes

- **Verifica:** ningún CA en particular: es un requisito de calidad que aplica a todas las HU del área (ver «Requisitos que cubre»).
- **Requisitos:** [RNF-AD-04](../02-requisitos/AD.md#rnf-ad-04)
- **Técnica:** Basado en experiencia y error · **Tipo:** Rendimiento · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Preview con 150 participantes y 40 equipos de prueba (nunca producción).
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Preparar el preview con 150 participantes y 40 equipos de prueba.
  2. Iniciar sesión en `/login` como Admin de prueba y abrir `/admin/exportar`.
  3. Descargar participantes y equipos y medir el tiempo de cada descarga.
- **Resultado esperado:** El archivo completo se descarga sin error. Umbral de tiempo sin definir.
- **Automatizable con Playwright:** No

### CP-AD-019

**Panel de admin en celular y con teclado**

> Comprobar usabilidad y accesibilidad del panel

- **Verifica:** ningún CA en particular: es un requisito de calidad que aplica a todas las HU del área (ver «Requisitos que cubre»).
- **Requisitos:** [RNF-AD-05](../02-requisitos/AD.md#rnf-ad-05)
- **Técnica:** Basado en experiencia y error · **Tipo:** Accesibilidad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Admin con sesión.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Revisar `/admin` y `/admin/participantes` a 360 px.
  3. Recorrerlos con teclado.
  4. Verificar etiquetas y contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines, accesibilidad web).
- **Resultado esperado:** Usable en computadora y sin romperse en celular; campos con etiqueta. Qué cuenta como «AA cumplido» (herramienta y lector de pantalla) está por definir.
- **Automatizable con Playwright:** Parcial

### CP-AD-020

**Búsqueda de participantes sin resultados**

> Cubrir HU-AD-01 CA-4.

- **Verifica:** [HU-AD-01](../03-historias-de-usuario/AD.md#hu-ad-01) CA-4 (límite: búsqueda sin resultados).
- **Requisitos:** [RF-AD-01](../02-requisitos/AD.md#rf-ad-01), [RF-AD-02](../02-requisitos/AD.md#rf-ad-02), [RF-AD-03a](../02-requisitos/AD.md#rf-ad-03a), [RNF-AD-01](../02-requisitos/AD.md#rnf-ad-01)
- **Técnica:** Valores límite · **Tipo:** Funcional (límite) · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** No existe nadie llamado «Zzz».
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Abrir `/admin/participantes` y buscar «Zzz».
- **Resultado esperado:** La pantalla avisa que no hay resultados en vez de quedar en blanco ([SUPUESTO]: ni el plan ni el issue #30 fijan este caso ni su texto).
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-021

**El admin no puede mover a alguien a un equipo lleno**

> Cubrir HU-AD-02b CA-2.

- **Verifica:** [HU-AD-02b](../03-historias-de-usuario/AD.md#hu-ad-02b) CA-2 (límite: destino lleno).
- **Requisitos:** [RF-AD-06](../02-requisitos/AD.md#rf-ad-06)
- **Técnica:** Valores límite · **Tipo:** Funcional (límite) · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Beta con 6 integrantes. Beto en Team Alfa.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Abrir el panel `/admin` y usar la opción para mover a Beto a Team Beta (el plan no fija la ruta exacta de esa pantalla).
  3. Revisar en qué equipo está Beto.
- **Resultado esperado:** El cambio se rechaza y Beto sigue en Team Alfa.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-022

**CSV de equipos con un equipo de 1 integrante**

> Cubrir HU-AD-03b CA-2.

- **Verifica:** [HU-AD-03b](../03-historias-de-usuario/AD.md#hu-ad-03b) CA-2 (límite: equipo de 1).
- **Requisitos:** [RF-AD-08a](../02-requisitos/AD.md#rf-ad-08a), [RF-AD-10](../02-requisitos/AD.md#rf-ad-10)
- **Técnica:** Valores límite · **Tipo:** Funcional (límite) · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Team Beta con 1 integrante (Dani).
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Abrir `/admin/exportar` y descargar el CSV de equipos.
  3. Buscar la fila de Team Beta.
- **Resultado esperado:** Team Beta aparece con cantidad 1.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-023

**CSV de equipos con un equipo archivado**

> Cubrir HU-AD-03b CA-3.

- **Verifica:** [HU-AD-03b](../03-historias-de-usuario/AD.md#hu-ad-03b) CA-3 (por definir: equipo archivado).
- **Requisitos:** [RF-AD-08a](../02-requisitos/AD.md#rf-ad-08a), [RF-AD-10](../02-requisitos/AD.md#rf-ad-10)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Un equipo archivado (por ejemplo, Team Beta después de que salieron todos).
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Descargar el CSV de equipos en `/admin/exportar`.
  3. Buscar el equipo archivado.
- **Resultado esperado:** Anotar si el equipo archivado aparece; lo correcto está por definir.
- **Automatizable con Playwright:** Todavía no

### CP-AD-024

**Reabrir la calificación después de cerrarla**

> Cubrir HU-AD-04 CA-3.

- **Verifica:** [HU-AD-04](../03-historias-de-usuario/AD.md#hu-ad-04) CA-3 (por definir: es reversible).
- **Requisitos:** [RF-AD-07b](../02-requisitos/AD.md#rf-ad-07b), [RF-JZ-04](../02-requisitos/JZ.md#rf-jz-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** La calificación está cerrada.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Buscar en el panel la opción para reabrir la calificación.
  3. Anotar si existe y qué pasa.
- **Resultado esperado:** Anotar si existe la opción de reabrir; lo correcto está por definir.
- **Automatizable con Playwright:** Todavía no

### CP-AD-025

**Un participante o un juez no puede cerrar la calificación**

> Cubrir HU-AD-04 CA-4.

- **Verifica:** [HU-AD-04](../03-historias-de-usuario/AD.md#hu-ad-04) CA-4 (seguridad: solo el admin cierra).
- **Requisitos:** [RF-AD-07b](../02-requisitos/AD.md#rf-ad-07b), [RF-JZ-04](../02-requisitos/JZ.md#rf-jz-04)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Calificación abierta.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Laura (`laura@ejemplo.com`, jueza asignada al evento); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Enviar directo al servidor, con la sesión de Beto, el cierre de la calificación.
  3. Repetir como Laura.
  4. Como Admin de prueba, revisar que la calificación siga abierta.
- **Resultado esperado:** Las dos solicitudes se rechazan y la calificación sigue abierta.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-026

**Calificar en Excel con el CSV de proyectos (comodín)**

> Cubrir HU-AD-05 CA-3.

- **Verifica:** [HU-AD-05](../03-historias-de-usuario/AD.md#hu-ad-05) CA-3 (camino feliz: se califica en Excel).
- **Requisitos:** [RF-AD-12a](../02-requisitos/AD.md#rf-ad-12a), [RF-AD-12b](../02-requisitos/AD.md#rf-ad-12b), [RNF-AD-06](../02-requisitos/AD.md#rnf-ad-06)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** CSV de proyectos descargado (ver CP-AD-017) con un proyecto llamado «José Ñúñez».
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba y abrir `/admin/exportar`.
  2. Descargar el CSV de proyectos y abrirlo en Excel.
  3. Escribir notas en las columnas vacías y guardar como CSV.
  4. Volver a abrir el archivo y revisar tildes, eñes y columnas.
- **Resultado esperado:** El archivo guardado conserva tildes, eñes («José Ñúñez») y las mismas columnas.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-027

**Cómo vuelven las notas del plan B al resultado oficial**

> Cubrir HU-AD-05 CA-4.

- **Verifica:** [HU-AD-05](../03-historias-de-usuario/AD.md#hu-ad-05) CA-4 (por definir: regreso de las notas).
- **Requisitos:** [RF-AD-12a](../02-requisitos/AD.md#rf-ad-12a), [RF-AD-12b](../02-requisitos/AD.md#rf-ad-12b), [RNF-AD-06](../02-requisitos/AD.md#rnf-ad-06)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** CSV de notas completado fuera de la app.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Buscar en la app o en las instrucciones del plan B cómo se cargan las notas.
  3. Anotar el procedimiento o su ausencia.
- **Resultado esperado:** Anotar el procedimiento para cargar las notas al resultado oficial o que no existe; está por definir.
- **Automatizable con Playwright:** Todavía no

### CP-AD-028

**CSV de notas con un proyecto sin calificar**

> Cubrir HU-AD-05 CA-6.

- **Verifica:** [HU-AD-05](../03-historias-de-usuario/AD.md#hu-ad-05) CA-6 (límite: proyecto sin notas).
- **Requisitos:** [RF-AD-12a](../02-requisitos/AD.md#rf-ad-12a), [RF-AD-12b](../02-requisitos/AD.md#rf-ad-12b), [RNF-AD-06](../02-requisitos/AD.md#rnf-ad-06)
- **Técnica:** Valores límite · **Tipo:** Funcional (límite) · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Team Beta tiene un proyecto `submitted` sin notas.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Descargar el CSV de notas en `/admin/exportar`.
  3. Buscar la fila o la ausencia de Team Beta y su promedio.
- **Resultado esperado:** El proyecto de Team Beta no muestra un promedio inventado (ni 0). El formato exacto está por definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-029

**Un participante no puede editar el perfil de otra persona**

> Cubrir HU-AD-06 CA-2.

- **Verifica:** [HU-AD-06](../03-historias-de-usuario/AD.md#hu-ad-06) CA-2 (seguridad: solo el admin).
- **Requisitos:** [RF-AD-03b](../02-requisitos/AD.md#rf-ad-03b)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Se conoce el id de Carla.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Enviar directo al servidor, con la sesión de Beto, la edición de admin del perfil de Carla (nombre «Cambiado»).
  3. Abrir `/u/[username de Carla]` y revisar el nombre.
- **Resultado esperado:** La solicitud se rechaza y el nombre de Carla no cambia.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-030

**La edición de perfil por el admin aplica las mismas validaciones**

> Cubrir HU-AD-06 CA-3.

- **Verifica:** [HU-AD-06](../03-historias-de-usuario/AD.md#hu-ad-06) CA-3 (error: mismas validaciones).
- **Requisitos:** [RF-AD-03b](../02-requisitos/AD.md#rf-ad-03b)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Existe Carla.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Editar el perfil de Carla con una bio de 281 caracteres (ver Datos de prueba compartidos) y guardar.
  3. Como Carla, poner la misma bio en `/perfil` y guardar.
  4. Comparar los dos mensajes y revisar que la bio de Carla no cambió.
- **Resultado esperado:** Se rechaza con el mismo mensaje que en `/perfil` (RN-01, regla de negocio).
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-031

**Qué campos del perfil puede editar el admin**

> Cubrir HU-AD-06 CA-4.

- **Verifica:** [HU-AD-06](../03-historias-de-usuario/AD.md#hu-ad-06) CA-4 (por definir: qué campos).
- **Requisitos:** [RF-AD-03b](../02-requisitos/AD.md#rf-ad-03b)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Existe Carla.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Abrir la edición del perfil de Carla.
  3. Anotar qué campos son editables (correo, rol, `username`).
- **Resultado esperado:** Anotar qué campos son editables; cuáles deberían serlo (¿correo?, ¿rol?, ¿`username`?) está por definir.
- **Automatizable con Playwright:** Todavía no

### CP-AD-032

**Un participante no puede generar un link de recuperación para otra persona**

> Cubrir HU-AD-07 CA-2.

- **Verifica:** [HU-AD-07](../03-historias-de-usuario/AD.md#hu-ad-07) CA-2 (seguridad: solo el admin).
- **Requisitos:** [RF-AD-04](../02-requisitos/AD.md#rf-ad-04), [RF-AU-13b](../02-requisitos/AU.md#rf-au-13b)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Se conoce el id de Carla.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Enviar directo al servidor, con la sesión de Beto, la generación del link de recuperación de Carla.
  3. Revisar que la respuesta no traiga ningún link.
- **Resultado esperado:** La solicitud se rechaza y la respuesta no trae ningún link.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-033

**El link de recuperación generado por el admin no sirve dos veces**

> Cubrir HU-AD-07 CA-3.

- **Verifica:** [HU-AD-07](../03-historias-de-usuario/AD.md#hu-ad-07) CA-3 (error: link usado).
- **Requisitos:** [RF-AD-04](../02-requisitos/AD.md#rf-ad-04), [RF-AU-13b](../02-requisitos/AU.md#rf-au-13b)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** El Admin de prueba generó un link para Carla y Carla ya lo usó.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. En una ventana de incógnito, abrir otra vez el mismo link.
  2. Anotar el mensaje.
- **Resultado esperado:** El link se rechaza, Carla no puede cambiar la contraseña y se ve «El link venció o ya se usó. Pedí uno nuevo.» (el texto que pide el CA y que hoy devuelve el código para un token que ya no sirve). Si aparece otro texto, anotarlo y comparar con CP-AU-013.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AD-034

**Con dominio de correo configurado, el link de recuperación llega por correo**

> Cubrir HU-AD-07 CA-4.

- **Verifica:** [HU-AD-07](../03-historias-de-usuario/AD.md#hu-ad-07) CA-4 (camino feliz: con dominio).
- **Requisitos:** [RF-AD-04](../02-requisitos/AD.md#rf-ad-04), [RF-AU-13b](../02-requisitos/AU.md#rf-au-13b)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Preview con el dominio de correo configurado y un buzón de prueba con cuenta.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Abrir `/recuperar` y pedir el link para el buzón de prueba.
  2. Revisar el buzón de prueba.
- **Resultado esperado:** El link de recuperación llega al buzón de prueba.
- **Automatizable con Playwright:** Sí, cuando exista
