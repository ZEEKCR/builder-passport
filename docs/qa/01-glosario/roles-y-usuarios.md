# Roles y usuarios

[Volver al índice del glosario](README.md)

Roles de la plataforma, roles dentro de un equipo y qué puede abrir cada rol.

## Roles de la plataforma

El rol vive en `users.role` y solo tiene tres valores: `participant`, `judge` y `admin`. Nadie comparte contraseñas y no existe una "contraseña de juez" .

### Participante

- **Definición:** persona registrada que puede unirse a un equipo.
- **Cómo obtiene la cuenta:** se registra sola en `/registro` con nombre, correo, contraseña y la casilla de consentimiento.
- **Qué puede hacer:** editar su perfil, crear o unirse a un equipo, editar y enviar el proyecto de su equipo y ver la galería (según sus reglas).
- **Qué no puede hacer:** entrar a `/jueces` ni a `/admin` (ve un 404), ver notas de jueces, ver proyectos de otros equipos antes del cierre.
- **Nombre técnico:** `users.role` = `participant`.

> **Ejemplo:** Ana se registra, crea "Team Alfa" y queda como lead; si escribe `/admin` en el navegador, ve "Página no encontrada".

### Juez

- **Definición:** persona invitada por un admin para revisar y calificar proyectos.
- **Cómo obtiene la cuenta:** un admin la invita por correo desde `/admin/jueces`; abre `/invitacion/[token]` y crea su contraseña.
- **Qué puede hacer:** ver los proyectos `submitted` del evento asignado (leer todo, nunca editar) y calificarlos por criterio de 1 a 5 con comentario opcional, hasta que un admin cierre la calificación. Ve solo sus propias notas.
- **Qué no puede hacer:** unirse a equipos, editar proyectos, ver notas de otros jueces.
- **Nombre técnico:** `users.role` = `judge`; `judge_assignments`; rutas `/jueces` y `/jueces/[projectId]`.

> **Ejemplo:** la jueza Laura entra a `/jueces` y ve solo los proyectos enviados del Builder Challenge; no ve los que siguen en `draft`.

### Admin

- **Definición:** organizador de ZEEK con acceso total.
- **Cómo obtiene la cuenta:** el primer admin se crea con `pnpm seed:admin` y `SEED_ADMIN_EMAIL`; los demás los invita un admin, igual que a los jueces.
- **Qué puede hacer:** todo: ver y editar participantes, equipos y proyectos, mover personas entre equipos, asignar a quien busca equipo a un equipo con cupo, invitar jueces y admins, ver promedios, cerrar la calificación, exportar y generar links de recuperación de contraseña.
- **Qué no puede hacer:** pertenecer a un equipo. Si el cierre también lo limita está por definir. Si ve `/jueces` está por definir.
- **Nombre técnico:** `users.role` = `admin`; rutas `/admin/*`.

> **Ejemplo:** el admin asigna a Carla, que no tiene equipo y tiene «busco equipo» activo, a "Team Alfa" desde `/admin/equipos` (pantalla todavía no construida, ).

## Roles dentro de un equipo

Viven en `team_members.role` y tienen dos valores: `lead` y `member` . No son roles de la plataforma: una persona es `participant` en `users.role` y, además, `lead` o `member` en su equipo.

### Lead

- **Definición:** el participante que creó el equipo, o a quien pasó ese rol.
- **Qué puede hacer además de un miembro:** regenerar el código de invitación y sacar miembros.
- **Nombre técnico:** `team_members.role` = `lead`.

> **Ejemplo:** Ana (lead) regenera el código porque se filtró en un grupo público; el código viejo deja de servir.

### Miembro

- **Definición:** integrante de un equipo que no es lead.
- **Qué puede hacer:** editar el proyecto del equipo (cualquier miembro puede) y salir del equipo cuando quiera, hasta el cierre.
- **Nombre técnico:** `team_members.role` = `member`.

> **Ejemplo:** Beto (miembro) corrige el texto del problema en `/proyecto` y lo guarda; no puede sacar a otro integrante del equipo.

## Matriz de acceso por ruta

Tabla de decisión que combina rol y ruta, según el plan y el README. "Sí" = entra; "404" = ve "no encontrado"; "→ login" = se redirige a `/login`.

| Ruta                                 | Visitante     | Participante                                                      | Juez                                                              | Admin                                                             |
| ------------------------------------ | ------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| `/`                                  | Sí            | Sí                                                                | Sí                                                                | Sí                                                                |
| `/registro`, `/login`                | Sí            | Redirige a `/perfil`                                              | Redirige a `/perfil` (README)                                     | Redirige a `/perfil` (README)                                     |
| `/recuperar`, `/restablecer/[token]` | Sí            | Sin definir                                                       | Sin definir                                                       | Sin definir                                                       |
| `/invitacion/[token]`                | Sí (invitado) | Sin definir                                                       | Sin definir                                                       | Sin definir                                                       |
| `/perfil`                            | → login       | Sí                                                                | Sin definir                                                       | Sin definir                                                       |
| `/u/[username]`                      | → login       | Sí                                                                | Sí                                                                | Sí                                                                |
| `/equipo`, `/equipo/unirse/[código]` | → login       | Sí                                                                | No puede unirse ni crear (regla 13); qué pantalla ve: sin definir | No puede unirse ni crear (regla 13); qué pantalla ve: sin definir |
| `/buscar-equipo`                     | → login       | Sí                                                                | Sin definir                                                       | Sí                                                                |
| `/proyecto`                          | → login       | Sí (si tiene equipo)                                              | Sin definir                                                       | Sin definir                                                       |
| `/proyectos`, `/proyectos/[id]`      | → login       | Solo el de su equipo antes del cierre; todos los enviados después | Todos los enviados (del evento asignado)                          | Todos los enviados                                                |
| `/jueces`, `/jueces/[projectId]`     | → login       | 404                                                               | Sí                                                                | Sin definir                                                       |
| `/admin` y subrutas                  | → login       | 404                                                               | 404                                                               | Sí                                                                |

> **Ejemplo:** la celda "Juez × `/admin`" = 404 se vuelve un caso de prueba: "Dado un juez con sesión, Cuando abre `/admin/exportar`, Entonces ve 404 y no se descarga nada".

«Sin definir» = el plan no dice qué debe ver ese rol en esa ruta.

## Cuentas ficticias para probar

Las cuentas de prueba (admin, juez y participantes con y sin equipo) están en [`tests/e2e/test-data/`](../../../tests/e2e/test-data/README.md). Son datos ficticios con correos `@zeek-qa.test`.
