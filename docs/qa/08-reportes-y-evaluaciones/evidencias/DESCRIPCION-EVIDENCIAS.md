# Descripción de las evidencias

[Volver al reporte de la corrida 2](../reporte-corrida-2.md) · [Volver a 08 · Reportes y evaluaciones](../README.md)

Cada captura de pantalla tiene una descripción pensada para personas que usan lector de pantalla o que no pueden ver la imagen. Para cada una se indica la pantalla, la acción que hizo la prueba, lo que se ve (con el texto clave tal como aparece) y el resultado.

Todas las capturas salen de la corrida 2 (compilación de producción en local, Chromium). Los nombres siguen el formato `<caso>_<paso|fallo>_<qué muestra>.png`. Las personas, correos y equipos que aparecen son **datos ficticios** de prueba.

## Índice

| Imagen                                                                                              | Caso                  | Resultado                                                     | Defecto |
| --------------------------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------------- | ------- |
| [CP-AU-015_fallo_admin-http-200](#cp-au-015_fallo_admin-http-200)                                   | CP-AU-015             | [FALLO]                                                       | D5      |
| [CP-AU-016_fallo_jueces-http-200](#cp-au-016_fallo_jueces-http-200)                                 | CP-AU-016             | [FALLO]                                                       | D5      |
| [CP-PF-017_fallo_usuario-inexistente-http-200](#cp-pf-017_fallo_usuario-inexistente-http-200)       | CP-PF-017             | [FALLO]                                                       | D5      |
| [CP-EQ-021_fallo_buscar-equipo-juez-http-200](#cp-eq-021_fallo_buscar-equipo-juez-http-200)         | CP-EQ-021             | [FALLO]                                                       | D5      |
| [CP-AU-007_fallo_rol-extra-http-200](#cp-au-007_fallo_rol-extra-http-200)                           | CP-AU-007             | [FALLO]                                                       | D5      |
| [CP-AU-005_fallo_correo-duplicado-mensaje-ingles](#cp-au-005_fallo_correo-duplicado-mensaje-ingles) | CP-AU-005             | [FALLO]                                                       | D2      |
| [CP-AU-033_fallo_sexto-intento-sin-bloqueo](#cp-au-033_fallo_sexto-intento-sin-bloqueo)             | CP-AU-033             | [FALLO]                                                       | D1      |
| [EXT-D1-REG_fallo_registro-sin-limite](#ext-d1-reg_fallo_registro-sin-limite)                       | EXT-D1-REG (extra)    | [FALLO]                                                       | D1      |
| [EXT-D1-REC_fallo_recuperar-sin-limite](#ext-d1-rec_fallo_recuperar-sin-limite)                     | EXT-D1-REC (extra)    | [FALLO]                                                       | D1      |
| [EXT-D1-RES_fallo_restablecer-sin-limite](#ext-d1-res_fallo_restablecer-sin-limite)                 | EXT-D1-RES (extra)    | [FALLO]                                                       | D1      |
| [CP-EQ-026_fallo_codigo-con-espacios](#cp-eq-026_fallo_codigo-con-espacios)                         | CP-EQ-026             | [FALLO]                                                       | D4      |
| [CP-CI-019_fallo_link-invitacion-sin-aviso](#cp-ci-019_fallo_link-invitacion-sin-aviso)             | CP-CI-019             | [FALLO]                                                       | D10     |
| [CP-CI-019_paso_aviso-cierre-en-equipo](#cp-ci-019_paso_aviso-cierre-en-equipo)                     | CP-CI-019 y CP-CI-010 | [PASO]                                                        | -       |
| [CP-AU-018_paso_perfil-redirige-login](#cp-au-018_paso_perfil-redirige-login)                       | CP-AU-018             | [PASO] en esta prueba ([FALLO] en el caso por el código HTTP) | D5      |
| [CP-AU-001_paso_registro-valido](#cp-au-001_paso_registro-valido)                                   | CP-AU-001             | [PASO]                                                        | -       |
| [CP-PF-001_paso_editar-perfil](#cp-pf-001_paso_editar-perfil)                                       | CP-PF-001             | [PASO]                                                        | -       |
| [CP-PF-022_paso_codigo-en-bio-como-texto](#cp-pf-022_paso_codigo-en-bio-como-texto)                 | CP-PF-022             | [PASO]                                                        | -       |
| [CP-PF-013_paso_perfil-sin-foto](#cp-pf-013_paso_perfil-sin-foto)                                   | CP-PF-013             | [PASO]                                                        | -       |
| [CP-EQ-001_paso_crear-equipo](#cp-eq-001_paso_crear-equipo)                                         | CP-EQ-001 y CP-EQ-003 | [PASO]                                                        | -       |
| [CP-EQ-008_paso_equipo-lleno-rechaza](#cp-eq-008_paso_equipo-lleno-rechaza)                         | CP-EQ-008             | [PASO]                                                        | -       |
| [CP-EQ-023_paso_indicador-4-de-6](#cp-eq-023_paso_indicador-4-de-6)                                 | CP-EQ-023             | [PASO]                                                        | -       |
| [CP-AD-001_paso_admin-entra-al-panel](#cp-ad-001_paso_admin-entra-al-panel)                         | CP-AD-001             | [PASO]                                                        | -       |
| [CP-AD-007_paso_asignar-equipo-lleno](#cp-ad-007_paso_asignar-equipo-lleno)                         | CP-AD-007             | [PASO]                                                        | -       |
| [EXP-03_paso_modo-oscuro](#exp-03_paso_modo-oscuro)                                                 | EXP-03 (extra)        | [PASO]                                                        | -       |
| [CP-AU-030_paso_360px-inicio](#cp-au-030_paso_360px-inicio)                                         | CP-AU-030 (parcial)   | [PASO]                                                        | -       |
| [CP-AU-030_paso_360px-login](#cp-au-030_paso_360px-login)                                           | CP-AU-030 (parcial)   | [PASO]                                                        | -       |
| [CP-AU-030_paso_360px-registro](#cp-au-030_paso_360px-registro)                                     | CP-AU-030 (parcial)   | [PASO]                                                        | -       |
| [CP-AU-030_paso_360px-recuperar](#cp-au-030_paso_360px-recuperar)                                   | CP-AU-030 (parcial)   | [PASO]                                                        | -       |

### CP-AU-015_fallo_admin-http-200

**Participante abre /admin: ve la página 404, pero el servidor responde HTTP 200**

![Página «No encontramos esa página» con botón «Ir al inicio», vista por un participante en /admin.](CP-AU-015_fallo_admin-http-200.png)

- **Caso:** CP-AU-015 · **Resultado:** [FALLO] · **Defecto:** D5
- **Prueba:** [`01-permisos.spec.ts`](../../../../tests/e2e/specs/01-permisos.spec.ts)
- **Pantalla:** Ruta /admin abierta con la sesión de un participante. Escritorio, 1280 px de ancho.
- **Acción:** La prueba inicia sesión como participante y navega directamente a /admin.
- **Qué se ve:** Arriba, la barra superior de participante con el logo ZEEK a la izquierda y los enlaces Inicio, Mi proyecto, Mi equipo, Proyectos, Buscar equipo, Perfil, Cerrar sesión y un botón cuadrado de tema claro u oscuro. Página de error «no encontrada» sobre fondo gris claro. En el centro, el título grande «No encontramos esa página», debajo el texto «Revisá la dirección o volvé al inicio» y un botón «Ir al inicio». No aparece ningún dato del panel ni de otra persona.
- **Resultado:** La protección de contenido funciona (no se ve el panel). La prueba falla solo porque el código HTTP recibido es 200 y el plan pide 404.

### CP-AU-016_fallo_jueces-http-200

**Participante abre /jueces: ve la página 404, pero el servidor responde HTTP 200**

![Página «No encontramos esa página» vista por un participante en /jueces.](CP-AU-016_fallo_jueces-http-200.png)

- **Caso:** CP-AU-016 · **Resultado:** [FALLO] · **Defecto:** D5
- **Prueba:** [`01-permisos.spec.ts`](../../../../tests/e2e/specs/01-permisos.spec.ts)
- **Pantalla:** Ruta /jueces con la sesión de un participante. Escritorio, 1280 px.
- **Acción:** La prueba inicia sesión como participante y navega a /jueces.
- **Qué se ve:** Arriba, la barra superior de participante con el logo ZEEK a la izquierda y los enlaces Inicio, Mi proyecto, Mi equipo, Proyectos, Buscar equipo, Perfil, Cerrar sesión y un botón cuadrado de tema claro u oscuro. Página de error «no encontrada» sobre fondo gris claro. En el centro, el título grande «No encontramos esa página», debajo el texto «Revisá la dirección o volvé al inicio» y un botón «Ir al inicio». No aparece ningún dato del panel ni de otra persona. Es la misma pantalla que la captura de CP-AU-015.
- **Resultado:** No se ve el área de jueces. Falla solo por el código HTTP 200 (se esperaba 404).

### CP-PF-017_fallo_usuario-inexistente-http-200

**Perfil público de un usuario que no existe: página 404 con HTTP 200**

![Página «No encontramos esa página» al abrir el perfil de un usuario inexistente.](CP-PF-017_fallo_usuario-inexistente-http-200.png)

- **Caso:** CP-PF-017 · **Resultado:** [FALLO] · **Defecto:** D5
- **Prueba:** [`01-permisos.spec.ts`](../../../../tests/e2e/specs/01-permisos.spec.ts)
- **Pantalla:** Ruta /u/<usuario-inexistente>. Escritorio, 1280 px.
- **Acción:** La prueba abre el perfil público de un nombre de usuario que no existe.
- **Qué se ve:** Arriba, la barra superior de participante con el logo ZEEK a la izquierda y los enlaces Inicio, Mi proyecto, Mi equipo, Proyectos, Buscar equipo, Perfil, Cerrar sesión y un botón cuadrado de tema claro u oscuro. Página de error «no encontrada» sobre fondo gris claro. En el centro, el título grande «No encontramos esa página», debajo el texto «Revisá la dirección o volvé al inicio» y un botón «Ir al inicio». No aparece ningún dato del panel ni de otra persona.
- **Resultado:** El mensaje es correcto, pero el código HTTP es 200 y el plan pide 404.

### CP-EQ-021_fallo_buscar-equipo-juez-http-200

**Un juez abre /buscar-equipo: página 404 con HTTP 200**

![Página «No encontramos esa página» vista por un juez en /buscar-equipo; la barra superior solo tiene Inicio, Jueces y Perfil.](CP-EQ-021_fallo_buscar-equipo-juez-http-200.png)

- **Caso:** CP-EQ-021 · **Resultado:** [FALLO] · **Defecto:** D5
- **Prueba:** [`04-equipos.spec.ts`](../../../../tests/e2e/specs/04-equipos.spec.ts)
- **Pantalla:** Ruta /buscar-equipo con la sesión de un juez. Escritorio, 1280 px.
- **Acción:** La prueba inicia sesión como juez y abre /buscar-equipo.
- **Qué se ve:** Arriba, la barra de juez, más corta: logo ZEEK y los enlaces Inicio, Jueces, Perfil y Cerrar sesión, más el botón de tema. Página de error «no encontrada» sobre fondo gris claro. En el centro, el título grande «No encontramos esa página», debajo el texto «Revisá la dirección o volvé al inicio» y un botón «Ir al inicio». No aparece ningún dato del panel ni de otra persona.
- **Resultado:** El juez no ve la lista de personas. Falla solo por el código HTTP 200 (se esperaba 404).

### CP-AU-007_fallo_rol-extra-http-200

**Registro con rol «admin» o «judge» agregado: la cuenta queda como participante**

![La cuenta creada con un rol extra ve la página «No encontramos esa página» en /admin, con menú de participante.](CP-AU-007_fallo_rol-extra-http-200.png)

- **Caso:** CP-AU-007 · **Resultado:** [FALLO] · **Defecto:** D5
- **Prueba:** [`08-seguridad.spec.ts`](../../../../tests/e2e/specs/08-seguridad.spec.ts)
- **Pantalla:** Ruta /admin con la sesión de la cuenta recién creada. Escritorio, 1280 px.
- **Acción:** La prueba registra una cuenta enviando además el campo de rol admin o judge (solicitud directa) y luego abre /admin.
- **Qué se ve:** Arriba, la barra superior de participante con el logo ZEEK a la izquierda y los enlaces Inicio, Mi proyecto, Mi equipo, Proyectos, Buscar equipo, Perfil, Cerrar sesión y un botón cuadrado de tema claro u oscuro (o sea, la cuenta es de participante). Página de error «no encontrada» sobre fondo gris claro. En el centro, el título grande «No encontramos esa página», debajo el texto «Revisá la dirección o volvé al inicio» y un botón «Ir al inicio». No aparece ningún dato del panel ni de otra persona.
- **Resultado:** La escalada de rol no funciona: la cuenta es participante y no ve el panel. La prueba falla solo porque la página responde HTTP 200 en lugar de 404.

### CP-AU-005_fallo_correo-duplicado-mensaje-ingles

**Registro con un correo ya usado: el aviso sale en inglés y al final del formulario**

![Paso 5 del registro con una alerta roja: «No pudimos crear tu pasaporte. User already exists. Use another email.»](CP-AU-005_fallo_correo-duplicado-mensaje-ingles.png)

- **Caso:** CP-AU-005 · **Resultado:** [FALLO] · **Defecto:** D2
- **Prueba:** [`02-registro-login.spec.ts`](../../../../tests/e2e/specs/02-registro-login.spec.ts)
- **Pantalla:** Formulario «Creá tu perfil», paso 5 de 5 («Tu stack»). Escritorio, 1280 px.
- **Acción:** La prueba completa los 5 pasos del registro con un correo que ya tiene cuenta y presiona el botón final.
- **Qué se ve:** A la izquierda, el paso 5 «Tu stack». Encima del botón aparece un recuadro de alerta rojo con el título «No pudimos crear tu pasaporte» y el texto en inglés «User already exists. Use another email.». A la derecha, la tarjeta de vista previa del pasaporte con el nombre «Duplicado QA».
- **Resultado:** No se crea una cuenta duplicada, pero el mensaje está en inglés y aparece en el último paso, lejos del campo de correo (paso 1).

### CP-AU-033_fallo_sexto-intento-sin-bloqueo

**Sexto intento de login fallido desde el formulario: no hay bloqueo**

![Página de inicio de sesión con el error «Correo o contraseña incorrectos.» en el sexto intento, sin aviso de bloqueo.](CP-AU-033_fallo_sexto-intento-sin-bloqueo.png)

- **Caso:** CP-AU-033 · **Resultado:** [FALLO] · **Defecto:** D1
- **Prueba:** [`02-registro-login.spec.ts`](../../../../tests/e2e/specs/02-registro-login.spec.ts)
- **Pantalla:** Página «Iniciá sesión» (/login). Escritorio, 1280 px.
- **Acción:** La prueba envía 6 veces seguidas, desde la misma IP, el formulario de login con una contraseña incorrecta.
- **Qué se ve:** Formulario «Iniciá sesión» con los campos Correo y Contraseña y el botón «Entrar». Debajo del formulario se lee en rojo «Correo o contraseña incorrectos.». No hay ningún mensaje de «demasiados intentos».
- **Resultado:** En el sexto intento se esperaba un bloqueo por límite de intentos. Solo aparece el error normal de credenciales: el formulario no tiene límite.

### EXT-D1-REG_fallo_registro-sin-limite

**Seis registros seguidos desde la misma IP: el sexto también entra**

![Página «Mi perfil» de la cuenta «QA formreg 36», creada en el sexto registro seguido.](EXT-D1-REG_fallo_registro-sin-limite.png)

- **Caso:** EXT-D1-REG (extra) · **Resultado:** [FALLO] · **Defecto:** D1
- **Prueba:** [`09-limites-intentos.spec.ts`](../../../../tests/e2e/specs/09-limites-intentos.spec.ts)
- **Pantalla:** «Mi perfil» de la sexta cuenta creada. Escritorio, 1280 px.
- **Acción:** La prueba crea 6 cuentas seguidas con el formulario de registro desde la misma IP.
- **Qué se ve:** Arriba, la barra superior de participante con el logo ZEEK a la izquierda y los enlaces Inicio, Mi proyecto, Mi equipo, Proyectos, Buscar equipo, Perfil, Cerrar sesión y un botón cuadrado de tema claro u oscuro. La página «Mi perfil» muestra la tarjeta del pasaporte de «QA formreg 36» con el usuario @qamxf61a2x36: el sexto registro se completó.
- **Resultado:** Se esperaba que el sexto registro en un minuto se bloqueara. Entró sin aviso.

### EXT-D1-REC_fallo_recuperar-sin-limite

**Cuatro pedidos de recuperación seguidos: no hay límite**

![Página «Recuperá tu contraseña» con el mensaje neutro de envío y sin aviso de límite de intentos.](EXT-D1-REC_fallo_recuperar-sin-limite.png)

- **Caso:** EXT-D1-REC (extra) · **Resultado:** [FALLO] · **Defecto:** D1
- **Prueba:** [`09-limites-intentos.spec.ts`](../../../../tests/e2e/specs/09-limites-intentos.spec.ts)
- **Pantalla:** Página «Recuperá tu contraseña». Escritorio, 1280 px.
- **Acción:** La prueba envía 4 pedidos seguidos de recuperación de contraseña desde la misma IP.
- **Qué se ve:** Formulario «Recuperá tu contraseña» con el campo Correo y el botón «Enviar link». Se ve el mensaje neutro «Si ese correo tiene una cuenta, te enviamos un link…». No aparece ningún aviso de límite.
- **Resultado:** Se esperaba un bloqueo en el cuarto pedido. El formulario sigue aceptando pedidos.

### EXT-D1-RES_fallo_restablecer-sin-limite

**24 envíos con un token falso al restablecer contraseña: ninguno limitado**

![Página «Elegí una contraseña nueva» con el error «El link venció o ya se usó. Pedí uno nuevo.», sin aviso de límite.](EXT-D1-RES_fallo_restablecer-sin-limite.png)

- **Caso:** EXT-D1-RES (extra) · **Resultado:** [FALLO] · **Defecto:** D1
- **Prueba:** [`09-limites-intentos.spec.ts`](../../../../tests/e2e/specs/09-limites-intentos.spec.ts)
- **Pantalla:** Página «Elegí una contraseña nueva». Escritorio, 1280 px.
- **Acción:** La prueba envía 24 veces el formulario de nueva contraseña con un token inventado.
- **Qué se ve:** Formulario «Elegí una contraseña nueva». Se lee en rojo «El link venció o ya se usó. Pedí uno nuevo.». No hay mensaje de «demasiados intentos».
- **Resultado:** El token falso se rechaza bien, pero nunca se activa el límite de intentos (0 de 24 envíos limitados).

### CP-EQ-026_fallo_codigo-con-espacios

**Código de invitación pegado con espacios alrededor: no permite unirse**

![Página «Todavía no estás en un equipo» después de intentar unirse con un código con espacios; la persona sigue sin equipo.](CP-EQ-026_fallo_codigo-con-espacios.png)

- **Caso:** CP-EQ-026 · **Resultado:** [FALLO] · **Defecto:** D4
- **Prueba:** [`04-equipos.spec.ts`](../../../../tests/e2e/specs/04-equipos.spec.ts)
- **Pantalla:** Página /equipo de una persona sin equipo. Escritorio, 1280 px.
- **Acción:** La prueba pega el código de invitación con espacios antes y después en el campo «Código de invitación» y presiona «Unirme».
- **Qué se ve:** Título «Todavía no estás en un equipo». A la izquierda, el formulario «Creá un equipo»; a la derecha, «Unite con un código» con el campo de texto (texto guía «8 caracteres») y el botón «Unirme». La persona sigue sin equipo.
- **Resultado:** Se esperaba que el código funcionara aunque tenga espacios. Como el campo corta a 8 caracteres, el código queda incompleto y la persona no entra.

### CP-CI-019_fallo_link-invitacion-sin-aviso

**Después del cierre, el link de invitación no avisa que las entregas cerraron**

![Página «Unite a este equipo» después del cierre, con el botón «Unirme a este equipo» activo y sin aviso de cierre.](CP-CI-019_fallo_link-invitacion-sin-aviso.png)

- **Caso:** CP-CI-019 · **Resultado:** [FALLO] · **Defecto:** D10
- **Prueba:** [`07-cierre.spec.ts`](../../../../tests/e2e/specs/07-cierre.spec.ts) (fase de cierre)
- **Pantalla:** Página /equipo/unirse/QACNCX55, con el evento ya cerrado. Escritorio, 1280 px.
- **Acción:** Con la fecha de cierre ya vencida, la prueba abre un link de invitación de un equipo con cupo.
- **Qué se ve:** Título «Unite a este equipo». Texto: «Si el equipo tiene cupo y las entregas siguen abiertas, podés unirte…». Tarjeta del equipo «Equipo Cinco QA», 5 integrantes, «queda 1 cupo», lead «Integrante Cinco 1». El botón «Unirme a este equipo» está activo y hay un enlace «Cancelar».
- **Resultado:** Se esperaba el aviso «Las entregas ya cerraron.». No aparece y el botón sigue activo; el rechazo llega recién al presionarlo.

### CP-CI-019_paso_aviso-cierre-en-equipo

**Después del cierre, la pantalla del equipo avisa y queda en solo lectura**

![Pantalla del equipo en solo lectura con el aviso «Las entregas ya cerraron. Nadie entra ni sale del equipo.» y 6 de 6 integrantes.](CP-CI-019_paso_aviso-cierre-en-equipo.png)

- **Caso:** CP-CI-019 y CP-CI-010 · **Resultado:** [PASO]
- **Prueba:** [`07-cierre.spec.ts`](../../../../tests/e2e/specs/07-cierre.spec.ts) (fase de cierre)
- **Pantalla:** Página /equipo de un integrante de «Equipo Lleno QA», con el evento ya cerrado. Escritorio, 1280 px.
- **Acción:** Con la fecha de cierre vencida, la prueba abre la pantalla del equipo.
- **Qué se ve:** Encabezado «Mi equipo · solo lectura» y el nombre «Equipo Lleno QA». Un recuadro de aviso dice «Las entregas ya cerraron. Nadie entra ni sale del equipo.». Debajo, «Integrantes: 6 de 6», el texto «El código de invitación ya no se puede usar ni regenerar.» y la lista de integrantes (Integrante Lleno 1 como Lead, 2, 3…) sin botones para salir, sacar ni regenerar.
- **Resultado:** El aviso aparece y no hay acciones de cambio. La misma pantalla sirve como evidencia de CP-CI-010 (solo lectura).

### CP-AU-018_paso_perfil-redirige-login

**Sin sesión, /perfil lleva al inicio de sesión**

![Formulario de inicio de sesión al que llega quien abre /perfil sin sesión.](CP-AU-018_paso_perfil-redirige-login.png)

- **Caso:** CP-AU-018 · **Resultado:** [PASO] en esta prueba ([FALLO] en el caso por el código HTTP) · **Defecto:** D5
- **Prueba:** [`01-permisos.spec.ts`](../../../../tests/e2e/specs/01-permisos.spec.ts)
- **Pantalla:** Página «Iniciá sesión» (/login?next=/perfil). Escritorio, 1280 px.
- **Acción:** Sin iniciar sesión, la prueba abre /perfil.
- **Qué se ve:** Formulario «Iniciá sesión» limpio, sin errores: botón «Continuar con Google», campos Correo y Contraseña, botón «Entrar» y enlace «¿Olvidaste la contraseña?».
- **Resultado:** La redirección al login funciona. El caso CP-AU-018 queda como [FALLO] solo por otra prueba que mide el código HTTP (200 en vez de 307).

### CP-AU-001_paso_registro-valido

**Registro válido: crea la cuenta y abre «Mi perfil»**

![Página «Mi perfil» con la tarjeta del pasaporte de «QA valido 1» recién registrado.](CP-AU-001_paso_registro-valido.png)

- **Caso:** CP-AU-001 · **Resultado:** [PASO]
- **Prueba:** [`02-registro-login.spec.ts`](../../../../tests/e2e/specs/02-registro-login.spec.ts)
- **Pantalla:** Página «Mi perfil» justo después de registrarse. Escritorio, 1280 px.
- **Acción:** La prueba completa el registro con datos válidos y el consentimiento marcado.
- **Qué se ve:** Arriba, la barra superior de participante con el logo ZEEK a la izquierda y los enlaces Inicio, Mi proyecto, Mi equipo, Proyectos, Buscar equipo, Perfil, Cerrar sesión y un botón cuadrado de tema claro u oscuro. Bajo el rótulo «Tu cuenta», el título «Mi perfil» y el texto «Esto se ve en /u/qamxf5vshd1, excepto el correo…». La tarjeta del pasaporte muestra un avatar gris genérico, el nombre «QA valido 1», el usuario @qamxf5vshd1, las etiquetas «New Dev» (morada) y «Builder Challenge IID 2026» (verde) y la habilidad «Testing». Debajo empieza el formulario con el campo Nombre.
- **Resultado:** La cuenta se crea y la persona llega a su perfil.

### CP-PF-001_paso_editar-perfil

**Editar el perfil con datos válidos**

![Formulario de perfil con Organización «Comunidad QA», Habilidades «Testing» y GitHub completados, y el botón «Guardá los cambios».](CP-PF-001_paso_editar-perfil.png)

- **Caso:** CP-PF-001 · **Resultado:** [PASO]
- **Prueba:** [`03-perfil.spec.ts`](../../../../tests/e2e/specs/03-perfil.spec.ts)
- **Pantalla:** Parte inferior del formulario de «Mi perfil». Escritorio, 1280 px.
- **Acción:** La prueba completa los campos del perfil y guarda.
- **Qué se ve:** Campos con valores: Organización «Comunidad QA», Habilidades «Testing», GitHub «https://github.com/qa-ficticio». LinkedIn y Portafolio vacíos (texto guía «https://»). Abajo, el botón morado «Guardá los cambios» y el enlace «Ver perfil público». Al pie, «Builder Passport · ZEEK», «Builder Challenge IID 2026 · Costa Rica» y los enlaces a términos y privacidad.
- **Resultado:** Los datos quedan guardados en el formulario.

### CP-PF-022_paso_codigo-en-bio-como-texto

**Código HTML en la bio se muestra como texto y no se ejecuta**

![Perfil público de «QA p 11» donde la bio muestra como texto el código <img…><script>…</script> sin ejecutarlo.](CP-PF-022_paso_codigo-en-bio-como-texto.png)

- **Caso:** CP-PF-022 · **Resultado:** [PASO]
- **Prueba:** [`03-perfil.spec.ts`](../../../../tests/e2e/specs/03-perfil.spec.ts)
- **Pantalla:** Perfil público /u/qamxf5xx1911. Escritorio, 1280 px.
- **Acción:** La prueba guarda en la bio un texto con etiquetas HTML y script, y abre el perfil público.
- **Qué se ve:** Rótulo «Perfil público · /u/qamxf5xx1911», nombre «QA p 11», usuario @qamxf5xx1911 y etiqueta «New Dev». La bio se ve como texto plano: «<img src=x onerror="alert(1)"><script>alert(2)</script>». Debajo, la habilidad «Testing» y «GitHub · LinkedIn · Portafolio». A la derecha, un recuadro «Estado» con «No busca equipo», «Esta persona todavía no está en un equipo» y «El correo no se muestra en el perfil público».
- **Resultado:** El código no se ejecuta (no aparece ninguna alerta) y el correo no se muestra.

### CP-PF-013_paso_perfil-sin-foto

**Sin el servicio de fotos configurado, el perfil funciona igual**

![Página «Mi perfil» de «QA p 7» con avatar genérico, cargada sin el servicio de fotos.](CP-PF-013_paso_perfil-sin-foto.png)

- **Caso:** CP-PF-013 · **Resultado:** [PASO]
- **Prueba:** [`03-perfil.spec.ts`](../../../../tests/e2e/specs/03-perfil.spec.ts)
- **Pantalla:** Página «Mi perfil». Escritorio, 1280 px.
- **Acción:** La prueba abre el perfil en un entorno sin el token de subida de fotos.
- **Qué se ve:** Arriba, la barra superior de participante con el logo ZEEK a la izquierda y los enlaces Inicio, Mi proyecto, Mi equipo, Proyectos, Buscar equipo, Perfil, Cerrar sesión y un botón cuadrado de tema claro u oscuro. Título «Mi perfil», tarjeta del pasaporte de «QA p 7» (@qamxf5xx197) con avatar gris genérico, etiquetas «New Dev» y «Builder Challenge IID 2026» y habilidad «Testing». Debajo, el campo Nombre y, a la derecha, el recuadro de la foto de perfil con el avatar genérico.
- **Resultado:** La página carga completa sin foto y sin errores.

### CP-EQ-001_paso_crear-equipo

**Crear un equipo: quien lo crea queda como lead y recibe un código de 8 caracteres**

![Pantalla del equipo «Equipo Códigos QA» con 1 de 6 integrantes, código C2HSHMPJ y la creadora como Lead.](CP-EQ-001_paso_crear-equipo.png)

- **Caso:** CP-EQ-001 y CP-EQ-003 · **Resultado:** [PASO]
- **Prueba:** [`04-equipos.spec.ts`](../../../../tests/e2e/specs/04-equipos.spec.ts)
- **Pantalla:** Página /equipo del equipo recién creado. Escritorio, 1280 px.
- **Acción:** La prueba crea el equipo «Equipo Códigos QA» y regenera el código varias veces para revisar su formato.
- **Qué se ve:** Arriba se lee «Código regenerado. El link anterior ya no funciona.». Título «Equipo Códigos QA» y descripción «Creado por la prueba E2E». Recuadro: «Faltan 2 personas para poder entregar. Hoy son 1 de 6…». «Integrantes: 1 de 6» con una barra de 6 segmentos. «Código de invitación» C2HSHMPJ con los botones «Copiá el link» y «Regenerar código». Integrante único: «QA p 13» con la etiqueta «Lead». Abajo, «Buscar personas» y «Salí del equipo».
- **Resultado:** El equipo se crea, la persona es lead y el código tiene 8 caracteres.

### CP-EQ-008_paso_equipo-lleno-rechaza

**Equipo lleno: la séptima persona no entra**

![Página «Todavía no estás en un equipo» de la séptima persona, que no pudo entrar al equipo lleno.](CP-EQ-008_paso_equipo-lleno-rechaza.png)

- **Caso:** CP-EQ-008 · **Resultado:** [PASO]
- **Prueba:** [`04-equipos.spec.ts`](../../../../tests/e2e/specs/04-equipos.spec.ts)
- **Pantalla:** Página /equipo de la séptima persona después de intentar unirse. Escritorio, 1280 px.
- **Acción:** La prueba intenta dos veces unir a una séptima persona a un equipo de 6.
- **Qué se ve:** Título «Todavía no estás en un equipo» y el texto «Para entregar un proyecto tenés que estar en un equipo de 3 a 6 personas…». A la izquierda, el formulario «Creá un equipo»; a la derecha, «Unite con un código» con el botón «Unirme» y el texto «También podés entrar con un link como /equipo/unirse/[código]».
- **Resultado:** La persona sigue sin equipo: el equipo lleno no la acepta. (El mensaje exacto lo comprueba la prueba; en esta captura final ya no se ve.)

### CP-EQ-023_paso_indicador-4-de-6

**Indicador de integrantes en 4 de 6**

![Pantalla de equipo con el aviso verde «Este equipo ya puede entregar. Son 4 de 6 integrantes.»](CP-EQ-023_paso_indicador-4-de-6.png)

- **Caso:** CP-EQ-023 · **Resultado:** [PASO]
- **Prueba:** [`04-equipos.spec.ts`](../../../../tests/e2e/specs/04-equipos.spec.ts)
- **Pantalla:** Página /equipo de un equipo con 4 integrantes. Escritorio, 1280 px.
- **Acción:** La prueba arma un equipo de 4 personas y abre su pantalla.
- **Qué se ve:** Título «Equipo qamxf5yomw2». Recuadro verde: «Este equipo ya puede entregar. Son 4 de 6 integrantes.». «Integrantes: 4 de 6» con 4 de 6 segmentos rellenos. Código de invitación APVX9CVF. Lista: «QA eqlead 1» (Lead), «QA eqm1 3» (Integrante)…
- **Resultado:** El indicador muestra 4 de 6 y avisa que el equipo ya puede entregar.

### CP-AD-001_paso_admin-entra-al-panel

**El admin entra al panel de administración**

![Panel de admin con las tarjetas 21 participantes, 2 equipos, proyectos sin dato y 1 juez.](CP-AD-001_paso_admin-entra-al-panel.png)

- **Caso:** CP-AD-001 · **Resultado:** [PASO]
- **Prueba:** [`01-permisos.spec.ts`](../../../../tests/e2e/specs/01-permisos.spec.ts)
- **Pantalla:** Página «Panel de admin» (/admin). Escritorio, 1280 px.
- **Acción:** La prueba inicia sesión como admin y abre /admin.
- **Qué se ve:** Barra superior de admin: Inicio, Admin (marcado), Buscar equipo, Perfil y Cerrar sesión. Título «Panel de admin». Cuatro tarjetas: 21 Participantes, 2 Equipos, «—» Proyectos enviados y 1 Jueces. Nota: «Los proyectos enviados aparecen cuando esté lista la tabla de proyectos (#22).». Recuadro «Builder Challenge IID 2026», Estado «Abierto», Cierre «Fecha por confirmar». Debajo, enlaces a Participantes, Equipos y Exportar con su descripción.
- **Resultado:** El admin ve el panel con los totales.

### CP-AD-007_paso_asignar-equipo-lleno

**El admin no puede asignar a nadie a un equipo lleno**

![Pantalla de «Equipo Lleno QA» que sigue en 6 de 6 integrantes después del intento de asignación.](CP-AD-007_paso_asignar-equipo-lleno.png)

- **Caso:** CP-AD-007 · **Resultado:** [PASO]
- **Prueba:** [`05-admin.spec.ts`](../../../../tests/e2e/specs/05-admin.spec.ts)
- **Pantalla:** Página /equipo de «Equipo Lleno QA» vista por su lead, después del intento del admin. Escritorio, 1280 px.
- **Acción:** La prueba revisa que el selector del admin no ofrezca el equipo lleno, fuerza el envío de la asignación y luego abre la pantalla del equipo.
- **Qué se ve:** Título «Equipo Lleno QA», descripción «Equipo de prueba con 6 integrantes (cupo completo).». Recuadro verde «Este equipo ya puede entregar. Son 6 de 6 integrantes.». «Integrantes: 6 de 6» con la barra completa. Código QAFULL66. Lista: «Integrante Lleno 1» (Lead) e «Integrante Lleno 2» con el botón rojo «Sacar del equipo»…
- **Resultado:** El equipo sigue con 6 de 6: la asignación forzada no agregó a nadie.

### EXP-03_paso_modo-oscuro

**El modo oscuro se mantiene al recargar**

![Página de inicio en modo oscuro con el título «The future is built together.»](EXP-03_paso_modo-oscuro.png)

- **Caso:** EXP-03 (extra) · **Resultado:** [PASO]
- **Prueba:** [`06-exploratorio.spec.ts`](../../../../tests/e2e/specs/06-exploratorio.spec.ts)
- **Pantalla:** Página de inicio sin sesión, en modo oscuro. Escritorio, 1280 px.
- **Acción:** La prueba activa el modo oscuro y recarga la página.
- **Qué se ve:** Fondo casi negro y texto blanco. Barra superior: logo ZEEK verde, Inicio, Iniciar sesión, botón morado «Creá tu perfil» y el botón de tema con un ícono de luna. Rótulo «Builder Challenge IID 2026» con la etiqueta verde «Abierto». Título grande «The future is built together.» y el texto que explica la plataforma. Botones «Creá tu perfil» e «Iniciá sesión». Tres columnas: Inicio del challenge, Cierre de entregas y Demo Day, todas «Fecha por confirmar».
- **Resultado:** Después de recargar, la página sigue en modo oscuro.

### CP-AU-030_paso_360px-inicio

**Página de inicio a 360 px de ancho, sin desplazamiento horizontal**

![Página de inicio en ancho de celular, en una sola columna, con botón «Menú» arriba.](CP-AU-030_paso_360px-inicio.png)

- **Caso:** CP-AU-030 (parcial) · **Resultado:** [PASO]
- **Prueba:** [`06-exploratorio.spec.ts`](../../../../tests/e2e/specs/06-exploratorio.spec.ts)
- **Pantalla:** Página de inicio completa en un ancho de celular de 360 px.
- **Acción:** La prueba abre la página con un ancho de 360 px y mide si aparece desplazamiento horizontal.
- **Qué se ve:** Barra superior con el logo ZEEK, el botón de tema y un botón «Menú». Todo el contenido va en una sola columna: rótulo «Builder Challenge IID 2026 · Abierto», título «The future is built together.», botones «Creá tu perfil» e «Iniciá sesión», las tres fechas «Fecha por confirmar», y las secciones «Cómo participa tu equipo» (pasos 1 a 3), «Qué pide la entrega» y «Requisitos de entrega». Ningún bloque se sale del ancho.
- **Resultado:** No hay desplazamiento horizontal.

### CP-AU-030_paso_360px-login

**Inicio de sesión a 360 px de ancho**

![Formulario «Iniciá sesión» en ancho de celular, con todos los campos en una columna.](CP-AU-030_paso_360px-login.png)

- **Caso:** CP-AU-030 (parcial) · **Resultado:** [PASO]
- **Prueba:** [`06-exploratorio.spec.ts`](../../../../tests/e2e/specs/06-exploratorio.spec.ts)
- **Pantalla:** Página «Iniciá sesión» a 360 px.
- **Acción:** Igual que la anterior, en /login.
- **Qué se ve:** Título «Iniciá sesión», texto «Entrá con el correo que usaste al registrarte.», botón gris «Continuar con Google» con la nota «Google se activa cuando existan las credenciales.», campos Correo y Contraseña («Mínimo 8 caracteres.»), botón morado «Entrar», enlace «¿Olvidaste la contraseña?» y «¿No tenés cuenta? Creá tu perfil». Al pie, los enlaces del sitio.
- **Resultado:** Todo entra en el ancho; no hay desplazamiento horizontal.

### CP-AU-030_paso_360px-registro

**Registro a 360 px de ancho**

![Paso 1 del registro en ancho de celular, con la vista previa del pasaporte debajo.](CP-AU-030_paso_360px-registro.png)

- **Caso:** CP-AU-030 (parcial) · **Resultado:** [PASO]
- **Prueba:** [`06-exploratorio.spec.ts`](../../../../tests/e2e/specs/06-exploratorio.spec.ts)
- **Pantalla:** Página «Creá tu perfil», paso 1 de 5, a 360 px.
- **Acción:** Igual que la anterior, en /registro.
- **Qué se ve:** Título «Creá tu perfil» y «Cinco pasos: cuenta, datos, bio, nivel y stack…». Barra de progreso y «Paso 1 de 5 · Tu cuenta». Campos Correo (obligatorio), Contraseña (obligatoria, con botón para mostrarla) y Usuario (opcional), la opción «Continuar con Google» y el botón morado «Continuar». Debajo, la tarjeta de vista previa del pasaporte con «Tu nombre» y @tuusuario.
- **Resultado:** Todo entra en el ancho; no hay desplazamiento horizontal.

### CP-AU-030_paso_360px-recuperar

**Recuperar contraseña a 360 px de ancho**

![Página «Recuperá tu contraseña» en ancho de celular.](CP-AU-030_paso_360px-recuperar.png)

- **Caso:** CP-AU-030 (parcial) · **Resultado:** [PASO]
- **Prueba:** [`06-exploratorio.spec.ts`](../../../../tests/e2e/specs/06-exploratorio.spec.ts)
- **Pantalla:** Página «Recuperá tu contraseña» a 360 px.
- **Acción:** Igual que la anterior, en la página de recuperación.
- **Qué se ve:** Título «Recuperá tu contraseña», texto «Te vamos a mandar un link al correo. Si el dominio todavía no está conectado, el envío puede no llegar y un admin puede copiar el link.», campo Correo, botón morado «Enviar link» y enlace «Volver a iniciar sesión».
- **Resultado:** Todo entra en el ancho; no hay desplazamiento horizontal.
