/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { expect } from "@playwright/test";
import { CLAVE, unico } from "../fixtures/datos";
import { armarEquipo } from "../fixtures/flows";
import { test } from "../fixtures/test";
import { EquipoPage } from "../pages/app-pages";
import { LoginPage } from "../pages/auth-pages";

const cierre = Boolean(process.env.BP_FASE_CIERRE);

/**
 * Crea un juez NUEVO asignado al evento: el juez de la semilla (juez.qa) no
 * tiene asignación, así que ve la lista vacía. El admin invita, el invitado
 * acepta y entra con su cuenta.
 */
async function crearJuezAsignado(sesionComo, anonimo, etiqueta) {
  const admin = await sesionComo("admin.qa");
  const datos = unico(etiqueta);
  await admin.page.goto("/admin/jueces");
  await admin.page.locator("#invite-email").fill(datos.email);
  await admin.page.locator("#invite-role").selectOption("judge");
  await admin.page.getByRole("button", { name: "Crear invitación" }).click();
  const codeBox = admin.page.locator(".code-box code").first();
  await expect(codeBox).toBeVisible();
  const ruta = new URL((await codeBox.innerText()).trim()).pathname;

  const juez = await anonimo();
  await juez.page.goto(ruta);
  await juez.page.locator("#invite-name").fill("Juez " + etiqueta + " QA");
  await juez.page.locator("#invite-password").fill(CLAVE);
  await juez.page.locator("#invite-confirmation").fill(CLAVE);
  await juez.page.getByRole("button", { name: "Aceptar invitación" }).click();
  await expect(juez.page).toHaveURL(/\/login\?invitacion=1/);
  await new LoginPage(juez.page).entrar(datos.email, CLAVE);
  await expect(juez.page).not.toHaveURL(/\/(login|registro)/);
  return juez;
}

test.describe("Proyectos y galería (PR #64)", () => {
  test("CP-PR-002 · Participante sin equipo ve aviso para armar equipo en /proyecto", async ({
    nueva,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const persona = await nueva({ etiqueta: "prsin" });
    await persona.page.goto("/proyecto");
    await expect(
      persona.page.getByText("Primero armá tu equipo."),
    ).toBeVisible();
    await expect(
      persona.page.getByRole("link", { name: "Ir a mi equipo" }),
    ).toBeVisible();
  });

  test("CP-PR-003 y CP-PR-005 · Equipo con menos de 3 integrantes guarda borrador pero no puede enviar", async ({
    nueva,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const { lead } = await armarEquipo(nueva, 2, "prmin");
    await lead.page.goto("/proyecto");
    await lead.page.locator("#name").fill("Proyecto Borrador Corto");
    await lead.page
      .locator("#problem")
      .fill("Problema real de prueba para borrador con pocos integrantes.");
    await lead.page
      .locator("#solution")
      .fill("Solución de prueba para validar guardado de borrador.");
    await lead.page
      .locator("#repoUrl")
      .fill("https://github.com/zeek-qa/borrador-corto");

    await lead.page.getByRole("button", { name: "Guardar borrador" }).click();
    await expect(lead.page.locator('[role="status"]')).toBeVisible();
    await expect(
      lead.page.getByText("Borrador", { exact: true }).first(),
    ).toBeVisible();

    await lead.page.getByRole("button", { name: "Enviar proyecto" }).click();
    await expect(
      lead.page.locator(".alert-error, .error-text").first(),
    ).toBeVisible();
    await expect(
      lead.page.getByText("Borrador", { exact: true }).first(),
    ).toBeVisible();
  });

  test("CP-PR-004, CP-PR-008, CP-PR-011, CP-GA-001 y CP-GA-003 · Enviar proyecto con 3 integrantes, editar enviado y visibilidad en galería antes del cierre", async ({
    nueva,
    sesionComo,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const { lead, nombre: teamName } = await armarEquipo(nueva, 3, "prenv");
    const projectName = `Proyecto QA ${teamName}`;

    await lead.page.goto("/proyecto");
    // Intentar enviar incompleto debe rechazar
    await lead.page.getByRole("button", { name: "Enviar proyecto" }).click();
    await expect(
      lead.page.locator(".alert-error, .error-text").first(),
    ).toBeVisible();

    // Completar campos obligatorios y enviar
    await lead.page.locator("#name").fill(projectName);
    await lead.page
      .locator("#problem")
      .fill(
        "Falta trazabilidad local en pruebas de calidad para proyectos del hackathon.",
      );
    await lead.page
      .locator("#solution")
      .fill("Plataforma con checklist automático y reportes reproducibles.");
    await lead.page
      .locator("#repoUrl")
      .fill("https://github.com/zeek-qa/proyecto-enviado");
    await lead.page.getByRole("button", { name: "Enviar proyecto" }).click();

    await expect(
      lead.page.getByText("Enviado", { exact: true }).first(),
    ).toBeVisible();

    // Editar proyecto ya enviado
    await lead.page.locator("#demoUrl").fill("https://demo.zeek-qa.test");
    await lead.page.getByRole("button", { name: "Guardar cambios" }).click();
    await expect(lead.page.locator('[role="status"]')).toBeVisible();

    // Galería: el propio equipo ve su proyecto y su detalle
    await lead.page.goto("/proyectos");
    const link = lead.page.getByRole("link", { name: projectName });
    await expect(link).toBeVisible();
    await link.click();
    await expect(lead.page).toHaveURL(/\/proyectos\/[^/]+$/);
    await expect(
      lead.page.getByRole("heading", { name: projectName }),
    ).toBeVisible();

    // Galería antes del cierre: otro participante externo NO ve el proyecto
    const externo = await nueva({ etiqueta: "gaext" });
    await externo.page.goto("/proyectos");
    await expect(
      externo.page.getByRole("link", { name: projectName }),
    ).toHaveCount(0);

    // Admin SÍ ve todos los proyectos enviados en la galería
    const admin = await sesionComo("admin.qa");
    await admin.page.goto("/proyectos");
    await expect(
      admin.page.getByRole("link", { name: projectName }),
    ).toBeVisible();
  });

  test("CP-PR-012 · Regla 12: al bajar el equipo de 3 a 2 integrantes, el proyecto enviado vuelve a borrador", async ({
    nueva,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const {
      lead,
      miembros,
      nombre: teamName,
    } = await armarEquipo(nueva, 3, "prr12");
    const projectName = `Regla12 ${teamName}`;

    await lead.page.goto("/proyecto");
    await lead.page.locator("#name").fill(projectName);
    await lead.page
      .locator("#problem")
      .fill("Problema para validar la regla 12 de vuelta a borrador.");
    await lead.page
      .locator("#solution")
      .fill(
        "Solución para validar que el proyecto vuelva a borrador al salir un miembro.",
      );
    await lead.page
      .locator("#repoUrl")
      .fill("https://github.com/zeek-qa/regla-12");
    await lead.page.getByRole("button", { name: "Enviar proyecto" }).click();
    await expect(
      lead.page.getByText("Enviado", { exact: true }).first(),
    ).toBeVisible();

    // Un integrante sale del equipo -> quedan 2 (< 3)
    const miembro = miembros[0];
    await new EquipoPage(miembro.page).salir();

    // Al volver a /proyecto, debe estar en Borrador con el aviso de regla 12
    await lead.page.goto("/proyecto");
    await expect(
      lead.page.getByText("Borrador", { exact: true }).first(),
    ).toBeVisible();
    await expect(
      lead.page.getByText("Tu proyecto volvió a borrador."),
    ).toBeVisible();
  });

  test("CP-CI-002 y CP-CI-019 · Después del cierre /proyecto queda en modo lectura", async ({
    sesionComo,
  }) => {
    test.skip(!cierre, "Solo corre en la fase de cierre (BP_FASE_CIERRE=1).");
    const miembro = await sesionComo("cinco1");
    await miembro.page.goto("/proyecto");
    await expect(
      miembro.page.getByText(
        "Las entregas cerraron. El proyecto queda en modo lectura.",
      ),
    ).toBeVisible();
    await expect(
      miembro.page.getByRole("button", { name: "Enviar proyecto" }),
    ).toHaveCount(0);
  });

  // ---------------------------------------------------------------------------
  // Pruebas nuevas (26 dic): negativos, valores límite y permisos por rol.
  // Los IDs siguen docs/qa/04-casos-de-prueba/. Cuando el escenario no existe
  // en docs/qa se marca «nuevo».
  // ---------------------------------------------------------------------------

  test("CP-PR-008 · Enviar con campos obligatorios vacíos se rechaza y no deja el proyecto enviado", async ({
    nueva,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const { lead } = await armarEquipo(nueva, 3, "prvacio");
    await lead.page.goto("/proyecto");

    // Todo vacío: nombre, problema, solución y repositorio
    await lead.page.getByRole("button", { name: "Enviar proyecto" }).click();
    await expect(
      lead.page.getByText("Faltan requisitos para enviar."),
    ).toBeVisible();
    for (const mensaje of [
      "Poné el nombre del proyecto.",
      "Contanos cuál es el problema.",
      "Contanos cómo lo resuelve el equipo.",
      "Agregá la URL del repositorio.",
    ]) {
      await expect(lead.page.getByText(mensaje, { exact: true })).toBeVisible();
    }

    // Solo espacios en el nombre cuentan como vacío
    await lead.page.locator("#name").fill("   ");
    await lead.page
      .locator("#problem")
      .fill("Problema completo para la prueba.");
    await lead.page
      .locator("#solution")
      .fill("Solución completa para la prueba.");
    await lead.page
      .locator("#repoUrl")
      .fill("https://github.com/zeek-qa/vacios");
    await lead.page.getByRole("button", { name: "Enviar proyecto" }).click();
    await expect(
      lead.page.getByText("Poné el nombre del proyecto."),
    ).toBeVisible();

    // Descripción (problema) vacía al enviar
    await lead.page.locator("#name").fill("Proyecto con problema vacío");
    await lead.page.locator("#problem").fill("");
    await lead.page.getByRole("button", { name: "Enviar proyecto" }).click();
    await expect(
      lead.page.getByText("Contanos cuál es el problema."),
    ).toBeVisible();

    await lead.page.reload();
    await expect(lead.page.getByText("Enviado", { exact: true })).toHaveCount(
      0,
    );
  });

  test("CP-PR-022 (nuevo) · Límite del nombre: 100 caracteres se guarda y 101 lo rechaza el servidor", async ({
    nueva,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const { lead } = await armarEquipo(nueva, 3, "prnom");
    await lead.page.goto("/proyecto");
    const nombre = lead.page.locator("#name");

    // El campo limita a 100 caracteres en el navegador
    await expect(nombre).toHaveAttribute("maxlength", "100");

    // Límite exacto: 100 caracteres
    const cien = "N".repeat(100);
    await nombre.fill(cien);
    await lead.page.getByRole("button", { name: "Guardar borrador" }).click();
    await expect(lead.page.getByText("Borrador guardado.")).toBeVisible();
    await lead.page.reload();
    await expect(nombre).toHaveValue(cien);

    // Por encima del límite: 101 caracteres, quitando el maxlength para que juzgue el servidor
    await nombre.evaluate((el) => el.removeAttribute("maxlength"));
    await nombre.fill("N".repeat(101));
    await lead.page.getByRole("button", { name: "Guardar borrador" }).click();
    await expect(
      lead.page.getByText("El nombre no puede pasar de 100 caracteres."),
    ).toBeVisible();
    await lead.page.reload();
    await expect(nombre).toHaveValue(cien);
  });

  test("CP-PR-023 (nuevo) · Límite de problema y solución: 3000 caracteres se guarda y 3001 se rechaza", async ({
    nueva,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const { lead } = await armarEquipo(nueva, 3, "prtxt");
    await lead.page.goto("/proyecto");
    await lead.page.locator("#name").fill("Proyecto límites de texto");

    const tresMil = "p".repeat(3000);
    await lead.page.locator("#problem").fill(tresMil);
    await lead.page.locator("#solution").fill("s".repeat(3000));
    await lead.page.getByRole("button", { name: "Guardar borrador" }).click();
    await expect(lead.page.getByText("Borrador guardado.")).toBeVisible();

    await lead.page.locator("#problem").fill("p".repeat(3001));
    await lead.page.getByRole("button", { name: "Guardar borrador" }).click();
    await expect(
      lead.page.getByText("El problema no puede pasar de 3000 caracteres."),
    ).toBeVisible();

    await lead.page.locator("#problem").fill(tresMil);
    await lead.page.locator("#solution").fill("s".repeat(3001));
    await lead.page.getByRole("button", { name: "Guardar borrador" }).click();
    await expect(
      lead.page.getByText("La solución no puede pasar de 3000 caracteres."),
    ).toBeVisible();

    await lead.page.reload();
    await expect(lead.page.locator("#problem")).toHaveValue(tresMil);
    await expect(lead.page.locator("#solution")).toHaveValue("s".repeat(3000));
  });

  test("CP-PR-009 y CP-PR-016 · URLs de repositorio, demo y video que no son http(s) se rechazan en el servidor", async ({
    nueva,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const { lead } = await armarEquipo(nueva, 3, "prurl");
    await lead.page.goto("/proyecto");
    await lead.page.locator("#name").fill("Proyecto URLs inválidas");
    await lead.page.locator("#problem").fill("Problema para validar URLs.");
    await lead.page.locator("#solution").fill("Solución para validar URLs.");

    // Sin la validación del navegador (type="url"), la regla la juzga el servidor
    const sinValidacion = () =>
      lead.page.evaluate(() => {
        document
          .querySelector("form.project-form")
          ?.setAttribute("novalidate", "");
      });

    const casos: Array<[string, string, string]> = [
      [
        "#repoUrl",
        "ftp://archivos.zeek-qa.test/repo",
        "Repositorio tiene que ser un link http(s).",
      ],
      [
        "#repoUrl",
        "javascript:alert(1)",
        "Repositorio tiene que ser un link http(s).",
      ],
      [
        "#repoUrl",
        "github.com/zeek-qa/sin-esquema",
        "Repositorio tiene que ser un link http(s).",
      ],
      [
        "#demoUrl",
        "ftp://demo.zeek-qa.test",
        "Demo tiene que ser un link http(s).",
      ],
      [
        "#videoUrl",
        "javascript:alert(1)",
        "Video tiene que ser un link http(s).",
      ],
    ];
    await lead.page.locator("#repoUrl").fill("https://github.com/zeek-qa/urls");
    for (const [campo, valor, mensaje] of casos) {
      const previo = await lead.page.locator(campo).inputValue();
      await lead.page.locator(campo).fill(valor);
      await sinValidacion();
      await lead.page.getByRole("button", { name: "Enviar proyecto" }).click();
      await expect(
        lead.page.getByText("Revisá los campos marcados."),
      ).toBeVisible();
      await expect(lead.page.getByText(mensaje, { exact: true })).toBeVisible();
      await lead.page.locator(campo).fill(previo);
    }

    await lead.page.reload();
    await expect(lead.page.getByText("Enviado", { exact: true })).toHaveCount(
      0,
    );
    await expect(lead.page.locator("#repoUrl")).toHaveValue("");
  });

  test("CP-PR-005 · Publicar un borrador completo con equipo de 2 se rechaza y el proyecto sigue en borrador", async ({
    nueva,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const { lead } = await armarEquipo(nueva, 2, "prdos");
    await lead.page.goto("/proyecto");
    await lead.page.locator("#name").fill("Proyecto completo equipo de dos");
    await lead.page.locator("#problem").fill("Problema completo.");
    await lead.page.locator("#solution").fill("Solución completa.");
    await lead.page
      .locator("#repoUrl")
      .fill("https://github.com/zeek-qa/equipo-dos");
    await lead.page.getByRole("button", { name: "Guardar borrador" }).click();
    await expect(lead.page.getByText("Borrador guardado.")).toBeVisible();

    await lead.page.getByRole("button", { name: "Enviar proyecto" }).click();
    await expect(
      lead.page.getByText(
        "Para enviar el proyecto el equipo necesita al menos 3 personas.",
      ),
    ).toBeVisible();
    await lead.page.reload();
    await expect(
      lead.page.getByText("Borrador", { exact: true }).first(),
    ).toBeVisible();
    await expect(lead.page.getByText("Enviado", { exact: true })).toHaveCount(
      0,
    );
  });

  test("CP-PR-014 y CP-PR-021 · Un participante de otro equipo solo ve y edita el proyecto de su propio equipo", async ({
    nueva,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const equipoA = await armarEquipo(nueva, 3, "praje");
    const nombreA = `Proyecto privado ${equipoA.nombre}`;
    await equipoA.lead.page.goto("/proyecto");
    await equipoA.lead.page.locator("#name").fill(nombreA);
    await equipoA.lead.page.locator("#problem").fill("Problema del equipo A.");
    await equipoA.lead.page.locator("#solution").fill("Solución del equipo A.");
    await equipoA.lead.page
      .locator("#repoUrl")
      .fill("https://github.com/zeek-qa/equipo-a");
    await equipoA.lead.page
      .getByRole("button", { name: "Enviar proyecto" })
      .click();
    await expect(
      equipoA.lead.page.getByText("Enviado", { exact: true }).first(),
    ).toBeVisible();

    // No existe una ruta de edición por id: /proyecto siempre es el del propio equipo.
    const equipoB = await armarEquipo(nueva, 3, "prajeB");
    await equipoB.lead.page.goto("/proyecto");
    await expect(equipoB.lead.page.locator("#name")).toHaveValue("");
    await expect(equipoB.lead.page.getByText(nombreA)).toHaveCount(0);
    await expect(
      equipoB.lead.page.getByText(equipoA.nombre, { exact: false }),
    ).toHaveCount(0);

    // El equipo B guarda su propio borrador y el proyecto del equipo A no cambia
    await equipoB.lead.page.locator("#name").fill("Proyecto del equipo B");
    await equipoB.lead.page
      .getByRole("button", { name: "Guardar borrador" })
      .click();
    await expect(
      equipoB.lead.page.getByText("Borrador guardado."),
    ).toBeVisible();

    await equipoA.lead.page.goto("/proyecto");
    await expect(equipoA.lead.page.locator("#name")).toHaveValue(nombreA);
    await expect(
      equipoA.lead.page.getByText("Enviado", { exact: true }).first(),
    ).toBeVisible();
  });

  test("CP-GA-002 · El detalle de un proyecto ajeno por id directo no se abre a otro participante antes del cierre", async ({
    nueva,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const equipoA = await armarEquipo(nueva, 3, "gaid");
    const nombreA = `Proyecto detalle ${equipoA.nombre}`;
    await equipoA.lead.page.goto("/proyecto");
    await equipoA.lead.page.locator("#name").fill(nombreA);
    await equipoA.lead.page.locator("#problem").fill("Problema del detalle.");
    await equipoA.lead.page.locator("#solution").fill("Solución del detalle.");
    await equipoA.lead.page
      .locator("#repoUrl")
      .fill("https://github.com/zeek-qa/detalle");
    await equipoA.lead.page
      .getByRole("button", { name: "Enviar proyecto" })
      .click();
    await expect(
      equipoA.lead.page.getByText("Enviado", { exact: true }).first(),
    ).toBeVisible();
    await equipoA.lead.page.goto("/proyectos");
    await equipoA.lead.page.getByRole("link", { name: nombreA }).click();
    await equipoA.lead.page.waitForURL(/\/proyectos\/[^/]+$/);
    const detalle = new URL(equipoA.lead.page.url()).pathname;

    const externo = await nueva({ etiqueta: "gaidext" });
    const respuesta = await externo.page.goto(detalle);
    await expect(
      externo.page.getByRole("heading", { name: nombreA }),
    ).toHaveCount(0);
    await expect(
      externo.page.getByRole("heading", { name: "No encontramos esa página" }),
    ).toBeVisible();
    // Se registra el código HTTP real para documentarlo (D5: rutas protegidas con 200)
    test.info().annotations.push({
      type: "http-detalle-ajeno",
      description: String(respuesta?.status()),
    });

    // Proyecto inexistente (CP-GA-007)
    await externo.page.goto("/proyectos/00000000-0000-4000-8000-000000000000");
    await expect(
      externo.page.getByRole("heading", { name: "No encontramos esa página" }),
    ).toBeVisible();
  });

  test("CP-GA-009 (nuevo) · Un borrador no aparece en la galería ni se abre por id a participantes de otro equipo ni a jueces", async ({
    nueva,
    sesionComo,
    anonimo,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const equipo = await armarEquipo(nueva, 3, "gabor");
    const borrador = `Borrador oculto ${equipo.nombre}`;
    await equipo.lead.page.goto("/proyecto");
    await equipo.lead.page.locator("#name").fill(borrador);
    await equipo.lead.page.locator("#problem").fill("Problema en borrador.");
    await equipo.lead.page
      .getByRole("button", { name: "Guardar borrador" })
      .click();
    await expect(
      equipo.lead.page.getByText("Borrador guardado."),
    ).toBeVisible();

    // El propio equipo sí ve su borrador en la galería y abre su detalle
    await equipo.lead.page.goto("/proyectos");
    await equipo.lead.page.getByRole("link", { name: borrador }).click();
    await equipo.lead.page.waitForURL(/\/proyectos\/[^/]+$/);
    const detalle = new URL(equipo.lead.page.url()).pathname;

    const externo = await nueva({ etiqueta: "gaborext" });
    const juez = await crearJuezAsignado(sesionComo, anonimo, "gabjz");
    for (const persona of [externo, juez]) {
      await persona.page.goto("/proyectos");
      await expect(
        persona.page.getByRole("link", { name: borrador }),
      ).toHaveCount(0);
      await persona.page.goto(detalle);
      await expect(
        persona.page.getByRole("heading", { name: borrador }),
      ).toHaveCount(0);
      await expect(
        persona.page.getByRole("heading", {
          name: "No encontramos esa página",
        }),
      ).toBeVisible();
    }
  });

  test("CP-GA-005 y CP-AU-018 · Sin sesión, /proyecto, /proyectos y el detalle redirigen a /login", async ({
    anonimo,
  }) => {
    const visitante = await anonimo();
    for (const ruta of [
      "/proyecto",
      "/proyectos",
      "/proyectos/00000000-0000-4000-8000-000000000000",
    ]) {
      await visitante.page.goto(ruta);
      await expect(visitante.page).toHaveURL(/\/login\?next=/);
      await expect(visitante.page.locator("#name")).toHaveCount(0);
      await expect(
        visitante.page.getByRole("button", { name: "Enviar proyecto" }),
      ).toHaveCount(0);
    }
  });
});
