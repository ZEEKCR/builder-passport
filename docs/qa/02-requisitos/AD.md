# Requisitos · AD · Panel de admin y exportación

[Volver al índice de requisitos](README.md)

Requisitos funcionales (RF) y no funcionales (RNF) del área. Cada requisito trae su enunciado, tipo, prioridad, alcance y criterios de aceptación (Dado / Cuando / Entonces).

## Resumen

| ID                      | Requisito                                                   | Tipo                                      | Prioridad |
| ----------------------- | ----------------------------------------------------------- | ----------------------------------------- | --------- |
| [RF-AD-01](#rf-ad-01)   | `/admin` y sus subrutas solo para admin                     | Funcional                                 | [ALTA]    |
| [RF-AD-02](#rf-ad-02)   | Totales en `/admin`                                         | Funcional                                 | [MEDIA]   |
| [RF-AD-03a](#rf-ad-03a) | Lista de participantes con búsqueda                         | Funcional                                 | [MEDIA]   |
| [RF-AD-03b](#rf-ad-03b) | El admin edita datos básicos de un participante             | Funcional                                 | [ALTA]    |
| [RF-AD-04](#rf-ad-04)   | Link de recuperación generado por el admin                  | Funcional                                 | [ALTA]    |
| [RF-AD-05](#rf-ad-05)   | El admin asigna a una persona a un equipo con cupo          | Funcional                                 | [ALTA]    |
| [RF-AD-06](#rf-ad-06)   | El admin mueve personas entre equipos respetando las reglas | Funcional                                 | [ALTA]    |
| [RF-AD-07a](#rf-ad-07a) | `/admin/proyectos` con promedios                            | Funcional                                 | [ALTA]    |
| [RF-AD-07b](#rf-ad-07b) | Botón para cerrar la calificación                           | Funcional                                 | [ALTA]    |
| [RF-AD-08a](#rf-ad-08a) | Un botón por archivo en `/admin/exportar`                   | Funcional                                 | [ALTA]    |
| [RF-AD-08b](#rf-ad-08b) | CSV en UTF-8 con BOM                                        | Funcional                                 | [ALTA]    |
| [RF-AD-08c](#rf-ad-08c) | Nombre del archivo con la fecha                             | Funcional                                 | [MEDIA]   |
| [RF-AD-09](#rf-ad-09)   | Columnas del CSV de participantes                           | Funcional                                 | [ALTA]    |
| [RF-AD-10](#rf-ad-10)   | Columnas del CSV de equipos                                 | Funcional                                 | [ALTA]    |
| [RF-AD-11](#rf-ad-11)   | Filtro «solo con consentimiento»                            | Funcional                                 | [ALTA]    |
| [RF-AD-12a](#rf-ad-12a) | CSV de proyectos                                            | Funcional                                 | [MEDIA]   |
| [RF-AD-12b](#rf-ad-12b) | CSV de notas de jueces                                      | Funcional                                 | [MEDIA]   |
| [RNF-AD-01](#rnf-ad-01) | Operaciones de admin validadas en el servidor               | No funcional (seguridad)                  | [ALTA]    |
| [RNF-AD-02](#rnf-ad-02) | Los archivos con datos personales solo para admin           | No funcional (privacidad)                 | [ALTA]    |
| [RNF-AD-03](#rnf-ad-03) | El CSV abre bien en Excel                                   | No funcional (compatibilidad)             | [ALTA]    |
| [RNF-AD-04](#rnf-ad-04) | La exportación es rápida con la escala esperada             | No funcional (rendimiento)                | [MEDIA]   |
| [RNF-AD-05](#rnf-ad-05) | Panel usable en computadora y sin romperse en celular       | No funcional (usabilidad y accesibilidad) | [MEDIA]   |
| [RNF-AD-06](#rnf-ad-06) | Plan B: archivo de proyectos para Excel                     | No funcional (continuidad)                | [MEDIA]   |

## Detalle

### RF-AD-01

**`/admin` y sus subrutas solo para admin**

- **Enunciado:** Solo una cuenta `admin` ve `/admin` y cualquier `/admin/*`; un participante o juez con sesión ve 404 y alguien sin sesión va a `/login`.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Laura, jueza, Cuando abre `/admin/exportar`, Entonces ve 404.
  - **CA-2:** Dado un admin, Cuando abre `/admin`, Entonces ve el panel.

### RF-AD-02

**Totales en `/admin`**

- **Enunciado:** `/admin` muestra el total de participantes, de equipos, de proyectos enviados y de jueces.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado 10 participantes, 3 equipos activos, 1 enviado y 2 jueces, Cuando el admin abre `/admin`, Entonces ve 10, 3, 1 y 2.

### RF-AD-03a

**Lista de participantes con búsqueda**

- **Enunciado:** `/admin/participantes` lista a los participantes y permite buscar por nombre, correo, equipo y consentimiento.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana y Beto registrados, Cuando el admin busca «ana», Entonces la lista muestra solo a Ana.

### RF-AD-03b

**El admin edita datos básicos de un participante**

- **Enunciado:** Un admin puede corregir los datos básicos de un participante desde el panel.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Beto con el nombre mal escrito, Cuando el admin lo corrige, Entonces Beto ve el nombre nuevo en `/perfil`.

### RF-AD-04

**Link de recuperación generado por el admin**

- **Enunciado:** Desde el panel, el admin genera un link de recuperación de contraseña para una persona y lo copia con un botón «Copiar link».
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Beto que olvidó su contraseña, Cuando el admin genera su link y Beto lo abre, Entonces puede definir una contraseña nueva.

### RF-AD-05

**El admin asigna a una persona a un equipo con cupo**

- **Enunciado:** Un admin asigna a cualquier participante sin equipo a un equipo que tenga menos de 6 miembros; con 6 se rechaza.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Carla sin equipo y Team Alfa con 4, Cuando el admin la asigna, Entonces Team Alfa queda con 5.
  - **CA-2:** Dado Team Alfa con 6, Cuando el admin asigna a Mario, Entonces se rechaza.

### RF-AD-06

**El admin mueve personas entre equipos respetando las reglas**

- **Enunciado:** Un admin mueve a una persona de un equipo a otro solo si el destino tiene cupo y la persona es participante; nunca deja a nadie en dos equipos.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Beto en Team Alfa (3 miembros) y Team Beta con 5, Cuando el admin mueve a Beto a Team Beta, Entonces Beto queda solo en Team Beta y el proyecto enviado de Team Alfa vuelve a `draft`.

### RF-AD-07a

**`/admin/proyectos` con promedios**

- **Enunciado:** `/admin/proyectos` lista proyectos en borrador y enviados, con promedio por proyecto y por criterio y cuántos jueces calificaron.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado 1 borrador y 2 enviados, Cuando el admin abre `/admin/proyectos`, Entonces ve los 3 con su estado y los promedios de los enviados.

### RF-AD-07b

**Botón para cerrar la calificación**

- **Enunciado:** En `/admin/proyectos` hay un botón que cierra la calificación para todos los jueces del evento.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado la calificación abierta, Cuando el admin pulsa el botón, Entonces ningún juez puede cambiar notas (ver RF-JZ-04).

### RF-AD-08a

**Un botón por archivo en `/admin/exportar`**

- **Enunciado:** `/admin/exportar` tiene un botón por cada archivo CSV (Comma-Separated Values, valores separados por comas) y cada uno descarga su archivo en un clic, en cualquier momento.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un admin, Cuando pulsa «Participantes», Entonces se descarga el CSV de participantes sin más pasos.

### RF-AD-08b

**CSV en UTF-8 con BOM**

- **Enunciado:** Cada CSV se guarda en UTF-8 (Unicode Transformation Format de 8 bits, codificación con tildes y «ñ») con BOM (Byte Order Mark, marca al inicio del archivo que ayuda a Excel).
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un CSV descargado, Cuando se leen sus primeros 3 bytes, Entonces son `EF BB BF`.

### RF-AD-08c

**Nombre del archivo con la fecha**

- **Enunciado:** El nombre de cada CSV lleva el tipo y la fecha de descarga, con el formato `participantes-AAAA-MM-DD.csv`.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el 15 de diciembre de 2026 a las 23:30 hora de Costa Rica, Cuando se descarga participantes, Entonces el archivo se llama `participantes-2026-12-15.csv`.

### RF-AD-09

**Columnas del CSV de participantes**

- **Enunciado:** El CSV de participantes tiene las columnas nombre, correo, `username`, ciudad, organización, habilidades, links, equipo y consentimiento, una fila por participante.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana con todos sus datos, Cuando se exporta, Entonces su fila tiene los nueve valores en ese orden de columnas.

### RF-AD-10

**Columnas del CSV de equipos**

- **Enunciado:** El CSV de equipos tiene nombre, integrantes con correo, cantidad de integrantes y estado del proyecto, una fila por equipo.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Team Alfa con 3 integrantes y proyecto enviado, Cuando se exporta, Entonces su fila dice 3 y «enviado».

### RF-AD-11

**Filtro «solo con consentimiento»**

- **Enunciado:** Con el filtro «solo con consentimiento» activo, la exportación excluye a toda persona con `consents.accepted` = falso.
- **Tipo:** Funcional · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana con consentimiento y Beto sin él, Cuando se exporta participantes con el filtro, Entonces sale Ana y no Beto.

### RF-AD-12a

**CSV de proyectos**

- **Enunciado:** El CSV de proyectos tiene nombre, equipo, integrantes con correo, problema, solución, links, estado, fecha de envío y columnas vacías para notas.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Comodín (20 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado un proyecto enviado, Cuando se exporta, Entonces su fila trae los datos del plan y columnas vacías para notas.

### RF-AD-12b

**CSV de notas de jueces**

- **Enunciado:** El CSV de notas tiene proyecto, juez, criterio, nota, comentario y el promedio por proyecto.
- **Tipo:** Funcional · **Prioridad:** [MEDIA] · **Alcance:** Comodín (20 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Laura y Mario calificaron a Team Alfa, Cuando se exporta, Entonces hay una fila por nota y el promedio de Team Alfa.

### RNF-AD-01

**Operaciones de admin validadas en el servidor**

- **Enunciado:** Toda operación de admin y toda exportación se comprueba en el servidor; un participante o juez que la pida directo recibe rechazo y ningún dato.
- **Tipo:** No funcional (seguridad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Beto, participante, Cuando pide directo la descarga del CSV de participantes, Entonces no recibe el archivo.

### RNF-AD-02

**Los archivos con datos personales solo para admin**

- **Enunciado:** Los CSV con correos y datos personales solo los descarga un admin, y el archivo para patrocinadores respeta el consentimiento.
- **Tipo:** No funcional (privacidad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el link de descarga copiado por un admin, Cuando Beto lo abre con su sesión, Entonces no descarga nada.

### RNF-AD-03

**El CSV abre bien en Excel**

- **Enunciado:** Al abrir el CSV con doble clic en Excel, las tildes y la «ñ» se ven bien y cada dato queda en su columna.
- **Tipo:** No funcional (compatibilidad) · **Prioridad:** [ALTA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado Ana Muñoz de «Cartago», Cuando se abre el CSV en Excel, Entonces se lee «Muñoz» y no «MuÃ±oz».

### RNF-AD-04

**La exportación es rápida con la escala esperada**

- **Enunciado:** Con 150 participantes y 40 equipos, cada CSV se descarga dentro del tiempo que defina el PM (gerente de proyecto).
- **Tipo:** No funcional (rendimiento) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado 150 participantes de prueba, Cuando se exporta, Entonces el tiempo queda dentro del umbral de.

### RNF-AD-05

**Panel usable en computadora y sin romperse en celular**

- **Enunciado:** El panel se usa completo en computadora y no se rompe en 360 px, con etiquetas y teclado.
- **Tipo:** No funcional (usabilidad y accesibilidad) · **Prioridad:** [MEDIA] · **Alcance:** Obligatorio (15 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado 360 px, Cuando el admin abre `/admin`, Entonces no hay elementos encimados ni cortados.

### RNF-AD-06

**Plan B: archivo de proyectos para Excel**

- **Enunciado:** Si la calificación en la plataforma falla, el admin puede descargar el CSV de proyectos para que los jueces califiquen en Excel.
- **Tipo:** No funcional (continuidad) · **Prioridad:** [MEDIA] · **Alcance:** Comodín (20 dic)
- **Criterios de aceptación:**
  - **CA-1:** Dado el día de calificación, Cuando el admin descarga el CSV de proyectos, Entonces tiene columnas vacías para notas que los jueces pueden llenar.
