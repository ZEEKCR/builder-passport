# Términos de QA y pruebas

[Volver al índice del glosario](README.md)

Solo los términos de control de calidad que se usan en esta carpeta. Las definiciones siguen el glosario de ISTQB (International Software Testing Qualifications Board), explicadas con ejemplos del Builder Passport.

### Caso de prueba y prueba ejecutada

- **Caso de prueba:** describe lo que se **espera**: precondiciones, datos, pasos y resultado esperado. Vive en `docs/qa/04-casos-de-prueba/`.
- **Prueba ejecutada:** lo que **se hizo** de verdad: el script de Playwright que corrió, los datos que usó y el resultado que se vio. Vive en `tests/e2e/` y sus resultados en `docs/qa/08-reportes-y-evaluaciones/`.

> **Ejemplo:** `CP-EQ-008` dice «el séptimo miembro se rechaza»; la prueba `tests/e2e/specs/04-equipos.spec.ts` intenta unir a una séptima persona y comprueba el mensaje.

### Defecto y fallo

- **Defecto:** imperfección en el código o en un documento que hace que no cumpla su requisito (coloquialmente, «bug»).
- **Fallo:** lo que se **observa** cuando el sistema no hace lo esperado mientras se usa. Un defecto puede causar varios fallos.

> **Ejemplo:** El límite de intentos solo protege la API (defecto D1); el fallo visible es que el 6.º intento de login por el formulario no se bloquea.

### Severidad y prioridad

- **Severidad:** cuánto daño hace un defecto (seguridad, datos, uso).
- **Prioridad:** qué tan pronto hay que corregirlo. No siempre coinciden. En este proyecto la severidad es Alta, Media o Baja y la prioridad va de `P1` (antes de abrir inscripciones) a `P4` (opcional).

> **Ejemplo:** Un texto con tuteo tiene severidad baja y prioridad baja; un dato privado visible para otro usuario tiene severidad alta y prioridad `P1`.

### Bloqueado

- Caso que no se pudo ejecutar por una causa externa al producto: falta una credencial o servicio (por ejemplo, `BLOB_READ_WRITE_TOKEN` para subir fotos), falta un dato o falta una decisión sobre el resultado esperado. Se marca `[BLOQUEADO]` y se anota la causa exacta.

> **Ejemplo:** `CP-PF-010` (subir foto) queda `[BLOQUEADO]` porque el entorno local no tiene el token de Vercel Blob.

### No implementado y no ejecutado

- `[NO-IMPL]`: la pantalla o función todavía no existe en el commit probado, así que el caso no se puede correr.
- `[NO-EJEC]`: la función existe, pero el caso todavía no se ejecutó en esta corrida.

> **Ejemplo:** Los casos de jueces (`CP-JZ-…`) son `[NO-IMPL]` en el commit `92e4e3b` porque aún no existe la pantalla de calificación.

### Precondición y postcondición

- **Precondición:** lo que debe ser cierto **antes** de ejecutar el caso (sesión iniciada, evento abierto, equipo con 5 miembros…).
- **Postcondición:** cómo deben quedar los datos **después** del caso.

> **Ejemplo:** Precondición de `CP-EQ-008`: el equipo ya tiene 6 de 6 miembros. Postcondición: después del intento sigue con 6.

### Datos controlados

- Datos de prueba preparados a propósito para conocer el resultado de antemano. En este proyecto viven en `tests/e2e/test-data/datos-qa.json` y siempre son los mismos.

> **Ejemplo:** La persona `formula` tiene el nombre `=1+1` para comprobar que la exportación CSV no ejecuta fórmulas.

### Prueba negativa

- Prueba que usa datos o acciones inválidas para comprobar que el sistema las rechaza bien y sin efectos secundarios.

> **Ejemplo:** Intentar crear una cuenta con una contraseña de 7 caracteres: se rechaza y la cuenta no existe.

### Análisis de valores límite

- Técnica que prueba justo en el borde de una regla y a cada lado del borde, porque ahí se esconden muchos defectos.

> **Ejemplo:** Bio de 280 caracteres (se acepta) y de 281 (se rechaza).

### Transición de estados

- Técnica que prueba cómo cambia algo de un estado a otro y qué cambios no deben permitirse.

> **Ejemplo:** Un proyecto `submitted` vuelve a `draft` si el equipo baja de 3 miembros; después del cierre ya no cambia.

### Prueba de punta a punta (E2E)

- Prueba que abre un navegador real y usa la aplicación como lo haría una persona, de principio a fin. En este repo se hace con Playwright.

> **Ejemplo:** Registrarse, crear un equipo y ver el código de invitación, todo desde el navegador.

### Solicitud directa al servidor

- Mandar al servidor la misma petición que haría un botón, pero sin usar la pantalla. Sirve para comprobar que las reglas se validan en el servidor y no solo en la interfaz.

> **Ejemplo:** Repetir la acción «unirse» contra un equipo lleno: el servidor debe rechazarla aunque la pantalla esconda el botón.

### Prueba de regresión

- Volver a correr pruebas que ya pasaban después de un cambio, para comprobar que nada se rompió.

> **Ejemplo:** Después de fusionar un PR de equipos, se corre de nuevo toda la suite de `tests/e2e/`.

### Prueba de confirmación

- Volver a probar un defecto ya corregido para confirmar que el fallo no aparece más.

> **Ejemplo:** Cuando se corrija D1, se vuelve a correr `09-limites-intentos.spec.ts` y el 6.º intento debe quedar bloqueado.

### Evidencia

- Lo que demuestra el resultado de una prueba: capturas de pantalla, registros, resultados JSON o reportes HTML. Cada captura de este repo tiene una descripción en texto.

> **Ejemplo:** `docs/qa/08-reportes-y-evaluaciones/evidencias/DESCRIPCION-EVIDENCIAS.md`.

### Trazabilidad

- Relación entre requisito, historia de usuario, criterio de aceptación y caso de prueba. Permite ver que cada requisito tiene al menos un caso.

> **Ejemplo:** `RF-EQ-04` (máximo 6 miembros) → `HU-EQ-02` → CA-2 → `CP-EQ-008`.

### Cobertura

- Qué parte de un requisito o criterio comprueba de verdad una prueba. En los resultados se marca como Completa, Parcial o Por revisar.

> **Ejemplo:** `CP-EQ-010` pasó, pero la cobertura es Parcial: hizo 3 rondas de concurrencia y el caso pide 10.

### Criterios de salida

- Condiciones acordadas para dar por terminada una etapa de pruebas (por ejemplo, «0 defectos de severidad alta abiertos y 100 % de los casos `[ALTA]` ejecutados»). Están por definir con el equipo.

> **Ejemplo:** Si D1 sigue abierto, no se cumple el criterio de «0 defectos de severidad alta».
