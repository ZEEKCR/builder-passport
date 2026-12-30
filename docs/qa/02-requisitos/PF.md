# Requisitos · PF · Perfiles y consentimiento

[Volver al índice de requisitos](README.md)

Requisitos funcionales (RF) y no funcionales (RNF) del área. Cada requisito trae su enunciado, tipo, prioridad, alcance y criterios de aceptación (Dado / Cuando / Entonces).

## Resumen

| ID                      | Requisito                                          | Tipo                         | Prioridad |
| ----------------------- | -------------------------------------------------- | ---------------------------- | --------- |
| [RF-PF-01a](#rf-pf-01a) | Ver el propio perfil en `/perfil`                  | Funcional                    | [MEDIA]   |
| [RF-PF-01b](#rf-pf-01b) | Editar el propio perfil                            | Funcional                    | [ALTA]    |
| [RF-PF-02](#rf-pf-02)   | Bio de máximo 280 caracteres                       | Funcional                    | [MEDIA]   |
| [RF-PF-03](#rf-pf-03)   | `username` único al editar                         | Funcional                    | [ALTA]    |
| [RF-PF-04](#rf-pf-04)   | Las URL del perfil se validan                      | Funcional                    | [MEDIA]   |
| [RF-PF-05a](#rf-pf-05a) | Foto de máximo 2 MB                                | Funcional                    | [MEDIA]   |
| [RF-PF-05b](#rf-pf-05b) | Foto solo JPG, PNG o WebP                          | Funcional                    | [MEDIA]   |
| [RF-PF-05c](#rf-pf-05c) | La foto se guarda en Vercel Blob                   | Funcional                    | [MEDIA]   |
| [RF-PF-06](#rf-pf-06)   | Sin token de Blob, el perfil funciona sin foto     | Funcional                    | [MEDIA]   |
| [RF-PF-07](#rf-pf-07)   | Perfil público para usuarios con sesión            | Funcional                    | [MEDIA]   |
| [RF-PF-08](#rf-pf-08)   | Interruptor «busco equipo»                         | Funcional                    | [MEDIA]   |
| [RF-PF-09a](#rf-pf-09a) | Consentimiento guardado al registrarse             | Funcional                    | [ALTA]    |
| [RF-PF-09b](#rf-pf-09b) | Cambiar el consentimiento desde el perfil          | Funcional                    | [ALTA]    |
| [RF-PF-10](#rf-pf-10)   | Solo la persona dueña edita su perfil              | Funcional                    | [ALTA]    |
| [RNF-PF-01](#rnf-pf-01) | El perfil público nunca expone el correo           | No funcional (privacidad)    | [ALTA]    |
| [RNF-PF-02](#rnf-pf-02) | Tipo y tamaño de la foto se validan en el servidor | No funcional (seguridad)     | [ALTA]    |
| [RNF-PF-03](#rnf-pf-03) | Robustez sin token de Blob (duplicado)             | No funcional (robustez)      | [BAJA]    |
| [RNF-PF-04](#rnf-pf-04) | Accesibilidad AA en perfil                         | No funcional (accesibilidad) | [MEDIA]   |
| [RNF-PF-05](#rnf-pf-05) | Perfil en celular y con voseo                      | No funcional (usabilidad)    | [MEDIA]   |
| [RNF-PF-06](#rnf-pf-06) | Texto de la persona mostrado sin ejecutar código   | No funcional (seguridad)     | [ALTA]    |

## Detalle

### RF-PF-01a

**Ver el propio perfil en `/perfil`**

- **Enunciado:** Un participante con sesión abre `/perfil` y ve sus datos: foto, bio, ciudad, organización, habilidades, `github_url`, `linkedin_url`, `portfolio_url` y el interruptor «busco equipo».
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana, participante con perfil completo, Cuando abre `/perfil`, Entonces ve los nueve campos del plan con sus valores.

### RF-PF-01b

**Editar el propio perfil**

- **Enunciado:** Desde `/perfil` la persona cambia cualquiera de esos campos, guarda, y al recargar ve los valores nuevos.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana en `/perfil`, Cuando cambia la ciudad a «Cartago» y guarda, Entonces al recargar ve «Cartago».
  - **CA-2:** Dado Ana en `/perfil`, Cuando borra el contenido de organización y guarda, Entonces el campo queda vacío y no da error.

### RF-PF-02

**Bio de máximo 280 caracteres**

- **Enunciado:** El servidor acepta una bio de hasta 280 caracteres y rechaza una de 281 o más.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado `/perfil`, Cuando la bio tiene 280 caracteres, Entonces se guarda.
  - **CA-2:** Dado `/perfil`, Cuando la bio tiene 281 caracteres, Entonces se rechaza con «La bio no puede pasar de 280 caracteres.».

### RF-PF-03

**`username` único al editar**

- **Enunciado:** Al editar el perfil no se puede elegir un `username` que ya usa otra persona.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado que Beto usa `beto`, Cuando Ana intenta cambiar su `username` a `Beto`, Entonces se rechaza.

### RF-PF-04

**Las URL del perfil se validan**

- **Enunciado:** `github_url`, `linkedin_url` y `portfolio_url` solo se guardan si son direcciones web válidas; un texto que no es dirección se rechaza con un mensaje.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado `/perfil`, Cuando `github_url` = `hola`, Entonces se rechaza.
  - **CA-2:** Dado `/perfil`, Cuando `github_url` = `https://gitlab.com/ana`, Entonces el resultado está por definir (el código lo acepta).

### RF-PF-05a

**Foto de máximo 2 MB**

- **Enunciado:** El servidor rechaza fotos de perfil de más de 2 MB (megabytes).
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado una imagen PNG de 2 097 153 bytes, Cuando se sube, Entonces se rechaza con «La foto no puede pesar más de 2 MB.».
  - **CA-2:** Dado una imagen PNG de 2 097 152 bytes, Cuando se sube, Entonces el resultado está por definir (el código la acepta).

### RF-PF-05b

**Foto solo JPG, PNG o WebP**

- **Enunciado:** El servidor acepta fotos JPG, PNG o WebP (formatos de imagen) y rechaza cualquier otro tipo.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un GIF, Cuando se sube como foto, Entonces se rechaza con «La foto tiene que ser JPG, PNG o WebP.».
  - **CA-2:** Dado un PDF renombrado a `foto.jpg`, Cuando se sube, Entonces el resultado está por definir.

### RF-PF-05c

**La foto se guarda en Vercel Blob**

- **Enunciado:** Una foto aceptada se guarda en Vercel Blob y `profiles.photo_url` apunta a esa dirección (la base guarda solo la dirección, no el archivo).
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado una foto válida, Cuando se sube, Entonces `photo_url` empieza con la dirección de Vercel Blob y la imagen se ve en `/perfil`.

### RF-PF-06

**Sin token de Blob, el perfil funciona sin foto**

- **Enunciado:** Si falta `BLOB_READ_WRITE_TOKEN`, la persona puede ver y editar el resto del perfil; solo la foto no se sube y ve un aviso.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un preview sin `BLOB_READ_WRITE_TOKEN`, Cuando Ana cambia su bio y también intenta subir foto, Entonces la bio se guarda y la foto muestra el aviso de que la subida no está configurada.

### RF-PF-07

**Perfil público para usuarios con sesión**

- **Enunciado:** Una persona con sesión abre `/u/[username]` y ve el perfil público de esa persona; sin sesión, va a `/login`; si el `username` no existe, ve 404.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Beto con sesión, Cuando abre `/u/ana`, Entonces ve el perfil público de Ana.
  - **CA-2:** Dado un visitante sin sesión, Cuando abre `/u/ana`, Entonces llega a `/login`.
  - **CA-3:** Dado Beto con sesión, Cuando abre `/u/no-existe`, Entonces ve 404.

### RF-PF-08

**Interruptor «busco equipo»**

- **Enunciado:** Desde `/perfil` la persona activa o desactiva «busco equipo» (`looking_for_team`) y el valor queda guardado.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Carla sin equipo con el interruptor apagado, Cuando lo activa y guarda, Entonces `looking_for_team` = verdadero y aparece en `/buscar-equipo`.

### RF-PF-09a

**Consentimiento guardado al registrarse**

- **Enunciado:** Al registrarse se guarda una fila en `consents` con `type` = `share_with_sponsors` y `accepted` igual a lo que marcó la persona; si aceptó, `accepted_at` lleva la hora.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un registro con la casilla marcada, Cuando termina, Entonces `consents.accepted` = verdadero y `accepted_at` tiene la hora del servidor.
  - **CA-2:** Dado un registro con la casilla sin marcar, Cuando termina, Entonces `consents.accepted` = falso.

### RF-PF-09b

**Cambiar el consentimiento desde el perfil**

- **Enunciado:** Desde `/perfil` la persona cambia su consentimiento y el valor nuevo es el que usa la exportación desde ese momento.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana con consentimiento aceptado, Cuando lo retira en `/perfil`, Entonces `accepted` = falso y no aparece en el CSV con el filtro «solo con consentimiento».

### RF-PF-10

**Solo la persona dueña edita su perfil**

- **Enunciado:** Ningún participante puede cambiar el perfil de otra persona, ni con una solicitud directa; la excepción del admin está en RF-AD-03b.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Beto con sesión, Cuando envía directo la acción de guardar perfil con datos de Ana, Entonces solo cambia el perfil de Beto.

### RNF-PF-01

**El perfil público nunca expone el correo**

- **Enunciado:** Ni la pantalla de `/u/[username]` ni la respuesta del servidor que la alimenta incluyen el correo u otros datos privados de la persona.
- **Tipo:** No funcional (privacidad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado `/u/ana`, Cuando se revisa el HTML (lenguaje de marcado de la página) y las respuestas en las herramientas del navegador, Entonces no aparece `ana@ejemplo.com`.

### RNF-PF-02

**Tipo y tamaño de la foto se validan en el servidor**

- **Enunciado:** Aunque se salte el formulario, el servidor rechaza fotos de más de 2 MB o de un tipo no permitido.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado una solicitud directa con un archivo de 3 MB, Cuando llega al servidor, Entonces se rechaza y `photo_url` no cambia.

### RNF-PF-03

**Robustez sin token de Blob (duplicado)**

- **Enunciado:** Duplicado de RF-PF-06. Se conserva el ID para no romper la trazabilidad; se prueba con los casos de RF-PF-06.
- **Tipo:** No funcional (robustez) · **Prioridad:** [BAJA] · **Alcance:** Obligatorio (15 dic)

### RNF-PF-04

**Accesibilidad AA en perfil**

- **Enunciado:** `/perfil` y `/u/[username]` cumplen contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines), con etiqueta en cada campo y uso completo con teclado.
- **Tipo:** No funcional (accesibilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado `/perfil`, Cuando se edita solo con teclado, Entonces se puede llegar a «Guardar» y guardar.

### RNF-PF-05

**Perfil en celular y con voseo**

- **Enunciado:** `/perfil` y `/u/[username]` se usan completos en 360 px y en computadora, y sus textos usan voseo.
- **Tipo:** No funcional (usabilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un ancho de 360 px, Cuando Ana edita su perfil, Entonces no hay desplazamiento horizontal y los mensajes dicen, por ejemplo, «Elegí una imagen.».

### RNF-PF-06

**Texto de la persona mostrado sin ejecutar código**

- **Enunciado:** Si alguien escribe código en su nombre, bio u otro campo (por ejemplo `<script>`), la página lo muestra como texto y no lo ejecuta.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana con bio `<script>alert(1)</script>`, Cuando Beto abre `/u/ana`, Entonces ve ese texto literal y no aparece ninguna alerta.
