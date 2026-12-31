/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { expect } from "@playwright/test";
import { CLAVE, unico } from "../fixtures/datos";
import { armarEquipo } from "../fixtures/flows";
import { test } from "../fixtures/test";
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

test.describe("Invitaciones, jueces y admin proyectos (PR #64 y #67)", () => {
  // ---------------------------------------------------------------------------
  // Pruebas nuevas (26 dic): negativos, valores límite y permisos por rol.
  // Van ANTES del flujo completo porque ese flujo cierra la calificación.
  // ---------------------------------------------------------------------------

  test("CP-AU-022 · Un token de invitación inexistente o inventado muestra «El link no existe.»", async ({
    anonimo,
  }) => {
    const visitante = await anonimo();
    for (const token of ["token-inventado-qa", "a".repeat(43), "..%2F"]) {
      await visitante.page.goto(`/invitacion/${token}`);
      await expect(
        visitante.page.getByRole("heading", {
          name: "Invitación no disponible",
        }),
      ).toBeVisible();
      await expect(
        visitante.page.getByText("El link no existe."),
      ).toBeVisible();
      await expect(visitante.page.locator("#invite-password")).toHaveCount(0);
    }
  });

  test("CP-AU-022 · Una invitación ya aceptada no se puede reutilizar para crear otra cuenta", async ({
    sesionComo,
    anonimo,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const admin = await sesionComo("admin.qa");
    const invitado = unico("reuso");
    await admin.page.goto("/admin/jueces");
    await admin.page.locator("#invite-email").fill(invitado.email);
    await admin.page.locator("#invite-role").selectOption("judge");
    await admin.page.getByRole("button", { name: "Crear invitación" }).click();
    const codeBox = admin.page.locator(".code-box code").first();
    await expect(codeBox).toBeVisible();
    const ruta = new URL((await codeBox.innerText()).trim()).pathname;

    const persona = await anonimo();
    await persona.page.goto(ruta);
    await persona.page.locator("#invite-name").fill("Juez Reuso QA");
    await persona.page.locator("#invite-password").fill(CLAVE);
    await persona.page.locator("#invite-confirmation").fill(CLAVE);
    await persona.page
      .getByRole("button", { name: "Aceptar invitación" })
      .click();
    await expect(persona.page).toHaveURL(/\/login\?invitacion=1/);

    // Reabrir el link usado: no hay formulario
    await persona.page.goto(ruta);
    await expect(persona.page.getByText("Este link ya se usó.")).toBeVisible();
    await expect(
      persona.page.getByRole("button", { name: "Aceptar invitación" }),
    ).toHaveCount(0);

    // Cambiar la última letra del token usado: token inventado
    const alterado = ruta.slice(0, -1) + (ruta.endsWith("A") ? "B" : "A");
    await persona.page.goto(alterado);
    await expect(persona.page.getByText("El link no existe.")).toBeVisible();
  });

  test("CP-AU-039 (nuevo) · Invitar con un correo inválido se rechaza", async ({
    sesionComo,
  }) => {
    const admin = await sesionComo("admin.qa");
    await admin.page.goto("/admin/jueces");
    const correo = admin.page.locator("#invite-email");
    // Sin la validación del navegador (type="email"), juzga el servidor
    for (const valor of ["correo-invalido", "sin-arroba.zeek-qa.test", "a@b"]) {
      await correo.fill(valor);
      await correo.evaluate((el) => el.form?.setAttribute("novalidate", ""));
      await admin.page
        .getByRole("button", { name: "Crear invitación" })
        .click();
      await expect(
        admin.page.getByText("Escribí un correo válido."),
      ).toBeVisible();
      await expect(admin.page.locator(".code-box code")).toHaveCount(0);
    }
    // Vacío: el navegador exige el campo (required)
    await admin.page.reload();
    await admin.page.getByRole("button", { name: "Crear invitación" }).click();
    expect(
      await correo.evaluate((el: HTMLInputElement) => el.validity.valueMissing),
    ).toBe(true);
    await expect(admin.page.locator(".code-box code")).toHaveCount(0);
  });

  test("CP-AU-040 (nuevo) · Invitar dos veces el mismo correo: se registra el comportamiento real", async ({
    sesionComo,
  }) => {
    const admin = await sesionComo("admin.qa");
    const invitado = unico("dupinv");
    await admin.page.goto("/admin/jueces");
    const crear = async () => {
      await admin.page.locator("#invite-email").fill(invitado.email);
      await admin.page.locator("#invite-role").selectOption("judge");
      await admin.page
        .getByRole("button", { name: "Crear invitación" })
        .click();
      await expect(
        admin.page.locator(".alert-ok, .alert-error").first(),
      ).toBeVisible();
    };
    await crear();
    await expect(
      admin.page.getByText("Invitación creada. Copiá el link para mandarlo."),
    ).toBeVisible();
    const primero = (
      await admin.page.locator(".code-box code").first().innerText()
    ).trim();

    await admin.page.reload();
    await crear();
    const aviso = (
      await admin.page.locator(".alert-ok, .alert-error").first().innerText()
    ).trim();
    const segundo = (await admin.page.locator(".code-box code").count())
      ? (await admin.page.locator(".code-box code").first().innerText()).trim()
      : "";
    const filas = await admin.page
      .locator("tr, li")
      .filter({ hasText: invitado.email })
      .count();
    test.info().annotations.push({
      type: "invitacion-duplicada",
      description: `aviso="${aviso}" mismoLink=${primero === segundo} filas=${filas}`,
    });
    console.log(
      `[CP-AU-040] segunda invitación al mismo correo: aviso="${aviso}" mismoLink=${primero === segundo} filas=${filas}`,
    );
    // Comportamiento observado: el plan no define si un correo duplicado debe rechazarse.
    // Se verifica solo que la segunda solicitud tenga una respuesta clara (éxito o error).
    expect(aviso.length).toBeGreaterThan(0);
  });

  test("CP-JZ-006 · Límites de la nota: 1 y 5 se guardan; 0, 6 y vacío se rechazan en el servidor", async ({
    nueva,
    sesionComo,
    anonimo,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    test.setTimeout(150_000);
    const { lead, nombre } = await armarEquipo(nueva, 3, "jzlim");
    const proyecto = `Proyecto límites nota ${nombre}`;
    await lead.page.goto("/proyecto");
    await lead.page.locator("#name").fill(proyecto);
    await lead.page.locator("#problem").fill("Problema para límites de nota.");
    await lead.page.locator("#solution").fill("Solución para límites de nota.");
    await lead.page
      .locator("#repoUrl")
      .fill("https://github.com/zeek-qa/limites-nota");
    await lead.page.getByRole("button", { name: "Enviar proyecto" }).click();
    await expect(
      lead.page.getByText("Enviado", { exact: true }).first(),
    ).toBeVisible();

    const juez = await crearJuezAsignado(sesionComo, anonimo, "jzqa");
    await juez.page.goto("/jueces");
    await juez.page.getByRole("link", { name: proyecto }).click();
    await expect(juez.page).toHaveURL(/\/jueces\/[^/]+$/);
    const selects = juez.page.locator('select[name^="score_"]');
    const total = await selects.count();
    expect(total).toBeGreaterThanOrEqual(1);

    // Límites válidos: 1 y 5
    for (const nota of ["1", "5"]) {
      for (let i = 0; i < total; i++) await selects.nth(i).selectOption(nota);
      await juez.page.getByRole("button", { name: "Guardar notas" }).click();
      await expect(juez.page.getByText("Notas guardadas.")).toBeVisible();
      await juez.page.reload();
      await expect(selects.first()).toHaveValue(nota);
    }

    // Fuera de rango: se agregan opciones 0 y 6 al select y se quita la validación del navegador
    for (const nota of ["0", "6", ""]) {
      await juez.page.reload();
      await selects.first().evaluate((el: HTMLSelectElement) => {
        el.form?.setAttribute("novalidate", "");
        for (const v of ["0", "6"]) {
          const o = document.createElement("option");
          o.value = v;
          o.textContent = v;
          el.appendChild(o);
        }
      });
      await selects.first().selectOption(nota);
      await juez.page.getByRole("button", { name: "Guardar notas" }).click();
      await expect(
        juez.page.getByText(
          "Las notas tienen que ser números enteros del 1 al 5.",
        ),
      ).toBeVisible();
      await juez.page.reload();
      // La nota guardada sigue siendo 5: no se escribió nada fuera de rango
      await expect(selects.first()).toHaveValue("5");
    }
  });

  test("CP-JZ-002 · Un juez no puede abrir para calificar un proyecto en borrador", async ({
    nueva,
    sesionComo,
    anonimo,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const equipo = await armarEquipo(nueva, 3, "jzbor");
    const borrador = `Borrador juez ${equipo.nombre}`;
    await equipo.lead.page.goto("/proyecto");
    await equipo.lead.page.locator("#name").fill(borrador);
    await equipo.lead.page
      .locator("#problem")
      .fill("Borrador que un juez no debe calificar.");
    await equipo.lead.page
      .getByRole("button", { name: "Guardar borrador" })
      .click();
    await expect(
      equipo.lead.page.getByText("Borrador guardado."),
    ).toBeVisible();
    await equipo.lead.page.goto("/proyectos");
    await equipo.lead.page.getByRole("link", { name: borrador }).click();
    await equipo.lead.page.waitForURL(/\/proyectos\/[^/]+$/);
    const id = new URL(equipo.lead.page.url()).pathname.split("/").pop();

    const juez = await crearJuezAsignado(sesionComo, anonimo, "jzqa");
    await juez.page.goto("/jueces");
    await expect(juez.page.getByRole("link", { name: borrador })).toHaveCount(
      0,
    );
    await juez.page.goto(`/jueces/${id}`);
    await expect(
      juez.page.getByRole("heading", { name: "No encontramos esa página" }),
    ).toBeVisible();
    await expect(
      juez.page.getByRole("button", { name: "Guardar notas" }),
    ).toHaveCount(0);
  });

  test("CP-AU-016 y CP-AU-015 · Un participante no entra a /jueces, a la calificación ni al panel de admin", async ({
    nueva,
  }) => {
    const participante = await nueva({ etiqueta: "permpar" });
    for (const ruta of [
      "/jueces",
      "/jueces/00000000-0000-4000-8000-000000000000",
      "/admin",
      "/admin/proyectos",
      "/admin/jueces",
      "/admin/exportar",
    ]) {
      await participante.page.goto(ruta);
      await expect(
        participante.page.getByRole("heading", {
          name: "No encontramos esa página",
        }),
      ).toBeVisible();
      await expect(
        participante.page.getByRole("button", { name: "Guardar notas" }),
      ).toHaveCount(0);
      await expect(
        participante.page.getByRole("button", { name: "Cerrar calificación" }),
      ).toHaveCount(0);
    }
    for (const archivo of ["proyectos", "notas"]) {
      expect(
        (
          await participante.page.request.get(`/admin/exportar/${archivo}`)
        ).status(),
      ).toBe(404);
    }
  });

  test("CP-AU-019, CP-AD-016 y CP-AD-025 · Un juez no entra al panel de admin, no cierra la calificación ni descarga CSV de admin", async ({
    sesionComo,
  }) => {
    const juez = await sesionComo("juez.qa");
    for (const ruta of [
      "/admin",
      "/admin/proyectos",
      "/admin/jueces",
      "/admin/exportar",
    ]) {
      await juez.page.goto(ruta);
      await expect(
        juez.page.getByRole("heading", { name: "No encontramos esa página" }),
      ).toBeVisible();
      await expect(
        juez.page.getByRole("button", { name: "Cerrar calificación" }),
      ).toHaveCount(0);
      await expect(
        juez.page.getByRole("button", { name: "Crear invitación" }),
      ).toHaveCount(0);
    }
    for (const archivo of ["proyectos", "notas", "participantes", "equipos"]) {
      const r = await juez.page.request.get(`/admin/exportar/${archivo}`);
      expect(r.status()).toBe(404);
      expect(await r.text()).not.toContain("@");
    }
  });

  test("CP-AU-018 · Sin sesión, /jueces y /admin/proyectos redirigen a /login", async ({
    anonimo,
  }) => {
    const visitante = await anonimo();
    for (const ruta of ["/jueces", "/admin/proyectos", "/admin/jueces"]) {
      await visitante.page.goto(ruta);
      await expect(visitante.page).toHaveURL(/\/login\?next=/);
    }
    const r = await visitante.page.request.get("/admin/exportar/notas", {
      maxRedirects: 0,
    });
    expect([302, 303, 307, 308, 404]).toContain(r.status());
    expect(await r.text()).not.toContain("@zeek-qa.test");
  });

  test("CP-AU-020, CP-AU-022, CP-JZ-001, CP-JZ-005, CP-JZ-009, CP-AD-009, CP-AD-010, CP-AD-016 y CP-AD-017 · Flujo completo de invitación, calificación, CSV y cierre de calificación (conservar el nombre tras error: nuevo, sin caso en docs/qa)", async ({
    nueva,
    sesionComo,
    anonimo,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    test.setTimeout(180_000);

    // 1. Crear equipo de 4 y enviar un proyecto para calificar
    const { lead, nombre: teamName } = await armarEquipo(nueva, 3, "jzproy");
    const projectName = `Proyecto Calificable ${teamName}`;
    await lead.page.goto("/proyecto");
    await lead.page.locator("#name").fill(projectName);
    await lead.page
      .locator("#problem")
      .fill("Problema de prueba para evaluación de jueces.");
    await lead.page
      .locator("#solution")
      .fill("Solución completa para validar flujo de jueces y exportación.");
    await lead.page
      .locator("#repoUrl")
      .fill("https://github.com/zeek-qa/proyecto-calificable");
    await lead.page.getByRole("button", { name: "Enviar proyecto" }).click();
    await expect(
      lead.page.getByText("Enviado", { exact: true }).first(),
    ).toBeVisible();

    // 2. Admin crea invitación de juez en /admin/jueces
    const admin = await sesionComo("admin.qa");
    const juezNuevo = unico("juezinv");
    await admin.page.goto("/admin/jueces");
    await admin.page.locator("#invite-email").fill(juezNuevo.email);
    await admin.page.locator("#invite-role").selectOption("judge");
    await admin.page.getByRole("button", { name: "Crear invitación" }).click();

    const codeBox = admin.page.locator(".code-box code").first();
    await expect(codeBox).toBeVisible();
    const inviteUrl = (await codeBox.innerText()).trim();
    expect(inviteUrl).toContain("/invitacion/");
    const invitePath = new URL(inviteUrl).pathname;

    // 3. PR #67: abrir /invitacion/[token], provocar error de contraseñas distintas
    //    y confirmar que el nombre se conserva, tiene type="text" y las contraseñas se borran
    const invitado = await anonimo();
    await invitado.page.goto(invitePath);
    await expect(
      invitado.page.getByRole("heading", {
        name: "Te invitaron a Builder Passport",
      }),
    ).toBeVisible();

    const nameInput = invitado.page.locator("#invite-name");
    await expect(nameInput).toHaveAttribute("type", "text");
    await nameInput.fill("Ana Juez QA");
    await invitado.page.locator("#invite-password").fill(CLAVE);
    await invitado.page.locator("#invite-confirmation").fill("OtraClave-999!");
    await invitado.page
      .getByRole("button", { name: "Aceptar invitación" })
      .click();

    await expect(invitado.page.locator('[role="alert"]')).toBeVisible();
    await expect(nameInput).toHaveValue("Ana Juez QA");
    await expect(invitado.page.locator("#invite-password")).toHaveValue("");
    await expect(invitado.page.locator("#invite-confirmation")).toHaveValue("");

    // 4. PR #67: aceptar invitación válida -> /login?invitacion=1 con aviso
    await invitado.page.locator("#invite-password").fill(CLAVE);
    await invitado.page.locator("#invite-confirmation").fill(CLAVE);
    await invitado.page
      .getByRole("button", { name: "Aceptar invitación" })
      .click();

    await expect(invitado.page).toHaveURL(/\/login\?invitacion=1/);
    await expect(
      invitado.page.getByText(
        "Invitación aceptada. Entrá con tu correo y contraseña.",
      ),
    ).toBeVisible();

    // Reutilizar el link ya usado debe indicar que ya se usó
    await invitado.page.goto(invitePath);
    await expect(invitado.page.getByText("Este link ya se usó.")).toBeVisible();

    // 5. Iniciar sesión como el juez invitado y calificar el proyecto en /jueces
    const login = new LoginPage(invitado.page);
    await login.entrar(juezNuevo.email, CLAVE);
    await invitado.page.goto("/jueces");
    const projectLink = invitado.page.getByRole("link", { name: projectName });
    await expect(projectLink).toBeVisible();
    await projectLink.click();
    await expect(invitado.page).toHaveURL(/\/jueces\/[^/]+$/);

    const selects = invitado.page.locator('select[name^="score_"]');
    const count = await selects.count();
    expect(count).toBeGreaterThanOrEqual(1);
    for (let i = 0; i < count; i++) {
      await selects.nth(i).selectOption("4");
    }
    await invitado.page
      .locator('textarea[name^="comment_"]')
      .first()
      .fill("Buena ejecución QA.");
    await invitado.page.getByRole("button", { name: "Guardar notas" }).click();
    await expect(invitado.page.locator(".alert-ok").first()).toBeVisible();

    // Verificar persistencia al recargar
    await invitado.page.reload();
    await expect(
      invitado.page.locator('select[name^="score_"]').first(),
    ).toHaveValue("4");

    // 6. Admin ve el promedio en /admin/proyectos y descarga CSVs de proyectos y notas
    await admin.page.goto("/admin/proyectos");
    const row = admin.page.locator("tr", { hasText: projectName }).first();
    await expect(row).toBeVisible();
    await expect(row).toContainText("4.00");

    const csvProy = await admin.page.request.get("/admin/exportar/proyectos");
    expect(csvProy.status()).toBe(200);
    const csvProyBody = await csvProy.text();
    expect(csvProyBody).toContain(projectName);

    const csvNotas = await admin.page.request.get("/admin/exportar/notas");
    expect(csvNotas.status()).toBe(200);
    const csvNotasBody = await csvNotas.text();
    expect(csvNotasBody).toContain(projectName);
    expect(csvNotasBody).toContain("Ana Juez QA");

    // Participante no puede descargar CSVs de proyectos ni notas (404)
    expect(
      (await lead.page.request.get("/admin/exportar/proyectos")).status(),
    ).toBe(404);
    expect(
      (await lead.page.request.get("/admin/exportar/notas")).status(),
    ).toBe(404);

    // 7. PR #67: Cerrar calificación -> primero cancelar (no cierra), luego confirmar (cierra)
    admin.page.removeAllListeners("dialog");
    admin.page.once("dialog", async (dialog) => {
      expect(dialog.message()).toContain("¿Cerrar la calificación?");
      await dialog.dismiss();
    });
    await admin.page
      .getByRole("button", { name: "Cerrar calificación" })
      .click();
    await expect(admin.page.getByText("Calificación: abierta")).toBeVisible();
    await expect(
      admin.page.getByRole("button", { name: "Cerrar calificación" }),
    ).toBeVisible();

    admin.page.once("dialog", async (dialog) => {
      await dialog.accept();
    });
    await admin.page
      .getByRole("button", { name: "Cerrar calificación" })
      .click();
    await expect(admin.page.getByText("Calificación: cerrada")).toBeVisible();
    await expect(
      admin.page.getByRole("button", { name: "Cerrar calificación" }),
    ).toHaveCount(0);

    // Tras cerrar calificación, el juez ya no puede modificar notas
    await invitado.page.reload();
    await expect(
      invitado.page.getByRole("button", { name: "Guardar notas" }),
    ).toHaveCount(0);
  });

  // ---------------------------------------------------------------------------
  // Después del flujo completo la calificación queda CERRADA.
  // ---------------------------------------------------------------------------

  test("CP-JZ-009 · Con la calificación cerrada, el juez no puede guardar notas ni por la pantalla", async ({
    sesionComo,
    anonimo,
  }) => {
    test.skip(cierre, "Solo aplica con el evento abierto.");
    const admin = await sesionComo("admin.qa");
    await admin.page.goto("/admin/proyectos");
    await expect(admin.page.getByText("Calificación: cerrada")).toBeVisible();

    const juez = await crearJuezAsignado(sesionComo, anonimo, "jzqa");
    await juez.page.goto("/jueces");
    const enlaces = juez.page.locator('a[href^="/jueces/"]');
    expect(await enlaces.count()).toBeGreaterThan(0);
    await enlaces.first().click();
    await expect(juez.page).toHaveURL(/\/jueces\/[^/]+$/);
    await expect(
      juez.page.getByText(
        "La calificación ya cerró. Tus notas quedaron guardadas.",
      ),
    ).toBeVisible();
    await expect(
      juez.page.getByRole("button", { name: "Guardar notas" }),
    ).toHaveCount(0);
    await expect(juez.page.locator('select[name^="score_"]')).toHaveCount(0);
  });
});
