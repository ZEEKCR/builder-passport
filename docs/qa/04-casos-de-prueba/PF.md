# Casos de prueba · PF · Perfiles y consentimiento

[Volver al índice de casos de prueba](README.md)

Cada caso describe lo que **se espera**: precondiciones, datos, pasos y resultado esperado. Lo que realmente se ejecutó está en [`tests/e2e/`](../../../tests/e2e/README.md) y sus resultados en [08 · Reportes y evaluaciones](../08-reportes-y-evaluaciones/README.md).

## Resumen

| ID                      | Caso                                                              | Tipo                     | Prioridad |
| ----------------------- | ----------------------------------------------------------------- | ------------------------ | --------- |
| [CP-PF-001](#cp-pf-001) | Editar perfil con datos válidos                                   | Funcional                | [ALTA]    |
| [CP-PF-002](#cp-pf-002) | Bio de exactamente 280 caracteres                                 | Funcional                | [BAJA]    |
| [CP-PF-003](#cp-pf-003) | Bio de 281 caracteres rechazada (pantalla y servidor)             | Negativo                 | [BAJA]    |
| [CP-PF-004](#cp-pf-004) | `username` repetido                                               | Negativo                 | [MEDIA]   |
| [CP-PF-005](#cp-pf-005) | Dos registros simultáneos con el mismo `username`                 | Funcional (concurrencia) | [ALTA]    |
| [CP-PF-006](#cp-pf-006) | URL de link inválida                                              | Negativo                 | [MEDIA]   |
| [CP-PF-007](#cp-pf-007) | Link con esquema peligroso                                        | Seguridad                | [ALTA]    |
| [CP-PF-008](#cp-pf-008) | Habilidades: cero, una y muchas                                   | Funcional                | [MEDIA]   |
| [CP-PF-009](#cp-pf-009) | Editar el perfil de otra persona (solicitud directa)              | Seguridad                | [MEDIA]   |
| [CP-PF-010](#cp-pf-010) | Foto válida (JPG, PNG y WebP)                                     | Funcional                | [MEDIA]   |
| [CP-PF-011](#cp-pf-011) | Foto en el borde de 2 MB                                          | Funcional                | [ALTA]    |
| [CP-PF-012](#cp-pf-012) | Foto con formato no permitido o disfrazado                        | Seguridad                | [MEDIA]   |
| [CP-PF-013](#cp-pf-013) | Sin token de Blob                                                 | Funcional                | [BAJA]    |
| [CP-PF-014](#cp-pf-014) | Ver perfil público de otra persona                                | Funcional                | [MEDIA]   |
| [CP-PF-015](#cp-pf-015) | El perfil público no expone el correo                             | Seguridad                | [ALTA]    |
| [CP-PF-016](#cp-pf-016) | Perfil público sin sesión                                         | Seguridad                | [MEDIA]   |
| [CP-PF-017](#cp-pf-017) | `username` inexistente                                            | Negativo                 | [MEDIA]   |
| [CP-PF-018](#cp-pf-018) | Retirar y volver a aceptar el consentimiento                      | Funcional                | [ALTA]    |
| [CP-PF-019](#cp-pf-019) | Cambiar el consentimiento de otra persona (solicitud directa)     | Seguridad                | [ALTA]    |
| [CP-PF-020](#cp-pf-020) | Activar y desactivar "busco equipo"                               | Funcional                | [BAJA]    |
| [CP-PF-021](#cp-pf-021) | Perfil en celular y con teclado                                   | Accesibilidad            | [MEDIA]   |
| [CP-PF-022](#cp-pf-022) | Texto con código en nombre y bio                                  | Seguridad                | [MEDIA]   |
| [CP-PF-023](#cp-pf-023) | Al unirme a un equipo dejo de aparecer en «busco equipo»          | Funcional                | [BAJA]    |
| [CP-PF-024](#cp-pf-024) | Una solicitud directa no cambia el «busco equipo» de otra persona | Seguridad                | [MEDIA]   |

## Casos

### CP-PF-001

**Editar perfil con datos válidos**

> Comprobar que todos los campos editables se guardan

- **Verifica:** [HU-PF-01](../03-historias-de-usuario/PF.md#hu-pf-01) CA-1 (camino feliz: guardar cambios).
- **Requisitos:** [RF-PF-01a](../02-requisitos/PF.md#rf-pf-01a), [RF-PF-01b](../02-requisitos/PF.md#rf-pf-01b)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Ana con sesión y perfil recién creado.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir `/perfil`.
  2. Completar bio «QA de prueba», ciudad «Heredia», organización «ZEEK QA» y habilidades «Testing, Playwright».
  3. Completar los 3 links: `https://github.com/ejemplo-ana`, `https://www.linkedin.com/in/ejemplo-ana` y `https://ejemplo.com/ana` (portafolio).
  4. Guardar y recargar la página.
- **Resultado esperado:** Los 7 valores quedan guardados y se ven igual al recargar `/perfil` y en `/u/[username de Ana]`.
- **Automatizable con Playwright:** Sí

### CP-PF-002

**Bio de exactamente 280 caracteres**

> Comprobar el límite superior permitido

- **Verifica:** [HU-PF-01](../03-historias-de-usuario/PF.md#hu-pf-01) CA-2 (límite: bio 280 acepta / 281 rechaza).
- **Requisitos:** [RF-PF-02](../02-requisitos/PF.md#rf-pf-02)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [BAJA]
- **Precondiciones:** Participante con sesión.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir `/perfil`.
  2. Pegar en la bio un texto de exactamente 280 caracteres (ver Datos de prueba compartidos) y guardar.
  3. Recargar y contar los caracteres guardados (el caso de 281 es CP-PF-003).
- **Resultado esperado:** La bio de 280 caracteres se guarda completa: al recargar `/perfil` tiene los 280 caracteres, sin cortes ni mensaje de error.
- **Automatizable con Playwright:** Sí

### CP-PF-003

**Bio de 281 caracteres rechazada (pantalla y servidor)**

> Comprobar que la regla vive en el servidor

- **Verifica:** [HU-PF-01](../03-historias-de-usuario/PF.md#hu-pf-01) CA-2 (límite: bio 280 acepta / 281 rechaza).
- **Requisitos:** [RF-PF-02](../02-requisitos/PF.md#rf-pf-02)
- **Técnica:** Valores límite · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [BAJA]
- **Precondiciones:** Participante con sesión.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Intentar guardar 281 caracteres desde la pantalla.
  3. Enviar el mismo texto directo al servidor.
- **Resultado esperado:** Ambos rechazados; la bio anterior no cambia.
- **Automatizable con Playwright:** Sí

### CP-PF-004

**`username` repetido**

> Comprobar la unicidad del `username`

- **Verifica:** [HU-PF-01](../03-historias-de-usuario/PF.md#hu-pf-01) CA-3 (error: username repetido).
- **Requisitos:** [RF-PF-03](../02-requisitos/PF.md#rf-pf-03)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Ana ya tiene el `username` `ana_qa`.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto y abrir `/perfil`.
  2. Cambiar su `username` a `ana_qa` y guardar (si el campo es editable).
  3. Repetir con `ANA_QA` y con `ana_qa` (con espacios).
  4. Enviar `ana_qa` también directo al servidor.
- **Resultado esperado:** Rechazado; no quedan dos perfiles con el mismo `username`.
- **Automatizable con Playwright:** Sí

### CP-PF-005

**Dos registros simultáneos con el mismo `username`**

> Comprobar la unicidad cuando dos solicitudes llegan a la vez

- **Verifica:** [HU-PF-01](../03-historias-de-usuario/PF.md#hu-pf-01) CA-3 (error: username repetido); [HU-AU-01](../03-historias-de-usuario/AU.md#hu-au-01) CA-4 (error: username repetido se rechaza).
- **Requisitos:** [RF-PF-03](../02-requisitos/PF.md#rf-pf-03), [RF-AU-01a](../02-requisitos/AU.md#rf-au-01a)
- **Técnica:** Basado en experiencia y error · **Tipo:** Funcional (concurrencia) · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Sin sesión. Herramienta que pueda enviar dos solicitudes a la vez. El `username` `qa_carrera_NN` (NN en números; solo minúsculas, números y guion bajo) no existe.
- **Datos de prueba:** un correo nuevo `qa.nuevo+NN@ejemplo.com` (NN = número de la corrida). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Preparar dos registros con correos distintos (`qa.nuevo+NN-a@ejemplo.com` y `qa.nuevo+NN-b@ejemplo.com`) y el mismo `username` `qa_carrera_NN`.
  2. Enviar los dos al mismo tiempo (en Playwright: `Promise.all` con dos contextos).
  3. Anotar la respuesta de cada uno.
  4. Abrir `/u/qa_carrera_NN` para ver de quién quedó y contar en la base del preview cuántas cuentas tienen ese `username`.
- **Resultado esperado:** Solo una cuenta queda con `qa_carrera_NN`. La otra ve «Ese nombre de usuario ya está en uso.» y su cuenta no se crea.
- **Automatizable con Playwright:** Sí

### CP-PF-006

**URL de link inválida**

> Comprobar la validación de los links del perfil

- **Verifica:** [HU-PF-01](../03-historias-de-usuario/PF.md#hu-pf-01) CA-4 (error: URL inválida).
- **Requisitos:** [RF-PF-04](../02-requisitos/PF.md#rf-pf-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Ana con sesión y perfil guardado.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir `/perfil`.
  2. Poner en el link de GitHub el texto `hola`.
  3. Poner en el link de LinkedIn `linkedin/ana` (sin dominio).
  4. Guardar y anotar el mensaje; repetir los dos valores directo al servidor.
  5. Recargar `/perfil` y revisar que los links anteriores no cambiaron.
- **Resultado esperado:** Rechazado con mensaje en español; el perfil no cambia.
- **Automatizable con Playwright:** Sí

### CP-PF-007

**Link con esquema peligroso**

> Comprobar que un link no puede ejecutar código al hacer clic

- **Verifica:** [HU-PF-01](../03-historias-de-usuario/PF.md#hu-pf-01) CA-4 (error: URL inválida).
- **Requisitos:** [RF-PF-04](../02-requisitos/PF.md#rf-pf-04)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Participante con sesión.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir `/perfil`.
  2. En el link de portafolio (`portfolio_url`), escribir `javascript:alert(1)` y guardar. Anotar el mensaje.
  3. Como Beto, abrir `/u/[username de Ana]` y hacer clic en el link de portafolio, si aparece.
- **Resultado esperado:** Se rechaza al guardar o no se vuelve link clicable.
- **Automatizable con Playwright:** Sí

### CP-PF-008

**Habilidades: cero, una y muchas**

> Comprobar la lista de habilidades en los extremos

- **Verifica:** [HU-PF-01](../03-historias-de-usuario/PF.md#hu-pf-01) CA-1 (camino feliz: guardar cambios).
- **Requisitos:** [RF-PF-01a](../02-requisitos/PF.md#rf-pf-01a), [RF-PF-01b](../02-requisitos/PF.md#rf-pf-01b)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Participante con sesión.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir `/perfil`.
  2. Guardar sin ninguna habilidad y recargar.
  3. Guardar con una habilidad («Testing») y recargar.
  4. Guardar con 30 habilidades y recargar; anotar si hay un máximo y qué mensaje sale.
- **Resultado esperado:** Se guardan sin romper la pantalla; el máximo queda documentado.
- **Automatizable con Playwright:** Sí

### CP-PF-009

**Editar el perfil de otra persona (solicitud directa)**

> Comprobar que nadie edita perfiles ajenos

- **Verifica:** [HU-PF-01](../03-historias-de-usuario/PF.md#hu-pf-01) CA-5 (seguridad: solo edito el mío).
- **Requisitos:** [RF-PF-10](../02-requisitos/PF.md#rf-pf-10)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Beto con sesión. Se conoce el id de Carla.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Enviar directo al servidor la edición de perfil con el id de Carla y bio «Cambiada por Beto».
  3. Abrir `/u/[username de Carla]`.
- **Resultado esperado:** Se rechaza o solo cambia el perfil de Beto; la bio de Carla no cambia y la respuesta no trae datos de Carla.
- **Automatizable con Playwright:** Sí

### CP-PF-010

**Foto válida (JPG, PNG y WebP)**

> Comprobar los 3 formatos permitidos

- **Verifica:** [HU-PF-02](../03-historias-de-usuario/PF.md#hu-pf-02) CA-1 (camino feliz: PNG pequeño se guarda).
- **Requisitos:** [RF-PF-05a](../02-requisitos/PF.md#rf-pf-05a), [RF-PF-05b](../02-requisitos/PF.md#rf-pf-05b), [RF-PF-05c](../02-requisitos/PF.md#rf-pf-05c)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Participante con sesión y token de Blob en el preview.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir `/perfil`.
  2. Subir `foto-ok.png` y revisar que se vea la foto nueva.
  3. Repetir con un JPG (formato de imagen) y un WebP (formato de imagen), cada uno de menos de 2 MB.
- **Resultado esperado:** Se guardan y se ven en `/perfil` y `/u/[username]`.
- **Automatizable con Playwright:** Sí

### CP-PF-011

**Foto en el borde de 2 MB**

> Comprobar el tamaño máximo

- **Verifica:** [HU-PF-02](../03-historias-de-usuario/PF.md#hu-pf-02) CA-2 (límite: 2 MB + 1 byte se rechaza); [HU-PF-02](../03-historias-de-usuario/PF.md#hu-pf-02) CA-3 (por definir: exactamente 2 MB).
- **Requisitos:** [RF-PF-05a](../02-requisitos/PF.md#rf-pf-05a), [RF-PF-05b](../02-requisitos/PF.md#rf-pf-05b), [RF-PF-05c](../02-requisitos/PF.md#rf-pf-05c), [RNF-PF-02](../02-requisitos/PF.md#rnf-pf-02)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Archivos preparados según Datos de prueba compartidos: JPG de 1,9 MB, de exactamente 2 MB (2 097 152 bytes) y de 2,1 MB.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto y abrir `/perfil`.
  2. Subir el JPG de 1,9 MB y anotar el resultado.
  3. Repetir con el de 2 MB y con el de 2,1 MB.
  4. Repetir los tres directo al servidor.
- **Resultado esperado:** Menos de 2 MB: se acepta. Más de 2 MB: se rechaza. Exactamente 2 MB sin definir.
- **Automatizable con Playwright:** Sí

### CP-PF-012

**Foto con formato no permitido o disfrazado**

> Comprobar que el servidor revisa el tipo real

- **Verifica:** [HU-PF-02](../03-historias-de-usuario/PF.md#hu-pf-02) CA-4 (error: formato no permitido); [HU-PF-02](../03-historias-de-usuario/PF.md#hu-pf-02) CA-5 (seguridad: archivo disfrazado).
- **Requisitos:** [RF-PF-05a](../02-requisitos/PF.md#rf-pf-05a), [RF-PF-05b](../02-requisitos/PF.md#rf-pf-05b), [RF-PF-05c](../02-requisitos/PF.md#rf-pf-05c), [RNF-PF-02](../02-requisitos/PF.md#rnf-pf-02)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Beto ya tiene una foto. Archivos: un PDF, un GIF y un PDF renombrado a `.jpg`.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto y abrir `/perfil`.
  2. Subir cada archivo y anotar el mensaje.
  3. Subir los tres directo al servidor.
  4. Recargar `/perfil` y revisar la foto.
- **Resultado esperado:** Los tres se rechazan; la foto anterior no cambia.
- **Automatizable con Playwright:** Sí

### CP-PF-013

**Sin token de Blob**

> Comprobar que el perfil funciona sin foto

- **Verifica:** [HU-PF-02](../03-historias-de-usuario/PF.md#hu-pf-02) CA-6 (camino feliz: sin token de Blob).
- **Requisitos:** [RF-PF-06](../02-requisitos/PF.md#rf-pf-06), [RNF-PF-03](../02-requisitos/PF.md#rnf-pf-03)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [BAJA]
- **Precondiciones:** Ambiente de prueba sin `BLOB_READ_WRITE_TOKEN` (nunca producción).
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana y abrir `/perfil`.
  2. Cambiar la ciudad a «Cartago» y guardar.
  3. Intentar subir `foto-ok.png`.
  4. Recargar `/perfil`.
- **Resultado esperado:** El perfil se guarda; la foto no se puede subir y la pantalla no se rompe.
- **Automatizable con Playwright:** Sí

### CP-PF-014

**Ver perfil público de otra persona**

> Comprobar qué campos se muestran

- **Verifica:** [HU-PF-03](../03-historias-de-usuario/PF.md#hu-pf-03) CA-1 (camino feliz: con sesión ve datos públicos).
- **Requisitos:** [RF-PF-07](../02-requisitos/PF.md#rf-pf-07)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Carla con perfil completo (foto, bio, habilidades y links).
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Abrir `/u/[username de Carla]`.
  3. Anotar qué datos se ven.
- **Resultado esperado:** Se ven foto, bio, habilidades y links de Carla. Qué otros campos debe mostrar el perfil público está por definir (el plan no lo dice). Hoy `/u/[username]` muestra además nombre, ciudad, organización, nivel y si busca equipo, pero **no** el equipo: anotarlo sin marcarlo como falla.
- **Automatizable con Playwright:** Sí

### CP-PF-015

**El perfil público no expone el correo**

> Comprobar la privacidad en pantalla y en la respuesta del servidor

- **Verifica:** [HU-PF-03](../03-historias-de-usuario/PF.md#hu-pf-03) CA-4 (seguridad: la respuesta no trae el correo).
- **Requisitos:** [RF-PF-07](../02-requisitos/PF.md#rf-pf-07), [RNF-PF-01](../02-requisitos/PF.md#rnf-pf-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Carla con perfil completo; su correo es `carla@ejemplo.com`.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Abrir `/u/[username de Carla]` y buscar «carla@» con Ctrl+F.
  3. En las herramientas de desarrollador (F12), pestaña Red, buscar «carla@» en las respuestas de esa página.
- **Resultado esperado:** «carla@» no aparece ni en la página ni en ninguna respuesta de la pestaña Red.
- **Automatizable con Playwright:** Sí

### CP-PF-016

**Perfil público sin sesión**

> Comprobar que solo usuarios con sesión lo ven

- **Verifica:** [HU-PF-03](../03-historias-de-usuario/PF.md#hu-pf-03) CA-2 (seguridad: sin sesión va a /login).
- **Requisitos:** [RF-PF-07](../02-requisitos/PF.md#rf-pf-07)
- **Técnica:** Partición de equivalencia · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Sin sesión.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. En una ventana de incógnito, abrir `/u/[username de Carla]`.
  2. Pedir la misma página directo al servidor sin cookie.
  3. Anotar qué datos se ven en cada caso.
- **Resultado esperado:** Redirige a `/login` y no devuelve datos.
- **Automatizable con Playwright:** Sí

### CP-PF-017

**`username` inexistente**

> Comprobar qué se muestra si el perfil no existe

- **Verifica:** [HU-PF-03](../03-historias-de-usuario/PF.md#hu-pf-03) CA-3 (error: username que no existe).
- **Requisitos:** [RF-PF-07](../02-requisitos/PF.md#rf-pf-07)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Con sesión.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/u/no_existe_qa` (username que nadie tiene).
- **Resultado esperado:** Se muestra la página 404 (no encontrada) del sitio, sin error 500 (error del servidor). El plan no lo dice; hoy el código responde 404 cuando el username no existe.
- **Automatizable con Playwright:** Sí

### CP-PF-018

**Retirar y volver a aceptar el consentimiento**

> Comprobar que el cambio se guarda y afecta el filtro de exportación

- **Verifica:** [HU-PF-05](../03-historias-de-usuario/PF.md#hu-pf-05) CA-1 (camino feliz: retirar consentimiento); [HU-PF-05](../03-historias-de-usuario/PF.md#hu-pf-05) CA-2 (camino feliz: volver a aceptar).
- **Requisitos:** [RF-PF-09a](../02-requisitos/PF.md#rf-pf-09a), [RF-PF-09b](../02-requisitos/PF.md#rf-pf-09b)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Participante con consentimiento aceptado.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana, abrir `/perfil`, desmarcar el consentimiento, guardar y recargar.
  2. Como Admin de prueba, descargar el CSV con el filtro «solo con consentimiento» y buscar a Ana.
  3. Como Ana, volver a marcarlo y guardar.
  4. Como Admin de prueba, descargar otra vez y buscar a Ana.
- **Resultado esperado:** `accepted` cambia en cada paso y el filtro incluye o excluye a la persona según el estado.
- **Automatizable con Playwright:** Sí

### CP-PF-019

**Cambiar el consentimiento de otra persona (solicitud directa)**

> Comprobar que nadie cambia el consentimiento ajeno

- **Verifica:** [HU-PF-05](../03-historias-de-usuario/PF.md#hu-pf-05) CA-3 (seguridad: nadie cambia el de otro).
- **Requisitos:** [RF-PF-09a](../02-requisitos/PF.md#rf-pf-09a), [RF-PF-09b](../02-requisitos/PF.md#rf-pf-09b)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Carla no aceptó compartir sus datos. Beto con sesión. Se conoce el id de Carla.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Enviar directo al servidor el cambio de consentimiento con el id de Carla y valor «acepto».
  3. Iniciar sesión como Carla, abrir `/perfil` y revisar su consentimiento.
- **Resultado esperado:** La solicitud se rechaza o solo cambia el consentimiento de Beto; el de Carla sigue en «no acepto».
- **Automatizable con Playwright:** Sí

### CP-PF-020

**Activar y desactivar "busco equipo"**

> Comprobar que el interruptor se guarda y se refleja en la lista

- **Verifica:** [HU-PF-04](../03-historias-de-usuario/PF.md#hu-pf-04) CA-1 (camino feliz: activar me hace aparecer); [HU-PF-04](../03-historias-de-usuario/PF.md#hu-pf-04) CA-2 (camino feliz: desactivar me saca).
- **Requisitos:** [RF-PF-08](../02-requisitos/PF.md#rf-pf-08)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [BAJA]
- **Precondiciones:** Carla sin equipo y con «busco equipo» apagado.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Carla y abrir `/perfil`.
  2. Marcar «Busco equipo. Mi perfil aparece en la lista de personas disponibles.» y guardar.
  3. Abrir `/buscar-equipo` y buscar a Carla.
  4. Volver a `/perfil`, desmarcarlo, guardar y revisar `/buscar-equipo` otra vez.
- **Resultado esperado:** Carla aparece en `/buscar-equipo` al marcarlo y desaparece al desmarcarlo.
- **Automatizable con Playwright:** Sí

### CP-PF-021

**Perfil en celular y con teclado**

> Comprobar responsive y accesibilidad de `/perfil` y `/u/[username]`

- **Verifica:** ningún CA en particular: es un requisito de calidad que aplica a todas las HU del área (ver «Requisitos que cubre»).
- **Requisitos:** [RNF-PF-04](../02-requisitos/PF.md#rnf-pf-04), [RNF-PF-05](../02-requisitos/PF.md#rnf-pf-05)
- **Técnica:** Basado en experiencia y error · **Tipo:** Accesibilidad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Participante con sesión.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Revisar a 360 px.
  3. Recorrer con teclado.
  4. Verificar etiquetas y contraste AA.
- **Resultado esperado:** Todo usable y con etiqueta; sin desbordes. Qué cuenta como «AA cumplido» (herramienta y lector de pantalla) está por definir.
- **Automatizable con Playwright:** Parcial

### CP-PF-022

**Texto con código en nombre y bio**

> Comprobar que el texto no ejecuta código

- **Verifica:** [HU-PF-03](../03-historias-de-usuario/PF.md#hu-pf-03) CA-5 (seguridad: texto con código no se ejecuta).
- **Requisitos:** [RNF-PF-06](../02-requisitos/PF.md#rnf-pf-06)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Participante con sesión.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Guardar en bio `<script>alert(1)</script>`.
  3. Ver el perfil público desde otra cuenta.
- **Resultado esperado:** Se ve como texto plano, sin ventana emergente. Práctica de QA no escrita en el plan.
- **Automatizable con Playwright:** Sí

### CP-PF-023

**Al unirme a un equipo dejo de aparecer en «busco equipo»**

> Cubrir HU-PF-04 CA-3.

- **Verifica:** [HU-PF-04](../03-historias-de-usuario/PF.md#hu-pf-04) CA-3 (por definir: al unirme a un equipo).
- **Requisitos:** [RF-PF-08](../02-requisitos/PF.md#rf-pf-08)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [BAJA]
- **Precondiciones:** Carla sin equipo y con «busco equipo» activo. Team Alfa con cupo; se conoce su código.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto, abrir `/buscar-equipo` y confirmar que Carla aparece.
  2. Iniciar sesión como Carla, abrir `/equipo`, escribir el código de Team Alfa y presionar «Unirme».
  3. Como Beto, recargar `/buscar-equipo`.
  4. Como Carla, abrir `/perfil` y anotar cómo quedó el interruptor «busco equipo».
- **Resultado esperado:** Carla deja de aparecer en `/buscar-equipo`. Si el interruptor de su perfil debe apagarse solo está por definir.
- **Automatizable con Playwright:** Todavía no

### CP-PF-024

**Una solicitud directa no cambia el «busco equipo» de otra persona**

> Cubrir HU-PF-04 CA-4.

- **Verifica:** [HU-PF-04](../03-historias-de-usuario/PF.md#hu-pf-04) CA-4 (seguridad: solo cambio el mío).
- **Requisitos:** [RF-PF-08](../02-requisitos/PF.md#rf-pf-08)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Carla con «busco equipo» activo. Beto con sesión.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Enviar directo al servidor, con la sesión de Beto, el cambio de «busco equipo» a apagado agregando el id de Carla.
  3. Iniciar sesión como Carla y abrir `/perfil`.
- **Resultado esperado:** El «busco equipo» de Carla no cambia: el servidor usa la persona de la sesión (Beto).
- **Automatizable con Playwright:** Sí
