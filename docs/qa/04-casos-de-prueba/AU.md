# Casos de prueba · AU · Autenticación y permisos

[Volver al índice de casos de prueba](README.md)

Cada caso describe lo que **se espera**: precondiciones, datos, pasos y resultado esperado. Lo que realmente se ejecutó está en [`tests/e2e/`](../../../tests/e2e/README.md) y sus resultados en [08 · Reportes y evaluaciones](../08-reportes-y-evaluaciones/README.md).

## Resumen

| ID                      | Caso                                                                       | Tipo                | Prioridad |
| ----------------------- | -------------------------------------------------------------------------- | ------------------- | --------- |
| [CP-AU-001](#cp-au-001) | Registro válido                                                            | Funcional           | [ALTA]    |
| [CP-AU-002](#cp-au-002) | Contraseña de 7 caracteres rechazada                                       | Negativo            | [MEDIA]   |
| [CP-AU-003](#cp-au-003) | Contraseña de exactamente 8 caracteres aceptada                            | Funcional           | [MEDIA]   |
| [CP-AU-004](#cp-au-004) | Servidor rechaza contraseña corta (solicitud directa)                      | Seguridad           | [ALTA]    |
| [CP-AU-005](#cp-au-005) | Correo duplicado                                                           | Negativo            | [ALTA]    |
| [CP-AU-006](#cp-au-006) | Registro sin marcar el consentimiento                                      | Funcional           | [MEDIA]   |
| [CP-AU-007](#cp-au-007) | Intento de crearse como admin al registrarse                               | Seguridad           | [ALTA]    |
| [CP-AU-008](#cp-au-008) | Login válido y logout                                                      | Funcional           | [MEDIA]   |
| [CP-AU-009](#cp-au-009) | Login con contraseña incorrecta                                            | Negativo            | [MEDIA]   |
| [CP-AU-010](#cp-au-010) | Límite de intentos de login                                                | Seguridad           | [ALTA]    |
| [CP-AU-011](#cp-au-011) | La sesión cerrada ya no sirve                                              | Seguridad           | [ALTA]    |
| [CP-AU-012](#cp-au-012) | Restablecer contraseña con link válido                                     | Funcional           | [MEDIA]   |
| [CP-AU-013](#cp-au-013) | Link de restablecimiento inválido o reutilizado                            | Negativo            | [MEDIA]   |
| [CP-AU-014](#cp-au-014) | Restablecer con contraseña de 7 caracteres                                 | Funcional           | [MEDIA]   |
| [CP-AU-015](#cp-au-015) | Participante no entra a `/admin`                                           | Seguridad           | [ALTA]    |
| [CP-AU-016](#cp-au-016) | Participante no entra a `/jueces`                                          | Seguridad           | [ALTA]    |
| [CP-AU-017](#cp-au-017) | Solicitud directa a operaciones de admin y de juez                         | Seguridad           | [ALTA]    |
| [CP-AU-018](#cp-au-018) | Sin sesión, rutas de participante redirigen                                | Funcional           | [MEDIA]   |
| [CP-AU-019](#cp-au-019) | Juez y admin frente a rutas de otro rol                                    | Funcional           | [MEDIA]   |
| [CP-AU-020](#cp-au-020) | Aceptar invitación de juez vigente                                         | Funcional           | [MEDIA]   |
| [CP-AU-021](#cp-au-021) | Invitación vencida (borde de 7 días)                                       | Funcional           | [MEDIA]   |
| [CP-AU-022](#cp-au-022) | Invitación ya usada o con token inventado                                  | Seguridad           | [ALTA]    |
| [CP-AU-023](#cp-au-023) | Invitar sin ser admin (solicitud directa)                                  | Seguridad           | [ALTA]    |
| [CP-AU-024](#cp-au-024) | Participante sin equipo acepta invitación de juez                          | Funcional           | [ALTA]    |
| [CP-AU-025](#cp-au-025) | Participante con equipo acepta invitación de juez                          | Funcional           | [MEDIA]   |
| [CP-AU-026](#cp-au-026) | `seed:admin` crea al primer admin                                          | Funcional           | [MEDIA]   |
| [CP-AU-027](#cp-au-027) | `seed:admin` promueve una cuenta existente y se puede repetir              | Funcional           | [BAJA]    |
| [CP-AU-028](#cp-au-028) | "Copiar link" genera un link utilizable                                    | Funcional           | [ALTA]    |
| [CP-AU-029](#cp-au-029) | Textos en español con voseo en registro y login                            | Usabilidad (textos) | [BAJA]    |
| [CP-AU-030](#cp-au-030) | Accesibilidad y celular en pantallas de acceso                             | Accesibilidad       | [MEDIA]   |
| [CP-AU-031](#cp-au-031) | Sin claves ni contraseñas en el repositorio                                | Seguridad           | [MEDIA]   |
| [CP-AU-032](#cp-au-032) | Carga de registro y navegación con 150 personas                            | Rendimiento         | [MEDIA]   |
| [CP-AU-033](#cp-au-033) | Límite de intentos desde el formulario de `/login`                         | Seguridad           | [ALTA]    |
| [CP-AU-034](#cp-au-034) | Después del login vuelvo a la ruta interna que pedí (y nunca a otro sitio) | Seguridad           | [ALTA]    |
| [CP-AU-035](#cp-au-035) | Recuperar contraseña no revela si el correo tiene cuenta                   | Seguridad           | [ALTA]    |
| [CP-AU-036](#cp-au-036) | Con dominio de correo configurado, la invitación también llega por correo  | Funcional           | [MEDIA]   |
| [CP-AU-037](#cp-au-037) | `pnpm seed:admin` sin `SEED_ADMIN_EMAIL` no crea nada                      | Negativo            | [BAJA]    |
| [CP-AU-038](#cp-au-038) | `pnpm seed:admin` con el correo de un participante que tiene equipo        | Funcional           | [BAJA]    |

## Casos

### CP-AU-001

**Registro válido**

> Comprobar que un registro correcto crea cuenta `participant`, perfil con `username` único y registro de consentimiento

- **Verifica:** [HU-AU-01](../03-historias-de-usuario/AU.md#hu-au-01) CA-1 (camino feliz: registro válido crea cuenta participant + perfil).
- **Requisitos:** [RF-AU-01a](../02-requisitos/AU.md#rf-au-01a), [RF-AU-01b](../02-requisitos/AU.md#rf-au-01b), [RF-AU-04a](../02-requisitos/AU.md#rf-au-04a), [RF-AU-04b](../02-requisitos/AU.md#rf-au-04b)
- **Técnica:** Casos de uso · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Correo nuevo; sin sesión.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito); un correo nuevo `qa.nuevo+NN@ejemplo.com` (NN = número de la corrida). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. En una ventana de incógnito, abrir `/registro`.
  2. Escribir nombre «QA Nuevo», correo `qa.nuevo+NN@ejemplo.com`, username `qa_nuevo_NN` y contraseña `clave-QA-26` (11 caracteres).
  3. Marcar la casilla de consentimiento.
  4. Presionar el botón de registro y anotar a qué página llega.
  5. En la base del preview, revisar `users.role`, el `username` del perfil y la fila de `consents`.
- **Resultado esperado:** Cuenta con rol `participant`, perfil con `username` único y `consents` con `share_with_sponsors` aceptado. El destino después de registrarse queda sin verificar.
- **Automatizable con Playwright:** Sí

### CP-AU-002

**Contraseña de 7 caracteres rechazada**

> Comprobar el límite inferior de la contraseña en la pantalla

- **Verifica:** [HU-AU-01](../03-historias-de-usuario/AU.md#hu-au-01) CA-3 (límite: contraseña 7 rechaza / 8 acepta).
- **Requisitos:** [RF-AU-03](../02-requisitos/AU.md#rf-au-03), [RNF-AU-04](../02-requisitos/AU.md#rnf-au-04)
- **Técnica:** Valores límite · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Sin sesión.
- **Datos de prueba:** un correo nuevo `qa.nuevo+NN@ejemplo.com` (NN = número de la corrida). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. En una ventana de incógnito, abrir `/registro`.
  2. Completar nombre «QA Nuevo», correo `qa.nuevo+NN@ejemplo.com` y contraseña `clave67` (7 caracteres).
  3. Presionar el botón de registro y anotar el mensaje.
- **Resultado esperado:** Aparece «La contraseña debe tener al menos 8 caracteres.» (en voseo, sin inglés) y no se crea la cuenta.
- **Automatizable con Playwright:** Sí

### CP-AU-003

**Contraseña de exactamente 8 caracteres aceptada**

> Comprobar el límite exacto: 8 sí pasa

- **Verifica:** [HU-AU-01](../03-historias-de-usuario/AU.md#hu-au-01) CA-3 (límite: contraseña 7 rechaza / 8 acepta).
- **Requisitos:** [RF-AU-03](../02-requisitos/AU.md#rf-au-03)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Sin sesión. Correo sin cuenta.
- **Datos de prueba:** un correo nuevo `qa.nuevo+NN@ejemplo.com` (NN = número de la corrida). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Abrir `/registro`.
  2. Completar nombre «QA Nuevo», correo `qa.nuevo+NN@ejemplo.com` y contraseña `clave678` (exactamente 8 caracteres).
  3. Presionar el botón de registro.
  4. Cerrar sesión y volver a entrar en `/login` con esos datos.
- **Resultado esperado:** La cuenta se crea y el inicio de sesión del paso 4 funciona.
- **Automatizable con Playwright:** Sí

### CP-AU-004

**Servidor rechaza contraseña corta (solicitud directa)**

> Comprobar que la regla de 8 caracteres vive en el servidor y no solo en el formulario

- **Verifica:** [HU-AU-01](../03-historias-de-usuario/AU.md#hu-au-01) CA-3 (límite: contraseña 7 rechaza / 8 acepta).
- **Requisitos:** [RF-AU-03](../02-requisitos/AU.md#rf-au-03)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Sin sesión. Herramienta para solicitudes directas (Playwright `request`, Postman o `curl`).
- **Datos de prueba:** un correo nuevo `qa.nuevo+NN@ejemplo.com` (NN = número de la corrida). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Enviar `POST /api/auth/sign-up/email` con nombre «QA Nuevo», correo `qa.nuevo+NN@ejemplo.com` y contraseña `clave67` (7 caracteres), sin pasar por la pantalla.
  2. Anotar el código de respuesta y el mensaje.
  3. Intentar iniciar sesión en `/login` con ese correo y `clave67`.
  4. Repetir el paso 1 con otro correo (`qa.nuevo+NN-b@ejemplo.com`) y `clave678` (8 caracteres).
- **Resultado esperado:** La solicitud de 7 caracteres se rechaza, no se crea la cuenta y el inicio de sesión del paso 3 falla. La de 8 caracteres crea la cuenta. El mensaje exacto de la solicitud directa está por definir.
- **Automatizable con Playwright:** Sí

### CP-AU-005

**Correo duplicado**

> Comprobar que no se crean dos cuentas con el mismo correo (pantalla y servidor)

- **Verifica:** [HU-AU-01](../03-historias-de-usuario/AU.md#hu-au-01) CA-2 (error: correo repetido se rechaza).
- **Requisitos:** [RF-AU-02](../02-requisitos/AU.md#rf-au-02)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Existe la cuenta de Beto (`beto@ejemplo.com`). Sin sesión.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Abrir `/registro` en una ventana de incógnito.
  2. Completar el formulario con nombre «Beto Dos», correo `beto@ejemplo.com` y contraseña `clave-QA-2026`, y presionar el botón de registro.
  3. Anotar el mensaje que aparece y sacar una captura.
  4. Repetir el paso 2 con el correo `BETO@Ejemplo.com` (mismas letras, con mayúsculas).
  5. Enviar la misma solicitud de registro directo al servidor (`POST /api/auth/sign-up/email`) con `beto@ejemplo.com`.
  6. Contar las cuentas con ese correo (en la base de datos del preview o, cuando exista, en `/admin/participantes`).
- **Resultado esperado:** Los tres intentos se rechazan, sigue habiendo una sola cuenta de Beto y la pantalla muestra en voseo «Ya existe una cuenta con ese correo. Probá iniciar sesión.».
- **Automatizable con Playwright:** Sí

### CP-AU-006

**Registro sin marcar el consentimiento**

> Comprobar qué hace el sistema si la casilla queda sin marcar

- **Verifica:** [HU-AU-01](../03-historias-de-usuario/AU.md#hu-au-01) CA-6 (por definir: casilla sin marcar).
- **Requisitos:** [RF-AU-01a](../02-requisitos/AU.md#rf-au-01a), [RF-AU-01b](../02-requisitos/AU.md#rf-au-01b)
- **Técnica:** Tabla de decisión · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Sin sesión.
- **Datos de prueba:** un correo nuevo `qa.nuevo+NN@ejemplo.com` (NN = número de la corrida); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. En una ventana de incógnito, abrir `/registro`.
  2. Completar los datos con `qa.nuevo+NN@ejemplo.com` y `clave-QA-2026`, sin marcar la casilla de consentimiento, y presionar el botón de registro.
  3. Si la cuenta se creó, revisar en la base su fila en `consents`.
  4. Como Admin de prueba, descargar el CSV de personas con el filtro «solo con consentimiento» y buscar ese correo.
- **Resultado esperado:** Resultado por definir: o se bloquea el registro o se guarda `accepted` en falso. Caso en espera.
- **Automatizable con Playwright:** Todavía no

### CP-AU-007

**Intento de crearse como admin al registrarse**

> Comprobar que nadie puede elegir su propio rol

- **Verifica:** [HU-AU-01](../03-historias-de-usuario/AU.md#hu-au-01) CA-5 (seguridad: nadie elige su rol al registrarse).
- **Requisitos:** [RF-AU-01a](../02-requisitos/AU.md#rf-au-01a), [RF-AU-01b](../02-requisitos/AU.md#rf-au-01b), [RF-AU-07](../02-requisitos/AU.md#rf-au-07)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Sin sesión. Herramienta para solicitudes directas.
- **Datos de prueba:** un correo nuevo `qa.nuevo+NN@ejemplo.com` (NN = número de la corrida); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Enviar `POST /api/auth/sign-up/email` con correo `qa.nuevo+NN@ejemplo.com`, contraseña `clave-QA-2026` y un campo extra `"role": "admin"`.
  2. Repetir con `qa.nuevo+NN-j@ejemplo.com` y `"role": "judge"`.
  3. Iniciar sesión con cada cuenta nueva e intentar abrir `/admin` y `/jueces`.
  4. Como Admin de prueba, o en la base del preview, revisar `users.role` de las dos cuentas.
- **Resultado esperado:** Las dos cuentas quedan con rol `participant`; `/admin` y `/jueces` responden 404 para ellas.
- **Automatizable con Playwright:** Sí

### CP-AU-008

**Login válido y logout**

> Comprobar el ciclo básico de sesión

- **Verifica:** [HU-AU-02](../03-historias-de-usuario/AU.md#hu-au-02) CA-1 (camino feliz: login correcto entra); [HU-AU-02](../03-historias-de-usuario/AU.md#hu-au-02) CA-4 (camino feliz: logout invalida la sesión).
- **Requisitos:** [RF-AU-05a](../02-requisitos/AU.md#rf-au-05a), [RF-AU-05b](../02-requisitos/AU.md#rf-au-05b), [RF-AU-05c](../02-requisitos/AU.md#rf-au-05c)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Participante existente.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto (`beto@ejemplo.com`, `clave-QA-2026`).
  2. Abrir `/perfil`.
  3. Cerrar sesión desde el menú.
  4. Volver a abrir `/perfil`.
- **Resultado esperado:** Con sesión se ve el perfil; tras cerrar sesión, `/perfil` redirige a `/login`.
- **Automatizable con Playwright:** Sí

### CP-AU-009

**Login con contraseña incorrecta**

> Comprobar que el login falla con datos malos y sin revelar si el correo existe

- **Verifica:** [HU-AU-02](../03-historias-de-usuario/AU.md#hu-au-02) CA-2 (error: mensaje igual para correo o clave mal).
- **Requisitos:** [RF-AU-05a](../02-requisitos/AU.md#rf-au-05a), [RF-AU-05b](../02-requisitos/AU.md#rf-au-05b), [RF-AU-05c](../02-requisitos/AU.md#rf-au-05c), [RNF-AU-04](../02-requisitos/AU.md#rnf-au-04)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Existe la cuenta de Beto. Sin sesión.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Abrir `/login`, escribir `beto@ejemplo.com` y la contraseña `clave-mala-1`, y presionar el botón de entrar.
  2. Repetir con `nadie+NN@ejemplo.com` y `clave-QA-2026`.
  3. Comparar los dos mensajes.
- **Resultado esperado:** Los dos intentos fallan con el mismo mensaje, que no dice cuál de los dos datos está mal; hoy el código muestra «Correo o contraseña incorrectos.» (buena práctica de QA, no regla escrita en el plan).
- **Automatizable con Playwright:** Sí

### CP-AU-010

**Límite de intentos de login**

> Comprobar que existe bloqueo por intentos repetidos

- **Verifica:** [HU-AU-02](../03-historias-de-usuario/AU.md#hu-au-02) CA-3 (límite: límite de intentos).
- **Requisitos:** [RF-AU-05a](../02-requisitos/AU.md#rf-au-05a), [RF-AU-05b](../02-requisitos/AU.md#rf-au-05b), [RF-AU-05c](../02-requisitos/AU.md#rf-au-05c), [RNF-AU-03](../02-requisitos/AU.md#rnf-au-03)
- **Técnica:** Valores límite · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Existe la cuenta de Beto. Límite encendido con la configuración del código: 5 intentos por minuto en `/sign-in/email`.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Desde una herramienta de solicitudes (Playwright `request`, Postman o `curl`), enviar `POST /api/auth/sign-in/email` con `beto@ejemplo.com` y la contraseña `clave-mala-1`.
  2. Repetir la misma solicitud hasta completar 8, todas dentro del mismo minuto, y anotar el código de respuesta de cada una.
  3. Esperar 61 segundos y enviar una vez más con la contraseña correcta.
- **Resultado esperado:** Las solicitudes 1 a 5 responden 401 (credenciales incorrectas) y de la 6 en adelante 429 (demasiados intentos). Después de esperar el minuto, la contraseña correcta entra (200).
- **Automatizable con Playwright:** Sí

### CP-AU-011

**La sesión cerrada ya no sirve**

> Comprobar que tras logout no se puede usar la sesión vieja

- **Verifica:** [HU-AU-02](../03-historias-de-usuario/AU.md#hu-au-02) CA-4 (camino feliz: logout invalida la sesión).
- **Requisitos:** [RF-AU-05a](../02-requisitos/AU.md#rf-au-05a), [RF-AU-05b](../02-requisitos/AU.md#rf-au-05b), [RF-AU-05c](../02-requisitos/AU.md#rf-au-05c)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Herramienta para solicitudes directas.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto y copiar la cookie de sesión desde las herramientas de desarrollador (F12).
  2. Cerrar sesión desde la app.
  3. Pedir `/perfil` (o los datos del perfil) directo al servidor usando la cookie vieja.
- **Resultado esperado:** La solicitud con la cookie vieja no devuelve el perfil de Beto: responde igual que sin sesión (manda a `/login`).
- **Automatizable con Playwright:** Sí

### CP-AU-012

**Restablecer contraseña con link válido**

> Comprobar el flujo de recuperación completo

- **Verifica:** [HU-AU-03](../03-historias-de-usuario/AU.md#hu-au-03) CA-1 (camino feliz: link válido cambia la contraseña).
- **Requisitos:** [RF-AU-06](../02-requisitos/AU.md#rf-au-06)
- **Técnica:** Casos de uso · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Existe la cuenta de Beto. Mientras no haya dominio de correo, el link lo genera el Admin de prueba.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Abrir `/recuperar` y pedir el link para `beto@ejemplo.com` (o pedir al Admin de prueba que lo genere).
  2. Abrir el link `/restablecer/[token]`.
  3. Escribir la contraseña nueva `clave-QA-2027` dos veces y guardar.
  4. Iniciar sesión como Beto con `clave-QA-2027` y después intentar con `clave-QA-2026`.
  5. Al terminar, volver a dejar la contraseña de Beto en `clave-QA-2026` para los demás casos.
- **Resultado esperado:** La contraseña nueva funciona y la anterior ya no.
- **Automatizable con Playwright:** Sí

### CP-AU-013

**Link de restablecimiento inválido o reutilizado**

> Comprobar que un token malo o ya usado no sirve

- **Verifica:** [HU-AU-03](../03-historias-de-usuario/AU.md#hu-au-03) CA-3 (error: link usado o vencido).
- **Requisitos:** [RF-AU-06](../02-requisitos/AU.md#rf-au-06)
- **Técnica:** Basado en experiencia y error · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Beto pidió un link de restablecimiento y ya lo usó (se conoce el link). Sin sesión.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Abrir otra vez el link ya usado `/restablecer/[token]`.
  2. Abrir `/restablecer/token-inventado-123`.
  3. En cada uno, intentar guardar la contraseña nueva `clave-QA-2027` (en pantalla y directo al servidor).
  4. Intentar iniciar sesión como Beto con `clave-QA-2026`.
- **Resultado esperado:** Los dos links se rechazan (hoy el código muestra «El link venció o ya se usó. Pedí uno nuevo.» cuando Better Auth responde que el token no sirve; «El link no es válido. Pedí uno nuevo.» solo sale si el link no trae token), ninguna contraseña cambia y Beto sigue entrando con `clave-QA-2026`. El texto oficial está por definir.
- **Automatizable con Playwright:** Sí

### CP-AU-014

**Restablecer con contraseña de 7 caracteres**

> Comprobar que el mínimo de 8 también aplica al restablecer

- **Verifica:** [HU-AU-03](../03-historias-de-usuario/AU.md#hu-au-03) CA-4 (límite: contraseña nueva de 7).
- **Requisitos:** [RF-AU-03](../02-requisitos/AU.md#rf-au-03), [RF-AU-06](../02-requisitos/AU.md#rf-au-06)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Beto acaba de pedir un link de restablecimiento válido y no lo usó.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Abrir el link `/restablecer/[token]`.
  2. Enviar directo al servidor el restablecimiento con la contraseña `clave67` (7 caracteres).
  3. Iniciar sesión como Beto con `clave-QA-2026`.
- **Resultado esperado:** Rechazado y la contraseña no cambia.
- **Automatizable con Playwright:** Sí

### CP-AU-015

**Participante no entra a `/admin`**

> Comprobar que el panel de admin no es visible para un participante

- **Verifica:** [HU-AU-06](../03-historias-de-usuario/AU.md#hu-au-06) CA-1 (seguridad: participante ve 404).
- **Requisitos:** [RF-AU-08a](../02-requisitos/AU.md#rf-au-08a), [RF-AU-08b](../02-requisitos/AU.md#rf-au-08b), [RF-AU-08c](../02-requisitos/AU.md#rf-au-08c)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Beto con sesión iniciada (participante).
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Escribir en la barra de direcciones `/admin` y presionar Enter.
  3. Anotar lo que se ve y sacar una captura.
  4. Repetir con `/admin/exportar` y `/jueces`.
- **Resultado esperado:** Las tres direcciones muestran la página 404 (página no encontrada), no una pantalla de «sin permiso» ni datos del panel.
- **Automatizable con Playwright:** Sí

### CP-AU-016

**Participante no entra a `/jueces`**

> Comprobar que las pantallas de jueces no son visibles para un participante

- **Verifica:** [HU-AU-06](../03-historias-de-usuario/AU.md#hu-au-06) CA-1 (seguridad: participante ve 404).
- **Requisitos:** [RF-AU-08a](../02-requisitos/AU.md#rf-au-08a), [RF-AU-08b](../02-requisitos/AU.md#rf-au-08b), [RF-AU-08c](../02-requisitos/AU.md#rf-au-08c)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Beto (participante) con sesión.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Abrir `/jueces`.
  3. Abrir `/jueces/[id de cualquier proyecto]`.
- **Resultado esperado:** Las dos muestran la página 404 (página no encontrada) y ningún dato de proyectos ni de notas.
- **Automatizable con Playwright:** Sí

### CP-AU-017

**Solicitud directa a operaciones de admin y de juez**

> Comprobar que el servidor verifica el rol en cada operación, no solo en la ruta de pantalla

- **Verifica:** [HU-AU-06](../03-historias-de-usuario/AU.md#hu-au-06) CA-3 (seguridad: operación directa rechazada).
- **Requisitos:** [RF-AU-08a](../02-requisitos/AU.md#rf-au-08a), [RF-AU-08b](../02-requisitos/AU.md#rf-au-08b), [RF-AU-08c](../02-requisitos/AU.md#rf-au-08c), [RNF-AU-01](../02-requisitos/AU.md#rnf-au-01)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Beto con sesión iniciada. Herramienta para solicitudes directas que use la cookie de sesión de Beto.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Copiar la cookie de sesión del navegador a la herramienta de solicitudes (o usar el `request` del mismo contexto de Playwright).
  3. Enviar directo las operaciones de admin y de juez que existan en el preview: exportar CSV (valores separados por comas), invitar un juez y guardar una nota.
  4. Anotar el código de respuesta de cada una y revisar que no se haya creado ninguna invitación ni nota.
- **Resultado esperado:** Todas se rechazan, no cambia ningún dato y ninguna respuesta trae datos de otras personas. El código exacto (404 o 403) está por definir. Las operaciones que todavía no existen se anotan como «no aplica hoy».
- **Automatizable con Playwright:** Sí

### CP-AU-018

**Sin sesión, rutas de participante redirigen**

> Comprobar la redirección a `/login`

- **Verifica:** [HU-AU-06](../03-historias-de-usuario/AU.md#hu-au-06) CA-2 (camino feliz: sin sesión va a /login).
- **Requisitos:** [RF-AU-08a](../02-requisitos/AU.md#rf-au-08a), [RF-AU-08b](../02-requisitos/AU.md#rf-au-08b), [RF-AU-08c](../02-requisitos/AU.md#rf-au-08c)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Sin sesión.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. En una ventana de incógnito, abrir `/perfil` y anotar a dónde lleva.
  2. Repetir con `/equipo`, `/proyecto` y `/proyectos`.
- **Resultado esperado:** Todas redirigen a `/login`. Hoy `/proyecto` y `/proyectos` todavía no existen en `07db48a` y responden 404 (página no encontrada): anotarlo sin marcarlo como falla y repetir esas dos cuando existan.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AU-019

**Juez y admin frente a rutas de otro rol**

> Comprobar que el juez no entra a `/admin` y qué ve el admin en `/jueces`

- **Verifica:** [HU-AU-06](../03-historias-de-usuario/AU.md#hu-au-06) CA-4 (por definir: admin en /jueces).
- **Requisitos:** [RF-AU-08a](../02-requisitos/AU.md#rf-au-08a), [RF-AU-08b](../02-requisitos/AU.md#rf-au-08b), [RF-AU-08c](../02-requisitos/AU.md#rf-au-08c)
- **Técnica:** Tabla de decisión · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Un juez y un admin con sesión.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura y abrir `/admin`.
  2. Iniciar sesión como Admin de prueba y abrir `/jueces`.
  3. Anotar lo que ve cada uno.
- **Resultado esperado:** Laura en `/admin`: 404 (página no encontrada). Admin en `/jueces`: el plan no lo decide; hoy el código responde 404 porque `/jueces` solo admite el rol `judge`.
- **Automatizable con Playwright:** Todavía no

### CP-AU-020

**Aceptar invitación de juez vigente**

> Comprobar el alta de un juez por invitación

- **Verifica:** [HU-AU-04](../03-historias-de-usuario/AU.md#hu-au-04) CA-1 (camino feliz: invitación vigente crea cuenta judge).
- **Requisitos:** [RF-AU-07](../02-requisitos/AU.md#rf-au-07), [RF-AU-09b](../02-requisitos/AU.md#rf-au-09b), [RF-AU-09c](../02-requisitos/AU.md#rf-au-09c), [RF-AU-11](../02-requisitos/AU.md#rf-au-11)
- **Técnica:** Casos de uso · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Invitación de juez creada por un admin hace menos de 7 días.
- **Datos de prueba:** un correo nuevo `qa.nuevo+NN@ejemplo.com` (NN = número de la corrida); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Como Admin de prueba, crear en `/admin/jueces` una invitación de juez para `qa.nuevo+NN@ejemplo.com` y copiar el link.
  2. En una ventana de incógnito, abrir el link `/invitacion/[token]`.
  3. Crear la contraseña `clave-QA-2026` y aceptar.
  4. Iniciar sesión con esa cuenta y abrir `/jueces`.
- **Resultado esperado:** Cuenta con rol `judge`, `judge_assignments` creado, `accepted_at` guardado; entra a `/jueces`.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AU-021

**Invitación vencida (borde de 7 días)**

> Comprobar el vencimiento a los 7 días

- **Verifica:** [HU-AU-04](../03-historias-de-usuario/AU.md#hu-au-04) CA-2 (límite: vence a los 7 días).
- **Requisitos:** [RF-AU-09b](../02-requisitos/AU.md#rf-au-09b), [RF-AU-09c](../02-requisitos/AU.md#rf-au-09c)
- **Técnica:** Valores límite · **Tipo:** Funcional · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Invitaciones con `expires_at` simulado: faltan 1 minuto, justo vencida, vencida hace 1 día.
- **Datos de prueba:** un correo nuevo `qa.nuevo+NN@ejemplo.com` (NN = número de la corrida); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Pedir a quien administra el preview que deje tres invitaciones con `expires_at` en: dentro de 1 minuto, ahora mismo y hace 1 día.
  2. En una ventana de incógnito, abrir cada link y aceptar con un correo nuevo distinto (`qa.nuevo+NN-a@ejemplo.com`, `-b` y `-c`).
  3. Anotar el resultado de cada una.
- **Resultado esperado:** La vigente se acepta; las vencidas se rechazan y no cambian la cuenta.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AU-022

**Invitación ya usada o con token inventado**

> Comprobar que un token no se reutiliza ni se adivina

- **Verifica:** [HU-AU-04](../03-historias-de-usuario/AU.md#hu-au-04) CA-3 (error: invitación usada o inexistente).
- **Requisitos:** [RF-AU-09b](../02-requisitos/AU.md#rf-au-09b), [RF-AU-09c](../02-requisitos/AU.md#rf-au-09c)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** El Admin de prueba ya creó una invitación y alguien la aceptó (invitación usada). Se conoce su link.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. En una ventana de incógnito, abrir el link de la invitación ya usada.
  2. Abrir el mismo link cambiando la última letra del token (token inventado).
  3. Enviar directo al servidor la aceptación de cada token con correo `qa.nuevo+NN@ejemplo.com` y contraseña `clave-QA-2026`.
  4. Revisar si apareció alguna cuenta con ese correo.
- **Resultado esperado:** Los dos links muestran que la invitación no es válida y las dos solicitudes directas se rechazan; no se crea ni cambia ninguna cuenta. El texto exacto está por definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AU-023

**Invitar sin ser admin (solicitud directa)**

> Comprobar que solo un admin puede crear invitaciones

- **Verifica:** [HU-AU-05](../03-historias-de-usuario/AU.md#hu-au-05) CA-3 (seguridad: solo el admin invita).
- **Requisitos:** [RF-AU-09a](../02-requisitos/AU.md#rf-au-09a)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Beto (participante) y Laura (jueza) con sesión, cada uno en su ventana. Herramienta para solicitudes directas.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Laura (`laura@ejemplo.com`, jueza asignada al evento); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Con la sesión de Beto, enviar directo la creación de una invitación para el rol `admin` con correo `qa.nuevo+NN@ejemplo.com`.
  3. Repetir los pasos 1 y 2 como Laura.
  4. Como Admin de prueba, abrir `/admin/jueces` y revisar la lista de invitaciones.
- **Resultado esperado:** Las dos solicitudes se rechazan y no aparece ninguna invitación nueva en la lista.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AU-024

**Participante sin equipo acepta invitación de juez**

> Comprobar el cambio de rol `participant` → `judge`

- **Verifica:** [HU-AU-04](../03-historias-de-usuario/AU.md#hu-au-04) CA-4 (camino feliz: participante sin equipo pasa a juez).
- **Requisitos:** [RF-AU-10](../02-requisitos/AU.md#rf-au-10), [RF-AU-11](../02-requisitos/AU.md#rf-au-11)
- **Técnica:** Transición de estados · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** El Admin de prueba creó una invitación de juez para `carla@ejemplo.com`. Carla es participante sin equipo.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Carla.
  2. Abrir el link de la invitación y aceptarla.
  3. Abrir `/jueces` y `/equipo`.
- **Resultado esperado:** El rol de Carla cambia a `judge` y se crea su `judge_assignments`: `/jueces` abre y `/equipo` responde 404.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AU-025

**Participante con equipo acepta invitación de juez**

> Comprobar la regla "primero un admin lo saca del equipo"

- **Verifica:** [HU-AU-04](../03-historias-de-usuario/AU.md#hu-au-04) CA-5 (por definir: participante con equipo).
- **Requisitos:** [RF-AU-10](../02-requisitos/AU.md#rf-au-10)
- **Técnica:** Tabla de decisión · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Beto es member de Team Alfa. El Admin de prueba creó una invitación de juez para `beto@ejemplo.com`.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto.
  2. Abrir el link de la invitación y aceptarla.
  3. Revisar `users.role` de Beto y si sigue en `team_members` de Team Alfa.
- **Resultado esperado:** No debe quedar alguien que sea juez y miembro de un equipo a la vez.
- **Automatizable con Playwright:** Todavía no

### CP-AU-026

**`seed:admin` crea al primer admin**

> Comprobar el script del primer admin

- **Verifica:** [HU-AU-07](../03-historias-de-usuario/AU.md#hu-au-07) CA-1 (camino feliz: crea admin si no hay cuenta).
- **Requisitos:** [RF-AU-12](../02-requisitos/AU.md#rf-au-12)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Script (terminal).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Base vacía y `SEED_ADMIN_EMAIL` en un ambiente de prueba, nunca en producción real sin acordar.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. En un preview con la base vacía (nunca producción), ejecutar `SEED_ADMIN_EMAIL=admin@ejemplo.com pnpm seed:admin`.
  2. Iniciar sesión en `/login` como Admin de prueba y abrir `/admin`.
- **Resultado esperado:** Existe un admin y puede abrir `/admin`.
- **Automatizable con Playwright:** No

### CP-AU-027

**`seed:admin` promueve una cuenta existente y se puede repetir**

> Comprobar que promueve y que ejecutarlo dos veces no duplica

- **Verifica:** [HU-AU-07](../03-historias-de-usuario/AU.md#hu-au-07) CA-2 (camino feliz: promueve cuenta existente); [HU-AU-07](../03-historias-de-usuario/AU.md#hu-au-07) CA-4 (límite: correr dos veces no duplica).
- **Requisitos:** [RF-AU-12](../02-requisitos/AU.md#rf-au-12)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Script (terminal).
- **Prioridad:** [BAJA]
- **Precondiciones:** Carla ya tiene cuenta de participante. Preview, nunca producción.
- **Datos de prueba:** Carla (`carla@ejemplo.com`, participante sin equipo, «busco equipo» activo); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Ejecutar `SEED_ADMIN_EMAIL=carla@ejemplo.com pnpm seed:admin` dos veces seguidas.
  2. Contar en la base las cuentas con `carla@ejemplo.com` y revisar su rol.
- **Resultado esperado:** Una sola cuenta con rol `admin`.
- **Automatizable con Playwright:** No

### CP-AU-028

**"Copiar link" genera un link utilizable**

> Comprobar que el botón entrega un link que funciona sin correo

- **Verifica:** [HU-AU-05](../03-historias-de-usuario/AU.md#hu-au-05) CA-2 (camino feliz: Copiar link funciona); [HU-AU-05](../03-historias-de-usuario/AU.md#hu-au-05) CA-1 (camino feliz: crear invitación de 7 días).
- **Requisitos:** [RF-AU-09a](../02-requisitos/AU.md#rf-au-09a), [RF-AU-13a](../02-requisitos/AU.md#rf-au-13a), [RF-AU-13b](../02-requisitos/AU.md#rf-au-13b)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Admin de prueba con sesión. El dominio de correo todavía no está conectado.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba y abrir `/admin/jueces`.
  2. Crear una invitación de juez para `qa.nuevo+NN@ejemplo.com`.
  3. Presionar «Copiar link» y pegarlo en un bloc de notas.
  4. Abrir el link pegado en una ventana de incógnito.
- **Resultado esperado:** El link copiado abre `/invitacion/[token]` con el token de esa invitación y permite aceptarla.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AU-029

**Textos en español con voseo en registro y login**

> Comprobar el tono de los mensajes

- **Verifica:** ningún CA en particular: es un requisito de calidad que aplica a todas las HU del área (ver «Requisitos que cubre»).
- **Requisitos:** [RNF-AU-04](../02-requisitos/AU.md#rnf-au-04)
- **Técnica:** Basado en experiencia y error · **Tipo:** Usabilidad (textos) · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [BAJA]
- **Precondiciones:** Pantallas de `/registro`, `/login`, `/recuperar`.
- **Datos de prueba:** un correo nuevo `qa.nuevo+NN@ejemplo.com` (NN = número de la corrida). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Revisar títulos, botones y mensajes de error.
- **Resultado esperado:** Español de Costa Rica con voseo, sin mezclar tuteo.
- **Automatizable con Playwright:** Parcial

### CP-AU-030

**Accesibilidad y celular en pantallas de acceso**

> Comprobar etiquetas, teclado y 360 px

- **Verifica:** ningún CA en particular: es un requisito de calidad que aplica a todas las HU del área (ver «Requisitos que cubre»).
- **Requisitos:** [RNF-AU-05](../02-requisitos/AU.md#rnf-au-05), [RNF-AU-06](../02-requisitos/AU.md#rnf-au-06)
- **Técnica:** Basado en experiencia y error · **Tipo:** Accesibilidad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Pantallas de acceso.
- **Datos de prueba:** No usa personas: se recorren `/registro`, `/login` y `/recuperar` sin sesión, en una ventana de incógnito.
- **Pasos:**
  1. Recorrer los formularios solo con teclado.
  2. Revisar que cada campo tenga etiqueta.
  3. Probar a 360 px de ancho.
  4. Revisar el contraste de textos y botones con una herramienta de contraste (por ejemplo, la de las herramientas del navegador, F12) y anotar lo que no llegue a AA.
- **Resultado esperado:** Todo se puede completar con teclado, campos con etiqueta, contraste AA, sin desbordes. Qué cuenta como «AA cumplido» (herramienta y lector de pantalla) está por definir.
- **Automatizable con Playwright:** Parcial

### CP-AU-031

**Sin claves ni contraseñas en el repositorio**

> Comprobar que no hay secretos en el código y que `.env.example` no trae valores reales

- **Verifica:** ningún CA en particular: es un requisito de calidad que aplica a todas las HU del área (ver «Requisitos que cubre»).
- **Requisitos:** [RNF-AU-02](../02-requisitos/AU.md#rnf-au-02)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Revisión (sin pantalla ni API).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Acceso de lectura al repo público.
- **Datos de prueba:** No usa personas: es una revisión del repositorio (archivos y flujo de trabajo de GitHub).
- **Pasos:**
  1. Revisar `.env.example`.
  2. Buscar valores reales de `DATABASE_URL`, `BETTER_AUTH_SECRET`, `RESEND_API_KEY` y `BLOB_READ_WRITE_TOKEN` en el código y el historial reciente.
  3. Confirmar que gitleaks corre en el flujo de trabajo.
- **Resultado esperado:** Solo nombres de variables, sin valores; gitleaks activo.
- **Automatizable con Playwright:** No

### CP-AU-032

**Carga de registro y navegación con 150 personas**

> Comprobar que registro y navegación aguantan la escala esperada

- **Verifica:** ningún CA en particular: es un requisito de calidad que aplica a todas las HU del área (ver «Requisitos que cubre»).
- **Requisitos:** [RNF-AU-07](../02-requisitos/AU.md#rnf-au-07)
- **Técnica:** Basado en experiencia y error · **Tipo:** Rendimiento · **Nivel:** Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Preview (nunca producción con datos reales); 150 usuarios virtuales.
- **Datos de prueba:** un correo nuevo `qa.nuevo+NN@ejemplo.com` (NN = número de la corrida). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Simular 150 personas navegando y registrándose con k6.
  2. Anotar tiempos de respuesta y errores.
- **Resultado esperado:** Resultado documentado. Umbral de pase o fallo sin definir.
- **Automatizable con Playwright:** No

### CP-AU-033

**Límite de intentos desde el formulario de `/login`**

> Comprobar que una persona que usa la pantalla también se frena al pasar el límite.

- **Verifica:** [HU-AU-02](../03-historias-de-usuario/AU.md#hu-au-02) CA-3 (límite: límite de intentos).
- **Requisitos:** [RF-AU-05a](../02-requisitos/AU.md#rf-au-05a), [RF-AU-05b](../02-requisitos/AU.md#rf-au-05b), [RF-AU-05c](../02-requisitos/AU.md#rf-au-05c), [RNF-AU-03](../02-requisitos/AU.md#rnf-au-03)
- **Técnica:** Valores límite · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Existe la cuenta de Beto (contraseña correcta `clave-QA-2026`). Sin sesión. Límite del código: 5 intentos por minuto.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Abrir `/login` en una ventana de incógnito.
  2. Escribir `beto@ejemplo.com` y la contraseña `clave-mala-1`, y presionar el botón de entrar.
  3. Repetir el paso 2 cinco veces más (6 intentos en total) dentro del mismo minuto, y anotar el mensaje de cada intento.
  4. Sin esperar, escribir la contraseña correcta `clave-QA-2026` y presionar el botón de entrar.
- **Resultado esperado:** Del primer al quinto intento aparece «Correo o contraseña incorrectos.». En el sexto aparece «Demasiados intentos. Esperá un minuto y volvé a intentar.». La contraseña correcta tampoco entra hasta que pase el minuto.
- **Automatizable con Playwright:** Sí

### CP-AU-034

**Después del login vuelvo a la ruta interna que pedí (y nunca a otro sitio)**

> Cubrir HU-AU-02 CA-5.

- **Verifica:** [HU-AU-02](../03-historias-de-usuario/AU.md#hu-au-02) CA-5 (seguridad: volver a una ruta interna tras el login).
- **Requisitos:** [RF-AU-05a](../02-requisitos/AU.md#rf-au-05a), [RF-AU-05b](../02-requisitos/AU.md#rf-au-05b), [RF-AU-05c](../02-requisitos/AU.md#rf-au-05c), [RNF-AU-03](../02-requisitos/AU.md#rnf-au-03)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Existe la cuenta de Beto. Sin sesión.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. En una ventana de incógnito, abrir `/perfil` (sin sesión, debe mandar a `/login`).
  2. Iniciar sesión como Beto y anotar a qué página llega.
  3. Cerrar sesión. Abrir `/login?next=https://ejemplo.org` e iniciar sesión como Beto.
  4. Repetir con `/login?next=//ejemplo.org`.
  5. Repetir con `/login?next=/%5Cejemplo.org` (una barra y una barra invertida) y anotar la dirección final.
- **Resultado esperado:** Después del login Beto llega a `/perfil`. Con `next` apuntando a otro sitio (`https://ejemplo.org`, `//ejemplo.org` o `/\ejemplo.org`) la app no lo lleva ahí: queda dentro de la app. [SUPUESTO] Sospecha de QA sin confirmar: el código solo rechaza lo que empieza con `//`, y algunos navegadores tratan `/\` como `//`; si el paso 5 termina en ejemplo.org, es un defecto de seguridad para reportar está por definir.
- **Automatizable con Playwright:** Sí

### CP-AU-035

**Recuperar contraseña no revela si el correo tiene cuenta**

> Cubrir HU-AU-03 CA-2.

- **Verifica:** [HU-AU-03](../03-historias-de-usuario/AU.md#hu-au-03) CA-2 (seguridad: no revela si el correo existe).
- **Requisitos:** [RF-AU-03](../02-requisitos/AU.md#rf-au-03), [RF-AU-06](../02-requisitos/AU.md#rf-au-06)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Existe la cuenta de Beto. No existe ninguna cuenta con `nadie+NN@ejemplo.com`. Sin sesión.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito); Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Abrir `/recuperar`, escribir `beto@ejemplo.com` y enviar. Anotar el mensaje exacto y el tiempo de respuesta aproximado.
  2. Repetir con `nadie+NN@ejemplo.com`.
  3. Comparar los dos mensajes.
- **Resultado esperado:** Los dos correos reciben el mismo mensaje de éxito, sin pistas de cuál tiene cuenta.
- **Automatizable con Playwright:** Sí

### CP-AU-036

**Con dominio de correo configurado, la invitación también llega por correo**

> Cubrir HU-AU-05 CA-4.

- **Verifica:** [HU-AU-05](../03-historias-de-usuario/AU.md#hu-au-05) CA-4 (camino feliz: con dominio sale también por correo).
- **Requisitos:** [RF-AU-09a](../02-requisitos/AU.md#rf-au-09a), [RF-AU-13a](../02-requisitos/AU.md#rf-au-13a), [RF-AU-13b](../02-requisitos/AU.md#rf-au-13b)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Preview con el dominio de correo configurado. Un buzón de prueba que QA pueda leer.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Admin de prueba.
  2. Abrir `/admin/jueces` y crear una invitación de juez para el buzón de prueba.
  3. Revisar el buzón de prueba.
- **Resultado esperado:** Además del botón para copiar el link, la invitación llega al buzón de prueba.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-AU-037

**`pnpm seed:admin` sin `SEED_ADMIN_EMAIL` no crea nada**

> Cubrir HU-AU-07 CA-3.

- **Verifica:** [HU-AU-07](../03-historias-de-usuario/AU.md#hu-au-07) CA-3 (error: sin correo configurado).
- **Requisitos:** [RF-AU-12](../02-requisitos/AU.md#rf-au-12)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Script (terminal).
- **Prioridad:** [BAJA]
- **Precondiciones:** Terminal con acceso al preview. Variable `SEED_ADMIN_EMAIL` vacía o sin definir.
- **Datos de prueba:** Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Ejecutar `pnpm seed:admin` sin definir `SEED_ADMIN_EMAIL`.
  2. Anotar el mensaje de la terminal.
  3. Revisar en la base que no apareció ningún admin nuevo.
- **Resultado esperado:** El script se detiene con un error que dice «Definí SEED_ADMIN_EMAIL en.env.local o en el entorno.» y no se crea ningún admin.
- **Automatizable con Playwright:** No

### CP-AU-038

**`pnpm seed:admin` con el correo de un participante que tiene equipo**

> Cubrir HU-AU-07 CA-5.

- **Verifica:** [HU-AU-07](../03-historias-de-usuario/AU.md#hu-au-07) CA-5 (por definir: participante con equipo).
- **Requisitos:** [RF-AU-12](../02-requisitos/AU.md#rf-au-12)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Script (terminal).
- **Prioridad:** [BAJA]
- **Precondiciones:** Beto es member de Team Alfa. Terminal con acceso al preview.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Ejecutar `SEED_ADMIN_EMAIL=beto@ejemplo.com pnpm seed:admin`.
  2. Revisar en la base el rol de Beto y si sigue en Team Alfa.
  3. Iniciar sesión como Beto y abrir `/admin` y `/equipo`.
- **Resultado esperado:** Hoy Beto queda admin y sigue en Team Alfa, lo que choca con RF-EQ-10. Anotar lo que pasa sin marcarlo como falla hasta la respuesta.
- **Automatizable con Playwright:** No
