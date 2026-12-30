# Casos de prueba · GA · Galería de proyectos

[Volver al índice de casos de prueba](README.md)

Cada caso describe lo que **se espera**: precondiciones, datos, pasos y resultado esperado. Lo que realmente se ejecutó está en [`tests/e2e/`](../../../tests/e2e/README.md) y sus resultados en [08 · Reportes y evaluaciones](../08-reportes-y-evaluaciones/README.md).

## Resumen

| ID                      | Caso                                                              | Tipo          | Prioridad |
| ----------------------- | ----------------------------------------------------------------- | ------------- | --------- |
| [CP-GA-001](#cp-ga-001) | Antes del cierre, el participante ve solo su proyecto             | Funcional     | [MEDIA]   |
| [CP-GA-002](#cp-ga-002) | Detalle de proyecto ajeno por id directo                          | Seguridad     | [ALTA]    |
| [CP-GA-003](#cp-ga-003) | Juez y admin ven todos los enviados antes del cierre              | Funcional     | [MEDIA]   |
| [CP-GA-004](#cp-ga-004) | Después del cierre todos con sesión ven los enviados              | Funcional     | [ALTA]    |
| [CP-GA-005](#cp-ga-005) | Sin sesión no se ve la galería                                    | Seguridad     | [MEDIA]   |
| [CP-GA-006](#cp-ga-006) | El detalle muestra los datos del plan y no el correo ni las notas | Seguridad     | [ALTA]    |
| [CP-GA-007](#cp-ga-007) | Proyecto inexistente                                              | Negativo      | [MEDIA]   |
| [CP-GA-008](#cp-ga-008) | Galería en celular y con teclado                                  | Accesibilidad | [MEDIA]   |

## Casos

### CP-GA-001

**Antes del cierre, el participante ve solo su proyecto**

> Comprobar la regla 1 de Galería

- **Verifica:** [HU-GA-01](../03-historias-de-usuario/GA.md#hu-ga-01) CA-1 (camino feliz: solo el de mi equipo).
- **Requisitos:** [RF-GA-01a](../02-requisitos/GA.md#rf-ga-01a), [RF-GA-04](../02-requisitos/GA.md#rf-ga-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Evento abierto. Team Alfa, Team Beta y un tercer equipo tienen proyecto `submitted`.
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto (Team Alfa).
  2. Abrir `/proyectos` y anotar los proyectos que aparecen.
- **Resultado esperado:** Beto ve solo el proyecto de Team Alfa.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-GA-002

**Detalle de proyecto ajeno por id directo**

> Comprobar que no se filtra el proyecto de otro equipo

- **Verifica:** [HU-GA-01](../03-historias-de-usuario/GA.md#hu-ga-01) CA-2 (seguridad: el de otro equipo no); [HU-PR-05](../03-historias-de-usuario/PR.md#hu-pr-05) CA-3 (seguridad: no lo leo por otra vía).
- **Requisitos:** [RF-GA-01a](../02-requisitos/GA.md#rf-ga-01a), [RNF-GA-01](../02-requisitos/GA.md#rnf-ga-01), [RF-PR-07a](../02-requisitos/PR.md#rf-pr-07a)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Evento abierto. Team Beta (de Dani) tiene un proyecto; se conoce su id (como Dani, abrir el proyecto y copiar el id de la dirección).
- **Datos de prueba:** Beto (`beto@ejemplo.com`, participante, member de Team Alfa); Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Beto (Team Alfa).
  2. Abrir `/proyectos/[id del proyecto de Team Beta]`.
  3. Pedir el mismo proyecto directo al servidor con la sesión de Beto.
- **Resultado esperado:** Beto no ve ningún dato del proyecto de Team Beta. Si la respuesta es 404 (no existe) o 403 (prohibido) está por definir.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-GA-003

**Juez y admin ven todos los enviados antes del cierre**

> Comprobar la regla para jueces y admins

- **Verifica:** [HU-GA-02](../03-historias-de-usuario/GA.md#hu-ga-02) CA-1 (camino feliz: todos los submitted, ningún draft).
- **Requisitos:** [RF-GA-01b](../02-requisitos/GA.md#rf-ga-01b)
- **Técnica:** Tabla de decisión · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Evento abierto. Team Alfa con proyecto `submitted` y Team Beta con proyecto `draft`.
- **Datos de prueba:** Laura (`laura@ejemplo.com`, jueza asignada al evento); Admin de prueba (`admin@ejemplo.com`, admin). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Laura y abrir `/proyectos`.
  2. Repetir como Admin de prueba.
  3. Anotar qué proyectos ve cada uno.
- **Resultado esperado:** Ambos ven todos los `submitted` y ningún `draft`.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-GA-004

**Después del cierre todos con sesión ven los enviados**

> Comprobar la apertura de la galería

- **Verifica:** [HU-GA-03](../03-historias-de-usuario/GA.md#hu-ga-03) CA-1 (camino feliz: con sesión veo los enviados); [HU-GA-01](../03-historias-de-usuario/GA.md#hu-ga-01) CA-3 (límite: un segundo después del cierre).
- **Requisitos:** [RF-GA-02](../02-requisitos/GA.md#rf-ga-02), [RF-GA-04](../02-requisitos/GA.md#rf-ga-04)
- **Técnica:** Partición de equivalencia · **Tipo:** Funcional · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [ALTA]
- **Precondiciones:** Cierre ya pasado. Team Alfa `submitted`; un tercer equipo en `draft`.
- **Datos de prueba:** Dani (`dani@ejemplo.com`, participante, lead de Team Beta). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Dani (Team Beta).
  2. Abrir `/proyectos` y `/proyectos/[id del proyecto de Team Alfa]`.
  3. Buscar el proyecto en `draft`.
- **Resultado esperado:** Ve todos los `submitted`; los `draft` no aparecen.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-GA-005

**Sin sesión no se ve la galería**

> Comprobar el acceso

- **Verifica:** [HU-GA-03](../03-historias-de-usuario/GA.md#hu-ga-03) CA-2 (seguridad: sin sesión va a /login).
- **Requisitos:** [RF-GA-05](../02-requisitos/GA.md#rf-ga-05)
- **Técnica:** Partición de equivalencia · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Sin sesión; evento cerrado.
- **Datos de prueba:** visitante sin sesión (ventana de incógnito). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Con el cierre ya pasado, abrir `/proyectos` en una ventana de incógnito.
  2. Pedir `/proyectos` directo al servidor sin cookie.
  3. Anotar a dónde lleva y qué datos devuelve.
- **Resultado esperado:** Redirige a `/login` y no devuelve datos.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-GA-006

**El detalle muestra los datos del plan y no el correo ni las notas**

> Comprobar el contenido del detalle y la privacidad

- **Verifica:** [HU-GA-03](../03-historias-de-usuario/GA.md#hu-ga-03) CA-3 (camino feliz: detalle del proyecto); [HU-GA-03](../03-historias-de-usuario/GA.md#hu-ga-03) CA-4 (seguridad: sin correos ni notas); [HU-JZ-04](../03-historias-de-usuario/JZ.md#hu-jz-04) CA-4 (seguridad: galería sin notas).
- **Requisitos:** [RF-GA-03](../02-requisitos/GA.md#rf-ga-03), [RNF-GA-02](../02-requisitos/GA.md#rnf-ga-02), [RF-JZ-06a](../02-requisitos/JZ.md#rf-jz-06a)
- **Técnica:** Basado en experiencia y error · **Tipo:** Seguridad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta) y Solicitud directa al servidor (API, interfaz de programación).
- **Prioridad:** [ALTA]
- **Precondiciones:** Cierre ya pasado. Proyecto de Team Alfa `submitted` con notas de Laura y Mario.
- **Datos de prueba:** Dani (`dani@ejemplo.com`, participante, lead de Team Beta); Laura (`laura@ejemplo.com`, jueza asignada al evento); Mario (`mario@ejemplo.com`, juez asignado al evento). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Dani (Team Beta).
  2. Abrir `/proyectos/[id del proyecto de Team Alfa]`.
  3. Buscar «@ejemplo.com» y la palabra «nota» con Ctrl+F.
  4. En F12, pestaña Red, buscar lo mismo en las respuestas de esa página.
- **Resultado esperado:** Se ven equipo, problema, solución y links; no hay correos ni notas.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-GA-007

**Proyecto inexistente**

> Comprobar el comportamiento con un id que no existe

- **Verifica:** [HU-GA-03](../03-historias-de-usuario/GA.md#hu-ga-03) CA-3 (camino feliz: detalle del proyecto).
- **Requisitos:** [RF-GA-03](../02-requisitos/GA.md#rf-ga-03)
- **Técnica:** Partición de equivalencia · **Tipo:** Negativo · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Ana con cuenta. Evento abierto.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Abrir `/proyectos/00000000-0000-0000-0000-000000000000` (id inventado).
  3. Repetir con `/proyectos/abc` (id con formato inválido).
- **Resultado esperado:** Las dos direcciones muestran la página 404 (no encontrada) del sitio; nunca un error 500 (error del servidor) ni detalles técnicos como nombres de tablas.
- **Automatizable con Playwright:** Sí, cuando exista

### CP-GA-008

**Galería en celular y con teclado**

> Comprobar responsive y accesibilidad

- **Verifica:** ningún CA en particular: es un requisito de calidad que aplica a todas las HU del área (ver «Requisitos que cubre»).
- **Requisitos:** [RNF-GA-03](../02-requisitos/GA.md#rnf-ga-03)
- **Técnica:** Basado en experiencia y error · **Tipo:** Accesibilidad · **Nivel:** Pantalla (UI, interfaz de usuario, de punta a punta).
- **Prioridad:** [MEDIA]
- **Precondiciones:** Con sesión.
- **Datos de prueba:** Ana (`ana@ejemplo.com`, participante, lead de Team Alfa). Detalle en [datos de prueba compartidos](datos-de-prueba-compartidos.md).
- **Pasos:**
  1. Iniciar sesión en `/login` como Ana.
  2. Revisar `/proyectos` a 360 px.
  3. Navegar con teclado.
  4. Revisar el contraste de textos y botones con una herramienta de contraste (por ejemplo, la de las herramientas del navegador, F12) y anotar lo que no llegue a AA.
- **Resultado esperado:** Usable, con contraste AA. Qué cuenta como «AA cumplido» (herramienta y lector de pantalla) está por definir.
- **Automatizable con Playwright:** Parcial
