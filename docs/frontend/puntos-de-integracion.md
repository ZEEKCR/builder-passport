# Puntos de integración del frontend

Después de fusionar `dev`, la interfaz de participante usa el backend de Diego donde ya existe. Ya no quedan datos de ejemplo: proyecto y galería muestran un estado vacío hasta que exista la entrega.

## Conectado a datos y actions reales

| Pantalla       | Ruta                      | De dónde sale                                                                                                                                                                             |
| -------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Inicio         | `/`                       | `getCurrentEvent()` y `getSession()`. Si el evento no tiene fecha, se muestra «Fecha por confirmar» (el Demo Day no tiene campo y siempre dice eso). Incluye requisitos, criterios y FAQ. |
| Registro       | `/registro`               | Wizard de 5 pasos: `registerAction`, `googleOnboardingAction` y `completeOnboardingAction`.                                                                                               |
| Login          | `/login`                  | `loginAction` y `googleSignInAction` (el botón queda deshabilitado si no hay credenciales). El `next` pasa por `safeNextPath`.                                                            |
| Recuperar      | `/recuperar`              | `requestPasswordResetAction` (Resend cuando hay `RESEND_API_KEY`).                                                                                                                        |
| Restablecer    | `/restablecer/[token]`    | `resetPasswordAction`. Un token que no se puede decodificar responde 404.                                                                                                                 |
| Mi perfil      | `/perfil`                 | `getProfile`, `updateProfileAction`, `uploadPhotoAction`, `updateConsentAction` y `PassportCard`.                                                                                         |
| Perfil público | `/u/[username]`           | `getPublicProfile`. Sin correo. Hace falta sesión (`requireUser`).                                                                                                                        |
| Mi equipo      | `/equipo`                 | `getTeamOverview`, `createTeamAction`, `joinTeamAction`, `leaveTeamAction`, `removeMemberAction`, `regenerateCodeAction`.                                                                 |
| Unirse         | `/equipo/unirse/[codigo]` | `getTeamByInviteCode` y `joinTeamFromLinkAction`.                                                                                                                                         |
| Buscar equipo  | `/buscar-equipo`          | `listLookingForTeam` para participantes y admins.                                                                                                                                         |

El encabezado usa `getSession()`. Cerrar sesión llama a `logoutAction`. Jueces ven `/jueces` y admins `/admin`, como en `dev`.

## Sin backend todavía (estado vacío)

| Pantalla    | Ruta              | Por qué                                                                                                 |
| ----------- | ----------------- | ------------------------------------------------------------------------------------------------------- |
| Mi proyecto | `/proyecto`       | No existe la tabla `projects` ni actions de borrador y envío. La página lo explica y lleva a `/equipo`. |
| Galería     | `/proyectos`      | Sin proyectos enviados que listar. Muestra un aviso de galería vacía.                                   |
| Detalle     | `/proyectos/[id]` | Ningún proyecto existe todavía, responde 404.                                                           |

Cuando José Julián conecte borrador, envío y la visibilidad de la galería en el servidor, estas tres rutas leen datos reales.

## Qué se conservó de cada lado

- De `dev`: Better Auth, Drizzle, PGlite, actions, guards, correo, fotos, SEO, CI, admin y jueces.
- De esta rama: tokens, modo oscuro, interfaz de participante, `safeNextPath`, `main` con `tabIndex={-1}`, nombre accesible del logo y el proxy que convierte una ruta mal codificada en el 404 de la app.
