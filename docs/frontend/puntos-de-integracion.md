# Puntos de integración del frontend

La interfaz de participante ya navega de punta a punta con datos de ejemplo. No hay base de datos, Better Auth, Resend ni Vercel Blob. Cada formulario valida en el navegador y, si corresponde, guarda en `localStorage` (`zeek-demo-state`). La validación de negocio del plan tiene que repetirse en el servidor: lo de acá no reemplaza esa capa.

Los `TODO(backend)` del código están en `src/components/demo-provider.tsx` y en `src/lib/gallery.ts`.

## Qué lee cada pantalla

| Pantalla       | Ruta                      | Dato de ejemplo                                               | Dónde se conecta                                                                                                                              |
| -------------- | ------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Inicio         | `/`                       | `src/mocks/event.ts`                                          | Tabla `events`: nombre, `starts_at`, `submissions_close_at`, `status`, `live_url`. Si `live_url` viene vacío, el link del live no se muestra. |
| Registro       | `/registro`               | No persiste contraseña                                        | Better Auth: `users` (name, email, role `participant`) y `consents` (`share_with_sponsors`). Mínimo 8 caracteres y casilla obligatoria.       |
| Login          | `/login`                  | Cualquier correo válido y contraseña de 8+                    | Better Auth. El `?next=` solo acepta una ruta interna.                                                                                        |
| Recuperar      | `/recuperar`              | Muestra el link `/restablecer/ejemplo-token`                  | Resend, o el link que copia el admin mientras no haya dominio. No se manda correo.                                                            |
| Restablecer    | `/restablecer/[token]`    | Cualquier token, salvo `vencido`                              | Better Auth. El token `vencido` solo enseña el error de ejemplo.                                                                              |
| Mi perfil      | `/perfil`                 | Perfil en `localStorage`                                      | `profiles` y `consents`. La foto se previsualiza en la visita (JPG, PNG o WebP, máx. 2 MB) y no se sube: Vercel Blob.                         |
| Perfil público | `/u/[username]`           | Placeholders `usuario`, `usuario-1`… o el perfil de la sesión | `profiles` sin correo. Solo con sesión.                                                                                                       |
| Mi equipo      | `/equipo`                 | Vacío, o `?ejemplo=incompleto\|completo\|cierre`              | `teams` y `team_members`. Crear, unirse, salir, sacar y regenerar el código.                                                                  |
| Unirse         | `/equipo/unirse/[codigo]` | El código de ejemplo es `XXXXXXXX`                            | `teams.invite_code`. Cupo máximo 6 y bloqueo después del cierre.                                                                              |
| Buscar equipo  | `/buscar-equipo`          | `src/mocks/fixtures.ts` (`seekers`)                           | `profiles` con `looking_for_team`. Filtro por habilidad en el cliente.                                                                        |
| Mi proyecto    | `/proyecto`               | Borrador propio, o `?ejemplo=borrador\|enviado`               | `projects`. Enviar exige nombre, problema, solución, `repo_url` válida y equipo de 3 a 6.                                                     |
| Galería        | `/proyectos`              | Tres proyectos placeholder                                    | Reemplazar `getVisibleProjects()` de `src/lib/gallery.ts` por la de José Julián (#25).                                                        |
| Detalle        | `/proyectos/[id]`         | `ejemplo-1`, `ejemplo-2`, `ejemplo-3` o `mi-proyecto`         | Misma regla de visibilidad. Las notas de jueces no se muestran.                                                                               |

## Reglas que el servidor tiene que seguir validando

- Contraseña de al menos 8 caracteres. Rate limit de login: Better Auth, no está en la interfaz.
- Consentimiento `share_with_sponsors` al registrarse; se puede cambiar en el perfil.
- Una persona, un equipo por evento. Máximo 6. Para enviar, entre 3 y 6.
- Si el lead sale, el rol pasa al integrante más antiguo. Si no queda nadie, el equipo se archiva.
- Si un proyecto `submitted` queda en un equipo de menos de 3, vuelve a `draft`.
- Después de `submissions_close_at` no se edita el proyecto ni entra o sale gente.
- Jueces y admins no pertenecen a equipos. La navegación cambia con `users.role`. El selector «Rol de ejemplo» del pie es solo para revisar la interfaz.
- Galería: antes del cierre, el participante ve solo el proyecto enviado de su equipo; juez y admin ven todos los enviados. Después del cierre, toda persona con sesión ve los enviados. `?ejemplo=despues-del-cierre` es una vista previa, no la fecha real.

## Fechas

El plan deja las fechas del challenge por confirmar y pide leerlas de `events`. Esta rama usa las del prototipo, en `src/mocks/event.ts`: inicio 2 de diciembre de 2026, cierre 11 de diciembre de 2026 a las 23:59 hora de Costa Rica (`2026-12-12T05:59:59.000Z`), Demo Day 12 de diciembre de 2026. `liveUrl` está en `null`.

## Qué no está en esta rama

Auth real, Drizzle, Postgres, Resend, Blob, Sentry, variables de entorno con secretos, panel de admin, invitación de jueces y pantallas de calificación. Esas partes siguen con Diego, José Julián y Katheryn.
