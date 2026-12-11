# Reglas de negocio transversales

[Volver al índice de requisitos](README.md)

Reglas que valen para todas las áreas. Cada requisito de área que las aplica lo indica.

## Resumen

| ID              | Regla                                                    |
| --------------- | -------------------------------------------------------- |
| [RN-01](#rn-01) | Toda regla se valida en el servidor                      |
| [RN-02](#rn-02) | Textos en español de Costa Rica con voseo                |
| [RN-03](#rn-03) | Primero celular, y funciona en celular y computadora     |
| [RN-04](#rn-04) | Accesibilidad AA                                         |
| [RN-05](#rn-05) | Horas en UTC y en hora de Costa Rica                     |
| [RN-06](#rn-06) | Privacidad: correos y notas nunca a quien no corresponde |
| [RN-07](#rn-07) | Sin secretos en el repositorio                           |
| [RN-08](#rn-08) | Los nombres del plan se usan tal cual                    |
| [RN-09](#rn-09) | El plan manda; lo que no define, no se inventa           |
| [RN-10](#rn-10) | Los videos nunca se suben                                |
| [RN-11](#rn-11) | Todo cuelga de un evento                                 |
| [RN-12](#rn-12) | La URL de la app sale de `APP_URL`                       |
| [RN-13](#rn-13) | Rol equivocado ve 404; sin sesión va a `/login`          |
| [RN-14](#rn-14) | El cierre afecta a varias áreas                          |

## Detalle

### RN-01

**Toda regla se valida en el servidor**

- **Regla:** Toda regla de negocio y todo permiso se comprueba en el servidor. La pantalla puede ayudar (deshabilitar un botón, avisar antes), pero el servidor rechaza igual una solicitud directa que salte la pantalla.
- **Requisitos que la aplican:** RNF-AU-01, RNF-PF-02, RNF-EQ-01, RNF-PR-01, RNF-CI-01, RNF-JZ-01, RNF-GA-01, RNF-AD-01

### RN-02

**Textos en español de Costa Rica con voseo**

- **Regla:** Todo texto de la interfaz, incluidos errores, avisos y correos, usa español de Costa Rica con voseo («Creá», «Unite», «Revisá»).
- **Requisitos que la aplican:** RNF-AU-04, RNF-PF-05, RNF-EQ-05, RNF-PR-04

### RN-03

**Primero celular, y funciona en celular y computadora**

- **Regla:** Cada pantalla se usa completa en un celular de 360 px de ancho y en computadora, sin desplazamiento horizontal ni elementos cortados.
- **Requisitos que la aplican:** RNF-AU-06, RNF-PF-05, RNF-EQ-05, RNF-PR-04, RNF-JZ-04, RNF-GA-03, RNF-AD-05

### RN-04

**Accesibilidad AA**

- **Regla:** Cada pantalla cumple contraste AA (nivel AA de las pautas WCAG, Web Content Accessibility Guidelines), todos los campos tienen etiqueta y todo se puede usar con teclado.
- **Requisitos que la aplican:** RNF-AU-05, RNF-PF-04, RNF-EQ-04, RNF-PR-05, RNF-JZ-04, RNF-GA-03, RNF-AD-05

### RN-05

**Horas en UTC y en hora de Costa Rica**

- **Regla:** Toda fecha se guarda en UTC (Coordinated Universal Time, tiempo universal coordinado) con `timestamptz` y se muestra en hora de Costa Rica (`America/Costa_Rica`, UTC-6).
- **Requisitos que la aplican:** RF-CI-03b, RF-CI-06, RNF-CI-02, RF-PR-05b

### RN-06

**Privacidad: correos y notas nunca a quien no corresponde**

- **Regla:** El correo de una persona nunca aparece en su perfil público ni en la galería; las notas de jueces nunca llegan a participantes ni a otros jueces; los archivos con datos personales solo los descarga un admin y respetan el consentimiento.
- **Requisitos que la aplican:** RNF-PF-01, RF-JZ-06a, RF-JZ-06b, RNF-JZ-02, RNF-GA-02, RNF-AD-02

### RN-07

**Sin secretos en el repositorio**

- **Regla:** Claves y contraseñas viven en variables de entorno; el repositorio y `.env.example` no tienen valores reales.
- **Requisitos que la aplican:** RNF-AU-02

### RN-08

**Los nombres del plan se usan tal cual**

- **Regla:** Tablas, campos, estados, roles y rutas se llaman exactamente como en el plan. QA usa esos nombres en casos y reportes, y reporta como diferencia cualquier nombre distinto.
- **Requisitos que la aplican:** RF-CI-08, RF-CI-09, RF-GA-04

### RN-09

**El plan manda; lo que no define, no se inventa**

- **Regla:** Si el código y el plan no coinciden, manda el plan. Si algo no está definido, QA no lo convierte en regla: abre una para el PM (gerente de proyecto) (PM, Project Manager o gerente de proyecto) y marca el caso «en espera».
- **Requisitos que la aplican:** RF-AU-03, RF-AU-04a, RF-EQ-01a, RF-CI-03a

### RN-10

**Los videos nunca se suben**

- **Regla:** Ninguna parte de la plataforma acepta archivos de video; solo se guardan links.
- **Requisitos que la aplican:** RF-PR-06, RF-DO-05, RNF-DO-03

### RN-11

**Todo cuelga de un evento**

- **Regla:** El perfil es global; equipos, proyectos, asignaciones de jueces y criterios pertenecen a un evento. Hoy existe un solo evento, pero las reglas se escriben «por evento».
- **Requisitos que la aplican:** RF-EQ-03, RF-PR-01a, RF-JZ-01a, RF-JZ-09

### RN-12

**La URL de la app sale de `APP_URL`**

- **Regla:** Toda dirección completa de la app (links de invitación, recuperación, unirse) se arma con `APP_URL`, nunca escrita en el código.
- **Requisitos que la aplican:** RF-AU-13a, RF-AU-06, RF-EQ-12

### RN-13

**Rol equivocado ve 404; sin sesión va a `/login`**

- **Regla:** Una ruta que pide un rol responde 404 (no encontrado) a quien tiene otro rol, para no revelar que existe; sin sesión, manda a `/login`.
- **Requisitos que la aplican:** RF-AU-08a, RF-AU-08b, RF-AU-08c, RF-AD-01, RF-EQ-10

### RN-14

**El cierre afecta a varias áreas**

- **Regla:** Después de `events.submissions_close_at` nada se edita: ni equipos ni proyectos. Todas las áreas usan la misma hora del servidor y la misma regla.
- **Requisitos que la aplican:** RF-CI-01, RF-CI-02, RF-EQ-08, RF-CI-05, RF-CI-09
