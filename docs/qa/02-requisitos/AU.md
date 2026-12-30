# Requisitos · AU · Autenticación y permisos

[Volver al índice de requisitos](README.md)

Requisitos funcionales (RF) y no funcionales (RNF) del área. Cada requisito trae su enunciado, tipo, prioridad, alcance y criterios de aceptación (Dado / Cuando / Entonces).

## Resumen

| ID                      | Requisito                                                 | Tipo                         | Prioridad |
| ----------------------- | --------------------------------------------------------- | ---------------------------- | --------- |
| [RF-AU-01a](#rf-au-01a) | Registro propio con los datos del plan                    | Funcional                    | [ALTA]    |
| [RF-AU-01b](#rf-au-01b) | Rol inicial `participant`                                 | Funcional                    | [ALTA]    |
| [RF-AU-02](#rf-au-02)   | Correo único                                              | Funcional                    | [ALTA]    |
| [RF-AU-03](#rf-au-03)   | Contraseña de mínimo 8 caracteres                         | Funcional                    | [ALTA]    |
| [RF-AU-04a](#rf-au-04a) | Perfil creado al registrarse (1 a 1)                      | Funcional                    | [ALTA]    |
| [RF-AU-04b](#rf-au-04b) | `username` único al registrarse                           | Funcional                    | [ALTA]    |
| [RF-AU-05a](#rf-au-05a) | Iniciar sesión con correo y contraseña                    | Funcional                    | [ALTA]    |
| [RF-AU-05b](#rf-au-05b) | Cerrar sesión                                             | Funcional                    | [MEDIA]   |
| [RF-AU-05c](#rf-au-05c) | Límite de intentos de login                               | Funcional                    | [ALTA]    |
| [RF-AU-06](#rf-au-06)   | Recuperar contraseña con token                            | Funcional                    | [ALTA]    |
| [RF-AU-07](#rf-au-07)   | Una cuenta por persona y el rol en `users.role`           | Funcional                    | [MEDIA]   |
| [RF-AU-08a](#rf-au-08a) | Participante en `/jueces` o `/admin` ve 404               | Funcional                    | [ALTA]    |
| [RF-AU-08b](#rf-au-08b) | `/jueces` y sus subrutas solo para juez                   | Funcional                    | [ALTA]    |
| [RF-AU-08c](#rf-au-08c) | Sin sesión, las rutas de usuario van a `/login`           | Funcional                    | [ALTA]    |
| [RF-AU-09a](#rf-au-09a) | Admin crea una invitación de juez o admin                 | Funcional                    | [ALTA]    |
| [RF-AU-09b](#rf-au-09b) | Aceptar la invitación en `/invitacion/[token]`            | Funcional                    | [ALTA]    |
| [RF-AU-09c](#rf-au-09c) | La invitación vence a los 7 días                          | Funcional                    | [ALTA]    |
| [RF-AU-10](#rf-au-10)   | Participante que acepta ser juez                          | Funcional                    | [ALTA]    |
| [RF-AU-11](#rf-au-11)   | Asignación de juez al aceptar                             | Funcional                    | [ALTA]    |
| [RF-AU-12](#rf-au-12)   | Primer admin con `pnpm seed:admin`                        | Funcional                    | [ALTA]    |
| [RF-AU-13a](#rf-au-13a) | Botón «Copiar link» en cada invitación                    | Funcional                    | [ALTA]    |
| [RF-AU-13b](#rf-au-13b) | Con dominio conectado, los links salen también por correo | Funcional                    | [MEDIA]   |
| [RNF-AU-01](#rnf-au-01) | Permisos validados en el servidor                         | No funcional (seguridad)     | [ALTA]    |
| [RNF-AU-02](#rnf-au-02) | Sin claves en el código ni en el repo                     | No funcional (seguridad)     | [ALTA]    |
| [RNF-AU-03](#rnf-au-03) | El límite de intentos frena el adivinar contraseñas       | No funcional (seguridad)     | [ALTA]    |
| [RNF-AU-04](#rnf-au-04) | Textos en español de Costa Rica con voseo                 | No funcional (usabilidad)    | [MEDIA]   |
| [RNF-AU-05](#rnf-au-05) | Accesibilidad AA en autenticación                         | No funcional (accesibilidad) | [MEDIA]   |
| [RNF-AU-06](#rnf-au-06) | Diseño primero para celular                               | No funcional (usabilidad)    | [MEDIA]   |
| [RNF-AU-07](#rnf-au-07) | Registro y navegación con 150 personas a la vez           | No funcional (rendimiento)   | [MEDIA]   |

## Detalle

### RF-AU-01a

**Registro propio con los datos del plan**

- **Enunciado:** Una persona sin cuenta se registra sola en `/registro` escribiendo nombre, correo y contraseña, y ve la casilla de consentimiento para patrocinadores.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un visitante sin cuenta, Cuando completa nombre, correo nuevo y contraseña de 8 caracteres y envía el formulario, Entonces la cuenta se crea.
  - **CA-2:** Dado el formulario de `/registro`, Cuando la persona lo abre, Entonces ve la casilla de consentimiento para patrocinadores con su etiqueta.
  - **CA-3:** Dado un registro con el correo vacío, Cuando se envía, Entonces el servidor lo rechaza y no crea la cuenta.

### RF-AU-01b

**Rol inicial `participant`**

- **Enunciado:** Toda cuenta creada desde `/registro` queda con `users.role` = `participant`, aunque la solicitud intente enviar otro rol.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un registro nuevo, Cuando termina, Entonces `users.role` es `participant`.
  - **CA-2:** Dado una solicitud directa de registro que incluye `role: "admin"`, Cuando el servidor la procesa, Entonces la cuenta queda como `participant`.

### RF-AU-02

**Correo único**

- **Enunciado:** No pueden existir dos cuentas con el mismo correo; un segundo registro con un correo ya usado se rechaza.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado que existe una cuenta con `ana@ejemplo.com`, Cuando alguien se registra con `ana@ejemplo.com`, Entonces el registro se rechaza con un mensaje en español y no se crea una segunda cuenta.
  - **CA-2:** Dado que existe `ana@ejemplo.com`, Cuando alguien se registra con `ANA@ejemplo.com`, Entonces el resultado esperado está por definir (el código lo rechaza).

### RF-AU-03

**Contraseña de mínimo 8 caracteres**

- **Enunciado:** El servidor rechaza contraseñas de menos de 8 caracteres y acepta las de 8 o más.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el registro, Cuando la contraseña tiene 7 caracteres, Entonces se rechaza con «La contraseña debe tener al menos 8 caracteres.».
  - **CA-2:** Dado el registro, Cuando la contraseña tiene exactamente 8 caracteres, Entonces se acepta.
  - **CA-3:** Dado el registro, Cuando la contraseña tiene 129 caracteres, Entonces el resultado está por definir (el código la rechaza).

### RF-AU-04a

**Perfil creado al registrarse (1 a 1)**

- **Enunciado:** Al completarse el registro se crea exactamente un `profiles` para esa cuenta (relación 1 a 1 con `users`).
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un registro exitoso desde `/registro`, Cuando se consulta la base, Entonces existe exactamente un `profiles` con ese `user_id`.
  - **CA-2:** Dado que falla la creación del perfil, Cuando termina el intento, Entonces tampoco queda la cuenta en `users`.

### RF-AU-04b

**`username` único al registrarse**

- **Enunciado:** El perfil que se crea al registrarse tiene un `username` que no repite el de nadie más.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado que `ana` ya es el `username` de otra persona, Cuando alguien se registra pidiendo `ana`, Entonces se rechaza con «Ese nombre de usuario ya está en uso.» y no se crea la cuenta.

### RF-AU-05a

**Iniciar sesión con correo y contraseña**

- **Enunciado:** Una persona con cuenta inicia sesión en `/login` con su correo y su contraseña; con datos incorrectos no entra y ve un mensaje que no dice cuál de los dos falló.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado una cuenta activa, Cuando escribe correo y contraseña correctos, Entonces entra y llega a `/perfil`.
  - **CA-2:** Dado una cuenta activa, Cuando escribe una contraseña incorrecta, Entonces no entra y ve «Correo o contraseña incorrectos.», sin revelar si el correo existe.

### RF-AU-05b

**Cerrar sesión**

- **Enunciado:** Una persona con sesión puede cerrarla; después de cerrar, las rutas que piden sesión la mandan a `/login`.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado una sesión activa, Cuando la persona cierra sesión y luego abre `/perfil`, Entonces llega a `/login`.

### RF-AU-05c

**Límite de intentos de login**

- **Enunciado:** El servidor limita los intentos de login con el rate limit de Better Auth: al pasar el límite rechaza nuevos intentos durante un tiempo, aunque la contraseña sea correcta.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado 5 intentos fallidos de login en menos de un minuto desde el mismo origen **usando el formulario de `/login`**, Cuando hace el sexto, Entonces se rechaza con el mensaje de demasiados intentos. Hoy, por el defecto probable anotado arriba, este CA fallaría.
  - **CA-2:** Dado que pasó la ventana de espera, Cuando intenta con la contraseña correcta, Entonces entra.

### RF-AU-06

**Recuperar contraseña con token**

- **Enunciado:** Una persona que olvidó su contraseña pide recuperarla en `/recuperar`, recibe un link `/restablecer/[token]` y con él define una contraseña nueva; un token vencido o ya usado se rechaza.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un link de recuperación válido, Cuando la persona define una contraseña de 8 caracteres, Entonces puede iniciar sesión con la nueva y no con la anterior.
  - **CA-2:** Dado un link ya usado, Cuando se abre de nuevo, Entonces se rechaza con «El link venció o ya se usó. Pedí uno nuevo.».
  - **CA-3:** Dado un correo que no existe, Cuando se pide recuperación, Entonces la pantalla responde igual que con un correo existente.

### RF-AU-07

**Una cuenta por persona y el rol en `users.role`**

- **Enunciado:** Cada persona entra con su propia cuenta y su rol se guarda solo en `users.role`; no existe ninguna cuenta o contraseña compartida de juez.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado la base de datos, Cuando se revisan las cuentas, Entonces no hay una cuenta genérica de jueces y cada juez tiene su propio correo.
  - **CA-2:** Dado un juez, Cuando se consulta su cuenta, Entonces `users.role` es `judge`.

### RF-AU-08a

**Participante en `/jueces` o `/admin` ve 404**

- **Enunciado:** Un participante con sesión que abre cualquier ruta de `/jueces` o de `/admin` recibe un 404 (no encontrado), no la pantalla.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un participante con sesión, Cuando abre `/admin`, Entonces ve 404.
  - **CA-2:** Dado un participante con sesión, Cuando abre `/jueces`, Entonces ve 404.

### RF-AU-08b

**`/jueces` y sus subrutas solo para juez**

- **Enunciado:** Solo una cuenta con rol `judge` ve `/jueces` y `/jueces/[projectId]`; cualquier otro rol recibe 404.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un juez con sesión, Cuando abre `/jueces`, Entonces ve la lista de proyectos para calificar.
  - **CA-2:** Dado un admin con sesión, Cuando abre `/jueces`, Entonces el resultado esperado está por definir.

### RF-AU-08c

**Sin sesión, las rutas de usuario van a `/login`**

- **Enunciado:** Una persona sin sesión que abre una ruta que pide sesión (`/perfil`, `/u/[username]`, `/equipo`, `/buscar-equipo`, `/proyecto`, `/proyectos`, `/jueces`, `/admin`) termina en `/login`.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un visitante sin sesión, Cuando abre `/equipo`, Entonces llega a `/login`.
  - **CA-2:** Dado un visitante sin sesión, Cuando abre `/admin`, Entonces llega a `/login` (no a 404).

### RF-AU-09a

**Admin crea una invitación de juez o admin**

- **Enunciado:** Un admin, desde `/admin/jueces`, crea una invitación para un correo con rol `judge` o `admin`; queda un registro en `invitations` con token único y fecha de vencimiento.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un admin con sesión, Cuando invita a `laura@ejemplo.com` como juez, Entonces existe una fila en `invitations` con ese correo, rol `judge`, `token` único y `expires_at` 7 días después.

### RF-AU-09b

**Aceptar la invitación en `/invitacion/[token]`**

- **Enunciado:** La persona invitada abre `/invitacion/[token]`, crea su contraseña y su cuenta queda con el rol de la invitación; la invitación queda marcada como aceptada (`accepted_at`).
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado una invitación vigente de juez, Cuando la persona abre el link y crea una contraseña de 8 caracteres, Entonces su cuenta queda con rol `judge` y la invitación con `accepted_at`.

### RF-AU-09c

**La invitación vence a los 7 días**

- **Enunciado:** Una invitación con más de 7 días desde su creación ya no se puede aceptar.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado una invitación creada hace 6 días y 23 horas, Cuando se acepta, Entonces funciona.
  - **CA-2:** Dado una invitación creada hace 7 días y 1 minuto, Cuando se abre, Entonces se rechaza con un mensaje claro.
  - **CA-3:** Dado una invitación en el instante exacto de 7 días, Entonces el resultado está por definir.

### RF-AU-10

**Participante que acepta ser juez**

- **Enunciado:** Si el correo invitado como juez ya tiene cuenta de participante, al aceptar su rol cambia a `judge`; si esa persona está en un equipo, la aceptación no la deja como juez dentro del equipo (primero un admin la saca).
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Beto, participante sin equipo, invitado como juez, Cuando acepta, Entonces su rol es `judge`.
  - **CA-2:** Dado Carla, participante en Team Alfa, invitada como juez, Cuando intenta aceptar, Entonces el resultado está por definir, pero nunca queda como juez dentro de Team Alfa.

### RF-AU-11

**Asignación de juez al aceptar**

- **Enunciado:** Cuando una persona acepta una invitación de juez, se crea su fila en `judge_assignments` para el evento.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado una invitación de juez aceptada, Cuando se consulta `judge_assignments`, Entonces existe la fila (`event_id`, `user_id`) del evento actual.

### RF-AU-12

**Primer admin con `pnpm seed:admin`**

- **Enunciado:** El primer admin se crea, o se promueve si ya tiene cuenta, con el script `pnpm seed:admin` usando el correo de `SEED_ADMIN_EMAIL`.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado `SEED_ADMIN_EMAIL` con un correo sin cuenta, Cuando se corre `pnpm seed:admin`, Entonces existe una cuenta con ese correo y rol `admin`.
  - **CA-2:** Dado que el correo ya tiene cuenta de participante, Cuando se corre el script, Entonces su rol pasa a `admin`.

### RF-AU-13a

**Botón «Copiar link» en cada invitación**

- **Enunciado:** Cada invitación pendiente en el panel de admin tiene un botón «Copiar link» que copia la dirección completa `/invitacion/[token]`.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado una invitación pendiente, Cuando el admin pulsa «Copiar link», Entonces el portapapeles tiene la dirección `APP_URL` + `/invitacion/` + token.

### RF-AU-13b

**Con dominio conectado, los links salen también por correo**

- **Enunciado:** Cuando el dominio esté conectado y Resend configurado, las invitaciones y los links de recuperación se envían también por correo, sin quitar el botón «Copiar link».
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el dominio conectado, Cuando un admin crea una invitación, Entonces la persona recibe el correo con el link y el botón «Copiar link» sigue disponible.

### RNF-AU-01

**Permisos validados en el servidor**

- **Enunciado:** Todo permiso de autenticación y de rol se comprueba en el servidor; una solicitud directa que salta la pantalla recibe el mismo rechazo que la pantalla.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un participante, Cuando llama directamente una acción de admin (sin abrir la pantalla), Entonces el servidor la rechaza y no cambia ningún dato.

### RNF-AU-02

**Sin claves en el código ni en el repo**

- **Enunciado:** El repositorio no contiene claves ni contraseñas reales; `.env.example` solo trae nombres de variables sin valores reales.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el repositorio en `07db48a`, Cuando se corre gitleaks, Entonces no encuentra secretos.
  - **CA-2:** Dado `.env.example`, Cuando se revisa, Entonces ninguna variable tiene un valor real.

### RNF-AU-03

**El límite de intentos frena el adivinar contraseñas**

- **Enunciado:** Un atacante que prueba contraseñas en masa contra una misma cuenta no puede pasar del límite de intentos por ventana de tiempo, ni siquiera llamando directo a `/api/auth/sign-in/email`.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado 6 solicitudes directas de login fallidas en un minuto, Cuando llega la sexta, Entonces responde rechazo por demasiados intentos.
  - **CA-2:** Dado 6 intentos fallidos en un minuto **desde el formulario de `/login`**, Cuando llega el sexto, Entonces también se rechaza por demasiados intentos. Hoy fallaría por el defecto probable anotado arriba.

### RNF-AU-04

**Textos en español de Costa Rica con voseo**

- **Enunciado:** Todos los textos de registro, login y recuperación, incluidos los mensajes de error y de éxito, están en español de Costa Rica con voseo.
- **Tipo:** No funcional (usabilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un error de registro, Cuando aparece el mensaje, Entonces usa voseo («Revisá los campos marcados.») y no tuteo («Revisa»).

### RNF-AU-05

**Accesibilidad AA en autenticación**

- **Enunciado:** Las pantallas de registro, login y recuperación cumplen contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines), todos sus campos tienen etiqueta y se pueden usar solo con teclado.
- **Tipo:** No funcional (accesibilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado `/login`, Cuando se recorre solo con Tab y Enter, Entonces se puede iniciar sesión sin mouse.
  - **CA-2:** Dado cada campo de `/registro`, Cuando se revisa con un lector de pantalla o con el inspector, Entonces tiene una etiqueta asociada.

### RNF-AU-06

**Diseño primero para celular**

- **Enunciado:** Registro, login y recuperación se usan completos en un celular de 360 px de ancho y en computadora, sin desplazamiento horizontal.
- **Tipo:** No funcional (usabilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un navegador de 360 px de ancho, Cuando se completa el registro, Entonces todos los campos y botones se ven y se pueden usar sin desplazamiento horizontal.

### RNF-AU-07

**Registro y navegación con 150 personas a la vez**

- **Enunciado:** Con 150 personas simuladas registrándose y navegando a la vez contra un despliegue de prueba, el sistema cumple los umbrales de tiempo de respuesta y de errores que defina el PM (gerente de proyecto).
- **Tipo:** No funcional (rendimiento) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un preview con datos de prueba, Cuando k6 simula 150 usuarios durante el escenario de #40, Entonces los tiempos y errores quedan dentro de los umbrales de.
