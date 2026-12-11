/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { test, expect } from "../fixtures/test";
import { CLAVE, equipos, usuario } from "../fixtures/datos";
import { LoginPage } from "../pages/auth-pages";
import { armarEquipo, idDe } from "../fixtures/flows";

// HU-AD-01 a HU-AD-07 · Panel de admin y exportación (código de los PR #55, #56, #59 y #60, ya en dev).
// Cada prueba crea sus propios datos; las de lectura solo leen la semilla fija.
test.describe("Admin: lectura y exportación", () => {
  test("CP-AD-002 · Totales del inicio del admin coinciden con las listas", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("admin.qa");
    await page.goto("/admin/participantes");
    const personas = Number(
      /(\d+)\s+personas?/i.exec(await page.locator("main").innerText())?.[1],
    );
    await page.goto("/admin/equipos");
    const listaEquipos = await page.locator("main").innerText();
    await page.goto("/admin");
    const texto = (await page.locator("main").innerText()).replace(/\s+/g, " ");
    test.info().annotations.push({
      type: "observado",
      description: texto.slice(0, 200),
    });
    const total = (rotulo: string) =>
      Number(new RegExp(`(\\d+) ${rotulo}`).exec(texto)?.[1]);
    expect(
      Number.isNaN(personas),
      "no se pudo leer el total de la lista de participantes",
    ).toBe(false);
    expect(total("Participantes")).toBe(personas);
    expect(total("Participantes")).toBeGreaterThanOrEqual(21); // la semilla fija trae 21 participantes
    expect(total("Equipos")).toBeGreaterThanOrEqual(2); // y 2 equipos
    for (const e of ["Equipo Lleno QA", "Equipo Cinco QA"])
      expect(listaEquipos).toContain(e);
    expect(total("Jueces")).toBe(1);
  });

  test("CP-AD-003 / CP-AD-020 · Búsqueda de participantes (con y sin resultados)", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("admin.qa");
    await page.goto("/admin/participantes");
    await page.locator("#buscar-participante").fill("cinco3");
    await page.getByRole("button", { name: "Buscar" }).click();
    await expect(page.getByText("Integrante Cinco 3")).toBeVisible();
    await expect(page.getByText("Integrante Cinco 2")).toHaveCount(0);
    await page.locator("#buscar-participante").fill("zzz-no-existe");
    await page.getByRole("button", { name: "Buscar" }).click();
    await expect(
      page
        .getByText(/0 personas|No encontramos|Sin resultados|ningún/i)
        .first(),
    ).toBeVisible();
  });

  /** Descarga como lo hace el admin: botón de /admin/exportar (con o sin el filtro). */
  async function descargar(
    page: import("@playwright/test").Page,
    archivo: "participantes" | "equipos",
    consent: boolean,
  ) {
    await page.goto("/admin/exportar");
    if (consent) await page.locator("#solo-consentimiento").check();
    const espera = page
      .waitForEvent("download", { timeout: 15_000 })
      .catch(() => null);
    await page
      .getByRole("button", {
        name:
          archivo === "participantes"
            ? "Descargar participantes"
            : "Descargar equipos",
      })
      .click();
    const d = await espera;
    expect(d, `No hubo descarga: la app llevó a ${page.url()}`).not.toBeNull();
    const buf = await (
      await import("node:fs/promises")
    ).readFile((await d!.path())!);
    return { nombre: d!.suggestedFilename(), buf, texto: buf.toString("utf8") };
  }

  test("CP-AD-011 / CP-AD-012 · CSV de participantes: nombre con fecha, UTF-8 con BOM y columnas", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("admin.qa");
    const { nombre, buf, texto } = await descargar(
      page,
      "participantes",
      false,
    );
    test.info().annotations.push({ type: "observado", description: nombre });
    expect(nombre).toMatch(/participantes.*\d{4}-\d{2}-\d{2}.*\.csv/);
    expect(buf.subarray(0, 3).toString("hex")).toBe("efbbbf");
    const encabezado = texto
      .replace(/^\uFEFF/, "")
      .split(/\r?\n/)[0]
      .toLowerCase();
    for (const col of [
      "nombre",
      "correo",
      "usuario",
      "equipo",
      "consentimiento",
    ])
      expect.soft(encabezado).toContain(col);
    await test
      .info()
      .attach("participantes.csv", { body: buf, contentType: "text/csv" });
  });

  test("CP-AD-013 · CSV de equipos: columnas", async ({ sesionComo }) => {
    const { page } = await sesionComo("admin.qa");
    const { buf, texto } = await descargar(page, "equipos", false);
    const encabezado = texto
      .replace(/^\uFEFF/, "")
      .split(/\r?\n/)[0]
      .toLowerCase();
    test
      .info()
      .annotations.push({ type: "observado", description: encabezado });
    expect(texto).toContain("Equipo Lleno QA");
    expect(texto).toContain("Equipo Cinco QA");
    await test
      .info()
      .attach("equipos.csv", { body: buf, contentType: "text/csv" });
  });

  test("CP-AD-014 · Filtro «solo con consentimiento»", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("admin.qa");
    const todos = await descargar(page, "participantes", false);
    const filtrado = await descargar(page, "participantes", true);
    expect(todos.texto).toContain(usuario("sin.consent").email);
    expect(filtrado.texto).not.toContain(usuario("sin.consent").email);
    expect(filtrado.texto).toContain(usuario("lleno1").email);
    await test.info().attach("participantes-consentimiento.csv", {
      body: filtrado.buf,
      contentType: "text/csv",
    });
  });

  test("CP-AD-015 · Fórmulas en el CSV quedan como texto (=1+1)", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("admin.qa");
    const { texto } = await descargar(page, "participantes", false);
    const linea =
      texto.split(/\r?\n/).find((l) => l.includes(usuario("formula").email)) ??
      "";
    test.info().annotations.push({ type: "observado", description: linea });
    expect(linea).not.toMatch(/(^|,)"?=1\+1/);
    expect(linea).toContain("1+1");
  });

  test("CP-AD-016 · Exportar sin ser admin (solicitud directa): no salen datos y responde 404", async ({
    nueva,
  }) => {
    const { page } = await nueva();
    const r = await page.request.get("/admin/exportar/participantes", {
      maxRedirects: 0,
    });
    test.info().annotations.push({
      type: "observado",
      description: `HTTP ${r.status()} ${r.headers()["location"] ?? ""}`,
    });
    expect(await r.text()).not.toContain("@zeek-qa.test"); // lo crítico: no salen datos
    expect.soft(r.status(), "el plan pide 404 para otros roles").toBe(404);
  });
});

test.describe("Admin: cambios", () => {
  test("CP-AD-004 · Editar datos básicos de un participante", async ({
    sesionComo,
    nueva,
  }) => {
    const p = await nueva();
    const { page } = await sesionComo("admin.qa");
    const id = await idDe(page, p);
    await page.goto(`/admin/participantes/${id}`);
    await page.getByLabel("Ciudad").fill("Heredia");
    await page.getByRole("button", { name: "Guardar cambios" }).click();
    await expect(page.getByText("Cambios guardados.")).toBeVisible();
    await page.reload();
    await expect(page.getByLabel("Ciudad")).toHaveValue("Heredia");
  });

  test("CP-AD-030 · La edición del admin aplica las mismas validaciones (usuario inválido)", async ({
    sesionComo,
    nueva,
  }) => {
    const p = await nueva();
    const { page } = await sesionComo("admin.qa");
    await page.goto(`/admin/participantes/${await idDe(page, p)}`);
    await page.getByLabel("Usuario").fill("Usuario Con Espacios");
    await page.getByRole("button", { name: "Guardar cambios" }).click();
    await expect(page.getByText("Revisá los campos marcados.")).toBeVisible();
  });

  test("CP-AD-005 / CP-AD-033 / CP-AU-012 / CP-AU-013 / CP-AU-014 · Link de recuperación del admin: sirve una vez", async ({
    sesionComo,
    nueva,
    anonimo,
  }) => {
    const v = await nueva();
    const { page } = await sesionComo("admin.qa");
    await page.goto(`/admin/participantes/${await idDe(page, v)}`);
    await page.getByRole("button", { name: "Generar link" }).click();
    const link = (await page.locator("code.reset-link").innerText()).trim();
    expect(link).toMatch(/\/restablecer\//);
    const ruta = new URL(link).pathname;

    const visita = await anonimo();
    const p = visita.page;
    await p.goto(ruta);
    // CP-AU-014: 7 caracteres rechazada y la clave actual sigue valiendo
    await p.locator("#res-pass").fill("Qa-1234");
    await p.locator("#res-pass2").fill("Qa-1234");
    await p.locator("main button[type=submit]").click();
    await expect(p.getByText(/al menos 8 caracteres/)).toBeVisible();
    const aparte = await anonimo();
    await new LoginPage(aparte.page).entrar(v.email, CLAVE); // la clave no cambió
    // CP-AU-012: contraseña válida; la anterior deja de servir
    const nueva2 = "ClaveNuevaQA-2026";
    await p.locator("#res-pass").fill(nueva2);
    await p.locator("#res-pass2").fill(nueva2);
    await p.locator("main button[type=submit]").click();
    await expect(p).toHaveURL(/\/login\?restablecida=1/);
    await new LoginPage(p).entrar(v.email, nueva2);
    await expect(p).toHaveURL(/\/perfil/);
    const vieja = await anonimo();
    const r = await vieja.context.request.post("/api/auth/sign-in/email", {
      data: { email: v.email, password: CLAVE },
      headers: { origin: "http://localhost:3000" },
    });
    expect(r.status(), "la clave anterior no debe servir").toBe(401);
    // CP-AU-013 / CP-AD-033: el mismo link no sirve dos veces
    const otra = await anonimo();
    await otra.page.goto(ruta);
    const form = otra.page.locator("#res-pass");
    if (await form.isVisible()) {
      await form.fill("OtraClaveQA-2026");
      await otra.page.locator("#res-pass2").fill("OtraClaveQA-2026");
      await otra.page.locator("main button[type=submit]").click();
    }
    await expect(
      otra.page.getByText(/venció o ya se usó|no es válido/),
    ).toBeVisible();
  });

  test("CP-AD-007 · No se puede asignar a un equipo lleno (selector y solicitud forzada)", async ({
    sesionComo,
    nueva,
  }) => {
    test.setTimeout(180_000);
    const conCupo = await armarEquipo(nueva, 2, "ad7g");
    const u = await nueva({ etiqueta: "ad7u", buscando: true });
    const { page } = await sesionComo("admin.qa");
    const idU = await idDe(page, u);
    await page.goto("/admin/equipos");
    const sel = page.locator(`#equipo-${idU}`);
    const opciones = await sel.locator("option").allInnerTexts();
    test.info().annotations.push({
      type: "observado",
      description: opciones.join(" | ").slice(0, 300),
    });
    expect(opciones.length, "el selector no debe quedar vacío").toBeGreaterThan(
      1,
    );
    expect(
      opciones.some((o) => o.includes(conCupo.nombre)),
      "el equipo con cupo debe aparecer",
    ).toBe(true);
    expect(
      opciones.some((o) => o.includes("Equipo Lleno QA")),
      "el equipo lleno (6/6) no debe aparecer",
    ).toBe(false);
    // Intento forzado: se agrega a mano la opción del equipo lleno de la semilla (6/6) y se envía.
    await sel.evaluate((el, id) => {
      const o = document.createElement("option");
      o.value = id;
      o.textContent = "FORZADO";
      el.appendChild(o);
      (el as HTMLSelectElement).value = id;
    }, equipos[0].id);
    await sel.locator("xpath=ancestor::form").getByRole("button").click();
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);
    const lleno = await sesionComo("lleno1");
    await lleno.page.goto("/equipo");
    await expect(lleno.page.getByText("Integrantes: 6 de 6")).toBeVisible(); // sigue en 6
    await u.page.goto("/equipo");
    await expect(
      u.page.getByText("Todavía no estás en un equipo"),
    ).toBeVisible();
  });

  test("CP-AD-006 · Asignar a alguien que busca equipo a un equipo con cupo", async ({
    sesionComo,
    nueva,
  }) => {
    const eq = await armarEquipo(nueva, 2, "ad6");
    const u = await nueva({ etiqueta: "ad6u", buscando: true });
    const { page } = await sesionComo("admin.qa");
    await page.goto("/admin/equipos");
    const sel = page.locator(`#equipo-${await idDe(page, u)}`);
    await page.goto("/admin/equipos");
    await sel.selectOption({
      label: await sel
        .locator("option", { hasText: eq.nombre })
        .first()
        .innerText(),
    });
    await sel.locator("xpath=ancestor::form").getByRole("button").click();
    await page.reload();
    await u.page.goto("/equipo");
    await expect(u.page.getByText(eq.nombre).first()).toBeVisible();
    await expect(u.page.getByText("Integrantes: 3 de 6")).toBeVisible();
  });

  test("CP-AD-008 · Mover a una persona a otro equipo (respeta cupo)", async ({
    sesionComo,
    nueva,
  }) => {
    const origen = await armarEquipo(nueva, 2, "ad8o");
    const destino = await armarEquipo(nueva, 1, "ad8d");
    const { page } = await sesionComo("admin.qa");
    const idM = await idDe(page, origen.miembros[0]);
    await page.goto("/admin/equipos");
    const sel = page.locator(`#equipo-${idM}`);
    await sel.selectOption({
      label: await sel
        .locator("option", { hasText: destino.nombre })
        .first()
        .innerText(),
    });
    await sel.locator("xpath=ancestor::form").getByRole("button").click();
    await origen.miembros[0].page.goto("/equipo");
    await expect(
      origen.miembros[0].page.getByText(destino.nombre).first(),
    ).toBeVisible();
    await origen.lead.page.goto("/equipo");
    await expect(
      origen.lead.page.getByText("Integrantes: 1 de 6"),
    ).toBeVisible();
  });
});
