# Historias de usuario · AU · Autenticación y permisos

[Volver al índice de historias](README.md)

Cada historia dice quién la pide (rol), qué quiere y para qué. Debajo de la tabla está la ficha de cada una con sus criterios de aceptación.

## Resumen

| ID                    | Rol                               | Qué quiere                                                                                     | Prioridad |
| --------------------- | --------------------------------- | ---------------------------------------------------------------------------------------------- | --------- |
| [HU-AU-01](#hu-au-01) | visitante                         | registrarme en `/registro` con mi nombre, correo, contraseña y la casilla de consentimiento    | [ALTA]    |
| [HU-AU-02](#hu-au-02) | participante                      | iniciar sesión con mi correo y contraseña, y cerrarla cuando termine                           | [ALTA]    |
| [HU-AU-03](#hu-au-03) | participante                      | pedir un link de recuperación y crear una contraseña nueva en `/restablecer/[token]`           | [ALTA]    |
| [HU-AU-04](#hu-au-04) | juez o admin invitado             | abrir mi link `/invitacion/[token]` y crear mi contraseña                                      | [ALTA]    |
| [HU-AU-05](#hu-au-05) | admin                             | invitar a una persona como juez o como admin desde `/admin/jueces` y copiar su link            | [ALTA]    |
| [HU-AU-06](#hu-au-06) | admin                             | que solo las personas con el rol correcto entren al panel de admin y a las pantallas de jueces | [ALTA]    |
| [HU-AU-07](#hu-au-07) | admin responsable del lanzamiento | crear el primer admin con `pnpm seed:admin`                                                    | [ALTA]    |

## Fichas

### HU-AU-01

**Registrarme como participante**

- **Descripción general:** Como **visitante** quiero **registrarme en `/registro` con mi nombre, correo, contraseña y la casilla de consentimiento** para **tener mi propia cuenta de participante y mi perfil**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AU-01a](../02-requisitos/AU.md#rf-au-01a), [RF-AU-01b](../02-requisitos/AU.md#rf-au-01b), [RF-AU-02](../02-requisitos/AU.md#rf-au-02), [RF-AU-03](../02-requisitos/AU.md#rf-au-03), [RF-AU-04a](../02-requisitos/AU.md#rf-au-04a), [RF-AU-04b](../02-requisitos/AU.md#rf-au-04b), [RF-AU-07](../02-requisitos/AU.md#rf-au-07), [RF-PF-09a](../02-requisitos/PF.md#rf-pf-09a)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** un correo que no existe y una contraseña de 8 caracteres, **Cuando** envío el formulario de `/registro`, **Entonces** se crea mi cuenta con rol `participant`, se crea mi perfil con un `username` único y queda guardada mi respuesta a la casilla de consentimiento.
  - **CA-2 (error):** **Dado** un correo que ya tiene cuenta (aunque lo escriba con mayúsculas), **Cuando** intento registrarme, **Entonces** no se crea una segunda cuenta y veo un mensaje en voseo, por ejemplo «Ya existe una cuenta con ese correo. Probá iniciar sesión.». Posible defecto: Better Auth 1.7.29 responde con el código `USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL`, que la traducción de `src/app/actions/auth.ts` no incluye; el mensaje sale en inglés («User already exists. Use another email.»). Confirmado al ejecutar una prueba de exploración en la caja (Vitest, base PGlite): el error trae ese código y ese texto, también si el segundo correo va con mayúsculas (`Persona@Example.COM`), así que la cuenta no se duplica pero el mensaje sí falla. Falta verlo en la pantalla de un preview.
  - **CA-3 (límite):** **Dado** una contraseña de 7 caracteres y luego una de 8, **Cuando** envío el formulario (también con una solicitud directa), **Entonces** la de 7 se rechaza con «La contraseña debe tener al menos 8 caracteres.» y la de 8 se acepta.
  - **CA-4 (error):** **Dado** que `ana` ya es el `username` de otra persona, **Cuando** me registro pidiendo `ana`, **Entonces** veo «Ese nombre de usuario ya está en uso.» y no se crea la cuenta.
  - **CA-5 (seguridad):** **Dado** una solicitud directa de registro que agrega `role=admin`, **Cuando** se procesa, **Entonces** la cuenta queda igual con rol `participant`.
  - **CA-6 (por definir):** **Dado** que dejo la casilla de consentimiento sin marcar, **Cuando** me registro, **Entonces** hoy la cuenta se crea con `accepted = false`; si el PM (gerente de proyecto) decide que es obligatoria, el registro debe rechazarse.

### HU-AU-02

**Iniciar y cerrar sesión**

- **Descripción general:** Como **participante** quiero **iniciar sesión con mi correo y contraseña, y cerrarla cuando termine** para **entrar a mi cuenta de forma segura y que nadie más la use en un equipo compartido**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AU-05a](../02-requisitos/AU.md#rf-au-05a), [RF-AU-05b](../02-requisitos/AU.md#rf-au-05b), [RF-AU-05c](../02-requisitos/AU.md#rf-au-05c), [RNF-AU-03](../02-requisitos/AU.md#rnf-au-03)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** una cuenta existente, **Cuando** inicio sesión con mi correo y contraseña correctos, **Entonces** entro a mi cuenta.
  - **CA-2 (error):** **Dado** un correo que no existe, o un correo que existe con la contraseña equivocada, **Cuando** intento iniciar sesión, **Entonces** en los dos casos veo el mismo mensaje, «Correo o contraseña incorrectos.», sin revelar cuál de los dos falló.
  - **CA-3 (límite):** **Dado** 5 intentos fallidos seguidos en menos de un minuto desde el formulario de `/login`, **Cuando** hago el sexto, **Entonces** se frena con «Demasiados intentos. Esperá un minuto y volvé a intentar.». Posible defecto: en Better Auth 1.7.29 el límite se aplica en la ruta `/api/auth/*`, y el formulario entra por una server action que llama a `auth.api.signInEmail` directo, sin pasar por esa ruta. Prueba de exploración en la caja con el límite encendido: 8 intentos por HTTP (protocolo de la web) a `/api/auth/sign-in/email` dieron 401 (rechazado) ×5 y luego 429 (demasiados intentos) ×3; 8 intentos por llamada directa dieron 8 veces el error `INVALID_EMAIL_OR_PASSWORD` (en pantalla: «Correo o contraseña incorrectos.»), sin freno. Falta confirmarlo en la pantalla de un preview; es el caso más importante.
  - **CA-4 (camino feliz):** **Dado** una sesión iniciada, **Cuando** cierro sesión y luego abro `/perfil`, **Entonces** me manda a `/login`.
  - **CA-5 (seguridad):** **Dado** que abrí `/perfil` sin sesión y me mandó a `/login`, **Cuando** inicio sesión, **Entonces** vuelvo a `/perfil`; si el parámetro `next` apunta a otro sitio web, no me lleva ahí.

### HU-AU-03

**Recuperar mi contraseña**

- **Descripción general:** Como **participante** quiero **pedir un link de recuperación y crear una contraseña nueva en `/restablecer/[token]`** para **volver a entrar si la olvidé**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AU-06](../02-requisitos/AU.md#rf-au-06), [RF-AU-03](../02-requisitos/AU.md#rf-au-03)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** un link de recuperación válido, **Cuando** abro `/restablecer/[token]` y escribo una contraseña de 8 o más caracteres, **Entonces** mi contraseña cambia y puedo entrar con la nueva.
  - **CA-2 (seguridad):** **Dado** un correo que no tiene cuenta, **Cuando** pido recuperar la contraseña en `/recuperar`, **Entonces** veo el mismo mensaje de éxito que vería alguien con cuenta.
  - **CA-3 (error):** **Dado** un link que ya usé, o que tiene más de 1 hora, **Cuando** lo abro y envío una contraseña, **Entonces** veo «El link venció o ya se usó. Pedí uno nuevo.» y la contraseña no cambia.
  - **CA-4 (límite):** **Dado** una contraseña nueva de 7 caracteres, **Cuando** la envío, **Entonces** se rechaza y la contraseña vieja sigue sirviendo.

### HU-AU-04

**Aceptar mi invitación de juez o admin**

- **Descripción general:** Como **juez o admin invitado** quiero **abrir mi link `/invitacion/[token]` y crear mi contraseña** para **entrar con mi propia cuenta sin que nadie me comparta una clave**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AU-09b](../02-requisitos/AU.md#rf-au-09b), [RF-AU-09c](../02-requisitos/AU.md#rf-au-09c), [RF-AU-10](../02-requisitos/AU.md#rf-au-10), [RF-AU-11](../02-requisitos/AU.md#rf-au-11), [RF-AU-07](../02-requisitos/AU.md#rf-au-07)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** una invitación de juez creada hace menos de 7 días, **Cuando** la abro y creo mi contraseña, **Entonces** mi cuenta queda con rol `judge` y asignada al evento de la invitación.
  - **CA-2 (límite):** **Dado** una invitación creada hace 7 días y 1 minuto, **Cuando** la abro, **Entonces** no se crea ninguna cuenta y veo que venció.
  - **CA-3 (error):** **Dado** un token que ya se usó o que no existe, **Cuando** lo abro, **Entonces** no se crea ni se cambia ninguna cuenta.
  - **CA-4 (camino feliz):** **Dado** que mi correo ya tiene cuenta de participante sin equipo, **Cuando** acepto una invitación de juez, **Entonces** mi rol cambia a `judge`.
  - **CA-5 (por definir):** **Dado** que mi correo es de un participante que está en un equipo, **Cuando** acepto la invitación, **Entonces** según el plan, un admin primero me saca del equipo; si se bloquea o solo se avisa está por definir.

### HU-AU-05

**Invitar jueces y admins y copiar el link**

- **Descripción general:** Como **admin** quiero **invitar a una persona como juez o como admin desde `/admin/jueces` y copiar su link** para **que pueda entrar aunque el dominio de correo todavía no esté conectado**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AU-09a](../02-requisitos/AU.md#rf-au-09a), [RF-AU-13a](../02-requisitos/AU.md#rf-au-13a), [RF-AU-13b](../02-requisitos/AU.md#rf-au-13b)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que estoy en `/admin/jueces` como admin, **Cuando** invito un correo con rol `judge` o `admin`, **Entonces** queda una invitación con un token único que vence a los 7 días.
  - **CA-2 (camino feliz):** **Dado** una invitación creada, **Cuando** presiono «Copiar link» y abro ese link en otro navegador, **Entonces** llego a `/invitacion/[token]` de esa invitación.
  - **CA-3 (seguridad):** **Dado** que soy participante o juez, **Cuando** intento crear una invitación (también con una solicitud directa), **Entonces** se rechaza y no se crea nada.
  - **CA-4 (camino feliz):** **Dado** el dominio ya conectado (#42), **Cuando** creo una invitación, **Entonces** además del botón, el link llega por correo.

### HU-AU-06

**Que solo el rol correcto entre a admin y jueces**

- **Descripción general:** Como **admin** quiero **que solo las personas con el rol correcto entren al panel de admin y a las pantallas de jueces** para **que nadie vea ni cambie datos que no le tocan**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AU-08a](../02-requisitos/AU.md#rf-au-08a), [RF-AU-08b](../02-requisitos/AU.md#rf-au-08b), [RF-AU-08c](../02-requisitos/AU.md#rf-au-08c), [RNF-AU-01](../02-requisitos/AU.md#rnf-au-01)
- **Criterios de aceptación:**
  - **CA-1 (seguridad):** **Dado** que soy participante con sesión, **Cuando** abro `/admin` o `/jueces`, **Entonces** veo un 404 (página no encontrada).
  - **CA-2 (camino feliz):** **Dado** que no tengo sesión, **Cuando** abro `/perfil`, `/equipo` o `/u/ana`, **Entonces** me manda a `/login`.
  - **CA-3 (seguridad):** **Dado** que soy participante, **Cuando** llamo directo al servidor a una operación de admin o de juez, **Entonces** se rechaza y no cambia ningún dato.
  - **CA-4 (por definir):** **Dado** que soy admin, **Cuando** abro `/jueces`, **Entonces** hoy veo un 404; si debe ver la pantalla está por definir.

### HU-AU-07

**Crear el primer admin con un script**

- **Descripción general:** Como **admin responsable del lanzamiento** quiero **crear el primer admin con `pnpm seed:admin`** para **poder invitar a los demás admins y jueces**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-AU-12](../02-requisitos/AU.md#rf-au-12)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** `SEED_ADMIN_EMAIL` con un correo sin cuenta, **Cuando** ejecuto `pnpm seed:admin`, **Entonces** existe una cuenta con ese correo y rol `admin`, con perfil, y la terminal muestra la contraseña generada una sola vez.
  - **CA-2 (camino feliz):** **Dado** una cuenta de participante sin equipo con ese correo, **Cuando** ejecuto el script, **Entonces** esa cuenta queda con rol `admin` y su contraseña no cambia.
  - **CA-3 (error):** **Dado** `SEED_ADMIN_EMAIL` vacío, **Cuando** ejecuto el script, **Entonces** termina con «Definí SEED_ADMIN_EMAIL en.env.local o en el entorno.» y no crea nada.
  - **CA-4 (límite):** **Dado** que ya corrí el script una vez, **Cuando** lo corro de nuevo, **Entonces** sigue habiendo una sola cuenta con ese correo.
  - **CA-5 (por definir):** **Dado** que esa cuenta es de un participante que está en un equipo, **Cuando** ejecuto el script, **Entonces** hoy queda admin y sigue en el equipo, lo que choca con RF-EQ-10.
