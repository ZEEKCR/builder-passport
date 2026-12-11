# Historias de usuario · PF · Perfiles y consentimiento

[Volver al índice de historias](README.md)

Cada historia dice quién la pide (rol), qué quiere y para qué. Debajo de la tabla está la ficha de cada una con sus criterios de aceptación.

## Resumen

| ID                    | Rol                     | Qué quiere                                                                           | Prioridad |
| --------------------- | ----------------------- | ------------------------------------------------------------------------------------ | --------- |
| [HU-PF-01](#hu-pf-01) | participante            | ver y editar mi perfil en `/perfil` (bio, ciudad, organización, habilidades y links) | [ALTA]    |
| [HU-PF-02](#hu-pf-02) | participante            | subir una foto de perfil                                                             | [ALTA]    |
| [HU-PF-03](#hu-pf-03) | usuario con sesión      | ver el perfil público `/u/[username]` de otra persona sin que se muestre su correo   | [ALTA]    |
| [HU-PF-04](#hu-pf-04) | participante sin equipo | activar «busco equipo» en mi perfil                                                  | [MEDIA]   |
| [HU-PF-05](#hu-pf-05) | participante            | cambiar desde `/perfil` mi consentimiento para compartir datos con patrocinadores    | [ALTA]    |

## Fichas

### HU-PF-01

**Ver y editar mi perfil**

- **Descripción general:** Como **participante** quiero **ver y editar mi perfil en `/perfil` (bio, ciudad, organización, habilidades y links)** para **que mi equipo, los jueces y los patrocinadores sepan quién soy**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-PF-01a](../02-requisitos/PF.md#rf-pf-01a), [RF-PF-01b](../02-requisitos/PF.md#rf-pf-01b), [RF-PF-02](../02-requisitos/PF.md#rf-pf-02), [RF-PF-03](../02-requisitos/PF.md#rf-pf-03), [RF-PF-04](../02-requisitos/PF.md#rf-pf-04), [RF-PF-10](../02-requisitos/PF.md#rf-pf-10)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que estoy en `/perfil` con sesión, **Cuando** cambio mi ciudad y mi bio y guardo, **Entonces** al recargar la página veo los datos nuevos.
  - **CA-2 (límite):** **Dado** una bio de 280 caracteres y otra de 281, **Cuando** guardo cada una (también con una solicitud directa), **Entonces** la de 280 se guarda y la de 281 se rechaza con «La bio no puede pasar de 280 caracteres.».
  - **CA-3 (error):** **Dado** un `username` que ya usa otra persona, **Cuando** guardo, **Entonces** veo «Ese nombre de usuario ya está en uso. Probá con otro.» y mi `username` no cambia.
  - **CA-4 (error):** **Dado** un link `javascript:alert(1)` en el campo de GitHub, **Cuando** guardo, **Entonces** se rechaza; qué otros formatos son válidos está por definir.
  - **CA-5 (seguridad):** **Dado** que soy Beto con sesión, **Cuando** mando una solicitud directa para cambiar el perfil de Carla, **Entonces** no cambia el perfil de Carla (el servidor toma la persona de la sesión, no de la solicitud).

### HU-PF-02

**Subir mi foto de perfil**

- **Descripción general:** Como **participante** quiero **subir una foto de perfil** para **que me reconozcan en mi equipo y en mi perfil público**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-PF-05a](../02-requisitos/PF.md#rf-pf-05a), [RF-PF-05b](../02-requisitos/PF.md#rf-pf-05b), [RF-PF-05c](../02-requisitos/PF.md#rf-pf-05c), [RF-PF-06](../02-requisitos/PF.md#rf-pf-06), [RNF-PF-02](../02-requisitos/PF.md#rnf-pf-02)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** una imagen PNG de 500 KB (kilobytes), **Cuando** la subo, **Entonces** se guarda en Vercel Blob y aparece en mi perfil.
  - **CA-2 (límite):** **Dado** una imagen de 2 097 153 bytes, **Cuando** la subo, **Entonces** se rechaza con «La foto no puede pesar más de 2 MB.» y mi foto anterior no cambia.
  - **CA-3 (por definir):** **Dado** una imagen de 2 097 152 bytes, **Cuando** la subo, **Entonces** hoy se acepta; si es lo correcto está por definir.
  - **CA-4 (error):** **Dado** un GIF o un PDF, **Cuando** lo subo (también con una solicitud directa), **Entonces** se rechaza con «La foto tiene que ser JPG, PNG o WebP.».
  - **CA-5 (seguridad):** **Dado** un PDF renombrado a `foto.png`, **Cuando** lo subo con una solicitud directa que dice `image/png`, **Entonces** debería rechazarse; hoy el código confía en lo que declara el navegador.
  - **CA-6 (camino feliz):** **Dado** un ambiente sin `BLOB_READ_WRITE_TOKEN`, **Cuando** uso mi perfil, **Entonces** todo funciona, solo que sin la opción de foto.

### HU-PF-03

**Ver el perfil público de otra persona**

- **Descripción general:** Como **usuario con sesión** quiero **ver el perfil público `/u/[username]` de otra persona sin que se muestre su correo** para **conocer sus habilidades sin invadir su privacidad**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-PF-07](../02-requisitos/PF.md#rf-pf-07), [RNF-PF-01](../02-requisitos/PF.md#rnf-pf-01), [RNF-PF-06](../02-requisitos/PF.md#rnf-pf-06)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que tengo sesión, **Cuando** abro `/u/carla`, **Entonces** veo los datos públicos de Carla y no veo su correo.
  - **CA-2 (seguridad):** **Dado** que no tengo sesión, **Cuando** abro `/u/carla`, **Entonces** me manda a `/login` y no veo el perfil.
  - **CA-3 (error):** **Dado** un `username` que no existe, **Cuando** abro `/u/nadie`, **Entonces** veo un 404 (página no encontrada).
  - **CA-4 (seguridad):** **Dado** que pido la página de Carla, **Cuando** reviso el HTML (HyperText Markup Language, el código de la página) que llega al navegador, **Entonces** el correo no aparece en ninguna parte, ni oculto.
  - **CA-5 (seguridad):** **Dado** que Carla puso `<script>alert(1)</script>` en su bio, **Cuando** abro su perfil, **Entonces** veo el texto tal cual y no se ejecuta nada.

### HU-PF-04

**Activar «busco equipo»**

- **Descripción general:** Como **participante sin equipo** quiero **activar «busco equipo» en mi perfil** para **que otras personas y los admins me encuentren**.
- **Prioridad:** [MEDIA]
- **Requisitos relacionados:** [RF-PF-08](../02-requisitos/PF.md#rf-pf-08)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que no tengo equipo, **Cuando** activo el interruptor y guardo, **Entonces** aparezco en `/buscar-equipo`.
  - **CA-2 (camino feliz):** **Dado** que tengo el interruptor activo, **Cuando** lo desactivo, **Entonces** dejo de aparecer en `/buscar-equipo`.
  - **CA-3 (por definir):** **Dado** que tengo el interruptor activo, **Cuando** me uno a un equipo, **Entonces** dejo de aparecer en la lista; si el interruptor debe apagarse solo está por definir.
  - **CA-4 (seguridad):** **Dado** que soy Beto, **Cuando** mando una solicitud directa para cambiar el «busco equipo» de Carla, **Entonces** el de Carla no cambia (el servidor usa la persona de la sesión).

### HU-PF-05

**Cambiar mi consentimiento para patrocinadores**

- **Descripción general:** Como **participante** quiero **cambiar desde `/perfil` mi consentimiento para compartir datos con patrocinadores** para **controlar si mis datos salen en las exportaciones**.
- **Prioridad:** [ALTA]
- **Requisitos relacionados:** [RF-PF-09a](../02-requisitos/PF.md#rf-pf-09a), [RF-PF-09b](../02-requisitos/PF.md#rf-pf-09b)
- **Criterios de aceptación:**
  - **CA-1 (camino feliz):** **Dado** que acepté en el registro, **Cuando** lo retiro desde `/perfil`, **Entonces** `consents.accepted` queda en falso.
  - **CA-2 (camino feliz):** **Dado** que lo retiré, **Cuando** lo vuelvo a aceptar, **Entonces** `accepted` queda en verdadero; si debe cambiar la fecha o guardar historial está por definir.
  - **CA-3 (seguridad):** **Dado** que soy Beto, **Cuando** mando una solicitud directa para cambiar el consentimiento de Carla, **Entonces** el de Carla no cambia.
  - **CA-4 (camino feliz):** **Dado** que retiré mi consentimiento, **Cuando** un admin descarga participantes con «solo con consentimiento», **Entonces** no aparezco (se prueba cuando exista HU-AD-03a).
