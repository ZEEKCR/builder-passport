# Puntos de integración del frontend

Después de fusionar `dev`, la interfaz de participante usa el backend de Diego donde ya existe. Los mocks quedan solo en proyecto y galería.

## Conectado a datos y actions reales

| Pantalla       | Ruta                      | De dónde sale                                                                                                                                          |
| -------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Inicio         | `/`                       | `getCurrentEvent()` y `getSession()`. Si el evento no tiene fecha, se muestran las del prototipo (2, 11 y 12 de diciembre de 2026). Incluye requisitos, criterios y FAQ. |
| Registro       | `/registro`               | Wizard de 5 pasos: `registerAction`, `googleOnboardingAction` y `completeOnboardingAction`.                                                            |
| Login          | `/login`                  | `loginAction` y `googleSignInAction` (el botón queda deshabilitado si no hay credenciales). El `next` pasa por `safeNextPath`.                         |
| Recuperar      | `/recuperar`              | `requestPasswordResetAction` (Resend cuando hay `RESEND_API_KEY`).                                                                                     |
| Restablecer    | `/restablecer/[token]`    | `resetPasswordAction`. Un token que no se puede decodificar responde 404.                                                                              |
| Mi perfil      | `/perfil`                 | `getProfile`, `updateProfileAction`, `uploadPhotoAction`, `updateConsentAction` y `PassportCard`.                                                       |
| Perfil público | `/u/[username]`           | `getPublicProfile`. Sin correo. Hace falta sesión (`requireUser`).                                                                                     |
| Mi equipo      | `/equipo`                 | `getTeamOverview`, `createTeamAction`, `joinTeamAction`, `leaveTeamAction`, `removeMemberAction`, `regenerateCodeAction`.                              |
| Unirse         | `/equipo/unirse/[codigo]` | `getTeamByInviteCode` y `joinTeamFromLinkAction`.                                                                                                      |
| Buscar equipo  | `/buscar-equipo`          | `listLookingForTeam` para participantes y admins.                                                                                                      |

El encabezado usa `getSession()`. Cerrar sesión llama a `logoutAction`. Jueces ven `/jueces` y admins `/admin`, como en `dev`.

## Sigue con datos de ejemplo

| Pantalla    | Ruta              | Por qué                                                                                                                                           |
| ----------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mi proyecto | `/proyecto`       | No hay actions de `projects`. El formulario vive en el navegador y lo dice en la página. La regla de 3 a 6 se muestra, pero el envío no persiste. |
| Galería     | `/proyectos`      | `getVisibleProjects()` de `src/lib/gallery.ts` filtra placeholders según el rol, el equipo real y si el evento ya cerró.                          |
| Detalle     | `/proyectos/[id]` | Los mismos placeholders. Si la regla de visibilidad no lo deja ver, la pantalla lo dice.                                                          |

Cuando José Julián conecte borrador, envío y `getVisibleProjects()` de servidor, estas tres rutas dejan el mock.

## Qué se conservó de cada lado

- De `dev`: Better Auth, Drizzle, PGlite, actions, guards, correo, fotos, SEO, CI, admin y jueces.
- De esta rama: tokens, modo oscuro, pantallas de participante, `safeNextPath`, `main` con `tabIndex={-1}`, nombre accesible del logo y el proxy que convierte una ruta mal codificada en el 404 de la app.
