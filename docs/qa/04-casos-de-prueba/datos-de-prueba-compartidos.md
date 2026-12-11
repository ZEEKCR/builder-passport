# Datos de prueba compartidos (diseño de los casos)

[Volver al índice de casos de prueba](README.md)

> Estos son los datos ficticios con los que se **diseñaron** los casos (Ana, Beto, Carla…). Las pruebas que ya se **ejecutaron** usan la base fija de [`tests/e2e/test-data/`](../../../tests/e2e/test-data/README.md) (23 personas y 2 equipos con correos `@zeek-qa.test`), que cualquiera puede sembrar en su base local.

Datos que usan todos los CP (casos de prueba). Así cada tester prepara lo mismo y los resultados se pueden comparar. Todas las personas son **ficticias** y los correos usan el dominio reservado `ejemplo.com` ([SUPUESTO]: lo propone QA (aseguramiento de la calidad), no el plan). Nunca se usan datos reales. Siglas: CP (caso de prueba), QA (aseguramiento de la calidad), CSV (Comma-Separated Values, valores separados por comas), MVP (producto mínimo viable), UI (User Interface, interfaz de usuario) y API (Application Programming Interface, interfaz de programación).

> **Ejemplo:** cuando un caso dice «Iniciar sesión como Beto», es la cuenta `beto@ejemplo.com` con la contraseña `clave-QA-2026`, member de Team Alfa.

---

## Personas

Contraseña de todas: `clave-QA-2026` (ficticia, solo para el ambiente de pruebas). Ana, Beto, Carla, Laura, Mario y Team Beta salen de Roles y usuarios; Dani, Nora y el relleno son nuevos de esta carpeta ([SUPUESTO]). El consentimiento inicial de cada persona está en la tabla; si un caso necesita otro, lo dice en sus precondiciones.

| Persona         | Cuenta                                      | Rol y situación inicial                                                                     | Se usa en                                      |
| --------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Ana             | `ana@ejemplo.com`                           | `participant`, lead de Team Alfa, consentimiento aceptado                                   | Equipo, proyecto, perfil                       |
| Beto            | `beto@ejemplo.com`                          | `participant`, member de Team Alfa, **sin** consentimiento                                  | Unirse, salir, login, filtro de consentimiento |
| Carla           | `carla@ejemplo.com`                         | `participant` sin equipo, «busco equipo» activo, habilidad «Diseño», **sin** consentimiento | Buscar equipo, asignación del admin            |
| Dani            | `dani@ejemplo.com`                          | `participant`, lead de Team Beta                                                            | Casos de «otro equipo»                         |
| Laura           | `laura@ejemplo.com`                         | `judge`, asignada al evento                                                                 | Calificación                                   |
| Mario           | `mario@ejemplo.com`                         | `judge`, asignado al evento                                                                 | Notas de otro juez, promedios                  |
| Nora            | `nora@ejemplo.com`                          | `judge` sin asignación                                                                      | Juez sin asignación                            |
| Admin de prueba | `admin@ejemplo.com`                         | `admin`, creado con `pnpm seed:admin`                                                       | Panel, exportación, cierre                     |
| Relleno         | `eli@`, `fer@`, `gabi@`, `hugo@ejemplo.com` | `participant` sin equipo                                                                    | Llenar equipos hasta 3, 5 o 6                  |
| Correo nuevo    | `qa.nuevo+NN@ejemplo.com`                   | Sin cuenta (NN = número de corrida)                                                         | Registro                                       |

> **Ejemplo:** para «equipo de 6», Team Alfa = Ana, Beto, Eli, Fer, Gabi y Hugo. Para el séptimo se usa Carla.

---

## Equipos y evento

| Dato                          | Valor inicial                                                              | Cómo se prepara                                                                                                                                                                                                     |
| ----------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Evento                        | Uno solo, «abierto», con cierre mañana a las 23:59:59 (hora de Costa Rica) | `pnpm db:seed` crea el evento con la fecha de la variable `EVENT_CLOSE_AT`; **sin esa variable el evento queda sin fecha y nunca cierra** (ver CP-CI-018). Después se cambia con `pnpm event:close-date AAAA-MM-DD` |
| Cierre a una hora exacta      | Por ejemplo, dentro de 2 minutos                                           | `pnpm event:close-date 2026-12-11T10:00:00-06:00`: el script acepta una fecha ISO (formato internacional de fecha y hora) con zona horaria. Con solo `AAAA-MM-DD` el cierre queda a las 23:59:59 de Costa Rica      |
| Evento cerrado                | Cierre ayer                                                                | `pnpm event:close-date` con la fecha de ayer, **antes** de correr los casos de cierre                                                                                                                               |
| Team Alfa                     | Ana (lead) y Beto (member)                                                 | Ana crea el equipo en `/equipo`; Beto se une con el código                                                                                                                                                          |
| Team Beta                     | Dani (lead)                                                                | Dani crea el equipo                                                                                                                                                                                                 |
| Proyecto de Team Alfa         | `draft`                                                                    | Cuando exista `/proyecto`                                                                                                                                                                                           |
| Código de invitación inválido | `ZZZZ9999` (8 caracteres) y `ABC12` (5)                                    | Escribirlo a mano                                                                                                                                                                                                   |

> **Ejemplo:** CP-CI-004 necesita el evento cerrado: primero se corre `pnpm event:close-date` con la fecha de ayer y después se ejecuta el caso. `page.clock` de Playwright no sirve, porque el cierre se calcula con la hora del servidor.

---

## Archivos y textos especiales

| Dato                                                                 | Para qué                                     | Cómo se arma                                                                        |
| -------------------------------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------- |
| `foto-ok.png` (≈200 KB)                                              | Foto válida                                  | Cualquier imagen PNG (formato de imagen) chica                                      |
| `foto-2mb-exacto.jpg` (2.097.152 bytes)                              | Borde de 2 MB                                | Rellenar un JPG (formato de imagen) hasta el byte exacto; anotar el tamaño en bytes |
| `foto-2mb-mas1.jpg` (2.097.153 bytes)                                | Justo encima del límite                      | Igual que el anterior, 1 byte más                                                   |
| `foto-falsa.jpg` (un PDF (formato de documento) renombrado a `.jpg`) | Archivo disfrazado (CP-PF-012)               | Cambiar solo la extensión de cualquier PDF                                          |
| `foto.gif` y `documento.pdf`                                         | Tipos no permitidos para la foto (CP-PF-012) | Cualquier GIF (formato de imagen animada) y cualquier PDF                           |
| Bio de 280 y de 281 caracteres                                       | Borde de la bio                              | Generar con `"a".repeat(280)` en la consola del navegador                           |
| `<script>alert(1)</script>`                                          | Código en textos                             | Pegar en nombre, bio o campos del proyecto                                          |
| `javascript:alert(1)`                                                | Link peligroso                               | Pegar en un campo de link                                                           |
| `=HYPERLINK("http://x")`                                             | Fórmula en el CSV                            | Pegar en la bio                                                                     |
| «José Ñúñez»                                                         | Tildes y eñes en el CSV                      | Nombre de una persona de relleno                                                    |

> **Ejemplo:** si el caso de 2 MB falla, el reporte tiene que decir el tamaño exacto en bytes; «una foto de 2 MB» no se puede reproducir.

---
