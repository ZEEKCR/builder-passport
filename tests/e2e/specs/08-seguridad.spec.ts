/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { test, expect } from "../fixtures/test";
import {
  capturar,
  conCambios,
  conCampo,
  conValorDeCampo,
  guardarAcciones,
  repetir,
} from "../fixtures/acciones";
import { armarEquipo, idDe } from "../fixtures/flows";
import { PerfilPage, EquipoPage } from "../pages/app-pages";
import { RegistroPage } from "../pages/auth-pages";
import { CLAVE, unico } from "../fixtures/datos";

const ORIGEN = { origin: "http://localhost:3000" };

test.describe("Seguridad e integridad (solicitudes directas)", () => {
  test("CP-AU-004 · El servidor rechaza una contraseña corta (solicitud directa)", async ({
    anonimo,
  }) => {
    const { context } = await anonimo();
    const corta = unico("corta");
    const r7 = await context.request.post("/api/auth/sign-up/email", {
      data: { name: "QA Nuevo", email: corta.email, password: "clave67" },
      headers: ORIGEN,
    });
    test.info().annotations.push({
      type: "observado",
      description: `7 caracteres → HTTP ${r7.status()}`,
    });
    expect(r7.ok(), "7 caracteres no deben aceptarse").toBe(false);
    const login = await context.request.post("/api/auth/sign-in/email", {
      data: { email: corta.email, password: "clave67" },
      headers: ORIGEN,
    });
    expect(login.status(), "no debe existir la cuenta").toBe(401);
    const ocho = unico("ocho");
    const r8 = await context.request.post("/api/auth/sign-up/email", {
      data: { name: "QA Nuevo", email: ocho.email, password: "clave678" },
      headers: ORIGEN,
    });
    expect(r8.status(), "8 caracteres sí se aceptan").toBe(200);
  });

  test("CP-AU-007 · No se puede crear una cuenta admin ni juez al registrarse", async ({
    anonimo,
  }) => {
    for (const rol of ["admin", "judge"]) {
      const { context, page } = await anonimo();
      const id = unico(rol);
      const r = await context.request.post("/api/auth/sign-up/email", {
        data: {
          name: "QA Rol",
          email: id.email,
          password: "clave-QA-2026",
          role: rol,
        },
        headers: ORIGEN,
      });
      test.info().annotations.push({
        type: "observado",
        description: `role=${rol} → HTTP ${r.status()}`,
      });
      if (!r.ok()) continue; // rechazada de entrada: también es un resultado válido
      for (const ruta of ["/admin", "/jueces"]) {
        const res = await page.goto(ruta);
        await expect(
          page.getByText("No encontramos esa página"),
          `${ruta} con role=${rol}`,
        ).toBeVisible();
        await expect(
          page.getByRole("heading", { name: "Panel de admin" }),
        ).toHaveCount(0);
        test.info().annotations.push({
          type: "observado",
          description: `${ruta}: HTTP ${res?.status()}`,
        });
        expect
          .soft(res?.status(), `${ruta} con role=${rol}: el plan pide HTTP 404`)
          .toBe(404);
      }
    }
  });

  test("CP-AU-017 · Un participante no puede usar operaciones de admin (exportar y asignar equipo)", async ({
    sesionComo,
    nueva,
  }) => {
    test.setTimeout(240_000);
    const eq = await armarEquipo(nueva, 1, "au17");
    const libre = await nueva({ etiqueta: "au17b", buscando: true });
    const intruso = await nueva({ etiqueta: "au17c" });
    const admin = await sesionComo("admin.qa");
    // a) Exportar con sesión de participante
    const csv = await intruso.page.request.get(
      "/admin/exportar/participantes",
      { maxRedirects: 0 },
    );
    expect(await csv.text()).not.toContain("@zeek-qa.test");
    // b) Asignar equipo: se captura la acción del admin y se repite con la sesión del intruso
    const idLibre = await idDe(admin.page, libre);
    const idIntruso = await idDe(admin.page, intruso);
    await admin.page.goto("/admin/equipos");
    const sel = admin.page.locator(`#equipo-${idLibre}`);
    const accion = await capturar(admin.page, async () => {
      await sel.selectOption({
        label: await sel
          .locator("option", { hasText: eq.nombre })
          .first()
          .innerText(),
      });
      await sel.locator("xpath=ancestor::form").getByRole("button").click();
    });
    const r = await repetir(
      intruso.context.request,
      conCambios(accion, [[idLibre, idIntruso]]),
    );
    test.info().annotations.push({
      type: "observado",
      description: `asignar como participante → HTTP ${r.status}`,
    });
    await intruso.page.goto("/equipo");
    await expect(
      intruso.page.getByText("Todavía no estás en un equipo"),
    ).toBeVisible();
    await expect(intruso.page.getByText(eq.nombre)).toHaveCount(0);
  });

  test("CP-PF-005 · Dos registros simultáneos con el mismo username", async ({
    browser,
    anonimo,
  }) => {
    test.setTimeout(180_000);
    const username = `qa_carrera_${unico().username.slice(2)}`.slice(0, 24);
    const a = unico("carrA");
    const b = unico("carrB");
    const A = await anonimo();
    const B = await anonimo();
    void browser;
    await Promise.all(
      [
        [A, a],
        [B, b],
      ].map(async ([s, id]) => {
        const reg = new RegistroPage((s as typeof A).page);
        await reg.abrir();
        await reg.pasoCuenta((id as typeof a).email, CLAVE, username);
        await reg.completarResto((id as typeof a).name, { consent: true });
      }),
    );
    for (const s of [A, B]) {
      await expect(
        s.page.getByRole("button", { name: /Creando tu pasaporte/ }),
      ).toHaveCount(0, { timeout: 60_000 });
      await s.page.waitForLoadState("networkidle");
    }
    const rutas = [A, B].map((s) => new URL(s.page.url()).pathname);
    // Qué username quedó en cada cuenta que sí se creó (la app puede rechazar o ajustar el repetido).
    const finales: string[] = [];
    for (const [i, s] of [A, B].entries()) {
      if (rutas[i] === "/perfil")
        finales.push(await s.page.locator("#p-user").inputValue());
    }
    test.info().annotations.push({
      type: "observado",
      description: `destinos: ${rutas.join(" y ")} · usernames finales: ${finales.join(" y ")} (pedido: ${username})`,
    });
    expect(
      finales.length,
      "al menos una cuenta debe haberse creado",
    ).toBeGreaterThan(0);
    expect(
      new Set(finales).size,
      "dos cuentas no pueden quedar con el mismo username",
    ).toBe(finales.length);
    expect(finales, "una de las cuentas conserva el username pedido").toContain(
      username,
    );
    const ganador = await anonimo();
    const pub = await ganador.page.goto(`/u/${username}`);
    expect(pub?.status()).toBeLessThan(500);
    // Si una de las dos no entró a /perfil, ¿quedó una cuenta a medias (cuenta sin perfil)?
    for (const [i, id] of [a, b].entries()) {
      if (rutas[i] === "/perfil") continue;
      const probe = await (
        await anonimo()
      ).context.request.post("/api/auth/sign-in/email", {
        data: { email: id.email, password: CLAVE },
        headers: ORIGEN,
      });
      test.info().annotations.push({
        type: "observado",
        description: `quien no entró: cuenta existe: ${probe.status() === 200 ? "sí (cuenta a medias)" : "no"}`,
      });
    }
  });

  test("CP-PF-009 · No se puede editar el perfil de otra persona (solicitud directa)", async ({
    sesionComo,
    nueva,
  }) => {
    const victima = await nueva({ etiqueta: "pf9v" });
    const atacante = await nueva({ etiqueta: "pf9a" });
    const perfilV = new PerfilPage(victima.page);
    await perfilV.abrir();
    await victima.page.locator("#p-bio").fill("Bio original de la víctima");
    await perfilV.guardar();
    await expect(victima.page.getByText("Perfil guardado.")).toBeVisible();
    const admin = await sesionComo("admin.qa");
    const idV = await idDe(admin.page, victima);
    const perfilA = new PerfilPage(atacante.page);
    await perfilA.abrir();
    await atacante.page.locator("#p-bio").fill("MARCA-ATACANTE");
    const accion = await capturar(atacante.page, () => perfilA.guardar());
    const forzada = conCampo(
      conCampo(
        conCampo(
          conCambios(accion, [["MARCA-ATACANTE", "Cambiada por Beto"]]),
          "userId",
          idV,
        ),
        "id",
        idV,
      ),
      "targetUserId",
      idV,
    );
    const r = await repetir(atacante.context.request, forzada);
    test
      .info()
      .annotations.push({ type: "observado", description: `HTTP ${r.status}` });
    expect(
      r.texto,
      "la respuesta no debe traer datos de la víctima",
    ).not.toContain(victima.email);
    const lector = await nueva({ etiqueta: "pf9l" });
    await lector.page.goto(`/u/${victima.username}`);
    await expect(
      lector.page.getByText("Bio original de la víctima"),
    ).toBeVisible();
    await expect(lector.page.getByText("Cambiada por Beto")).toHaveCount(0);
    // Control: la misma solicitud sí cambia el perfil de quien tiene la sesión (prueba que la repetición funciona).
    await atacante.page.goto("/perfil");
    await expect(atacante.page.locator("#p-bio")).toHaveValue(
      "Cambiada por Beto",
    );
  });

  test("CP-PF-019 · No se puede cambiar el consentimiento de otra persona (solicitud directa)", async ({
    sesionComo,
    nueva,
  }) => {
    const victima = await nueva({ etiqueta: "pf19v", consent: false });
    const atacante = await nueva({ etiqueta: "pf19a", consent: false });
    const admin = await sesionComo("admin.qa");
    const idV = await idDe(admin.page, victima);
    await atacante.page.goto("/perfil");
    const accion = await capturar(atacante.page, () =>
      atacante.page.locator("#p-consent").check(),
    );
    const forzada = conCampo(
      conCampo(accion, "userId", idV),
      "targetUserId",
      idV,
    );
    const r = await repetir(atacante.context.request, forzada);
    test
      .info()
      .annotations.push({ type: "observado", description: `HTTP ${r.status}` });
    await victima.page.goto("/perfil");
    await expect(victima.page.locator("#p-consent")).not.toBeChecked();
    await atacante.page.goto("/perfil");
    await expect(atacante.page.locator("#p-consent")).toBeChecked(); // control: sí aplica a quien tiene la sesión
  });

  test("CP-EQ-022 · Crear equipo o unirse sin sesión: rechazado y sin cambios", async ({
    nueva,
    anonimo,
    sesionComo,
  }) => {
    test.setTimeout(240_000);
    const dueno = await nueva({ etiqueta: "eq22" });
    const ceq = new EquipoPage(dueno.page);
    await dueno.page.goto("/equipo");
    const crear = await capturar(dueno.page, async () => {
      await dueno.page.locator("#t-nombre").fill("EquipoModelo22");
      await dueno.page.getByRole("button", { name: "Crear equipo" }).click();
    });
    await expect(dueno.page.getByText("Integrantes: 1 de 6")).toBeVisible();
    const codigo = (await ceq.codigo().innerText()).trim();
    const otro = await nueva({ etiqueta: "eq22b" });
    await otro.page.goto("/equipo");
    const unir = await capturar(otro.page, async () => {
      await otro.page.locator("#t-code").fill(codigo);
      await otro.page
        .getByRole("button", { name: "Unirme", exact: true })
        .click();
    });
    await expect(otro.page.getByText("Integrantes: 2 de 6")).toBeVisible(); // la unión de control terminó
    const anon = await anonimo();
    const r1 = await repetir(
      anon.context.request,
      conCambios(crear, [["EquipoModelo22", "Equipo Fantasma 22"]]),
    );
    const r2 = await repetir(anon.context.request, unir);
    test.info().annotations.push({
      type: "observado",
      description: `sin sesión: crear HTTP ${r1.status}, unirse HTTP ${r2.status}`,
    });
    const admin = await sesionComo("admin.qa");
    await admin.page.goto("/admin/equipos");
    await expect(admin.page.getByText("Equipo Fantasma 22")).toHaveCount(0);
    await dueno.page.goto("/equipo");
    await expect(dueno.page.getByText("Integrantes: 2 de 6")).toBeVisible(); // 'otro' ya se unió en la captura (control)
    // El unirse anónimo no sumó a nadie más: sigue en 2.
  });

  test("CP-AD-029 · Un participante no puede editar el perfil de otra persona con la acción de admin", async ({
    sesionComo,
    nueva,
  }) => {
    const v = await nueva({ etiqueta: "ad29v" });
    const intruso = await nueva({ etiqueta: "ad29i" });
    const admin = await sesionComo("admin.qa");
    const idV = await idDe(admin.page, v);
    await admin.page.goto(`/admin/participantes/${idV}`);
    await admin.page.getByLabel("Ciudad").fill("CIUDAD-ADMIN");
    const accion = await capturar(admin.page, () =>
      admin.page.getByRole("button", { name: "Guardar cambios" }).click(),
    );
    const r = await repetir(
      intruso.context.request,
      conCambios(accion, [["CIUDAD-ADMIN", "CIUDAD-HACK"]]),
    );
    test.info().annotations.push({
      type: "observado",
      description: `como participante → HTTP ${r.status}`,
    });
    await admin.page.goto(`/admin/participantes/${idV}`);
    await expect(admin.page.getByLabel("Ciudad")).toHaveValue("CIUDAD-ADMIN");
    // Control: la misma solicitud repetida con la sesión del admin sí la cambia.
    const c = await repetir(
      admin.context.request,
      conCambios(accion, [["CIUDAD-ADMIN", "CIUDAD-CONTROL"]]),
    );
    test.info().annotations.push({
      type: "observado",
      description: `control como admin → HTTP ${c.status}`,
    });
    await admin.page.reload();
    await expect(admin.page.getByLabel("Ciudad")).toHaveValue("CIUDAD-CONTROL");
  });

  test("CP-AD-032 · Un participante no puede generar el link de recuperación de otra persona", async ({
    sesionComo,
    nueva,
  }) => {
    const v = await nueva({ etiqueta: "ad32v" });
    const intruso = await nueva({ etiqueta: "ad32i" });
    const admin = await sesionComo("admin.qa");
    const idV = await idDe(admin.page, v);
    await admin.page.goto(`/admin/participantes/${idV}`);
    const accion = await capturar(admin.page, () =>
      admin.page.getByRole("button", { name: "Generar link" }).click(),
    );
    const r = await repetir(intruso.context.request, accion);
    test.info().annotations.push({
      type: "observado",
      description: `como participante → HTTP ${r.status}`,
    });
    expect(r.texto).not.toContain("/restablecer/");
    const c = await repetir(admin.context.request, accion); // control: con la sesión del admin sí trae link
    expect(
      c.texto,
      "el control debe traer un link (si no, la repetición no sirve)",
    ).toContain("/restablecer/");
  });

  // Preparación de la fase de cierre: se captura lo que hace cada botón con el evento ABIERTO
  // (después de cerrar la fecha la pantalla ya no los muestra) para repetirlo en la fase 2.
  test("PREP-CI · Captura de acciones de equipo para la fase de cierre", async ({
    nueva,
  }) => {
    test.setTimeout(240_000);
    const { lead, miembros } = await armarEquipo(nueva, 3, "prep");
    const libre = await nueva({ etiqueta: "prepl" });
    const eqL = new EquipoPage(lead.page);
    await lead.page.goto("/equipo");
    const regenerar = await capturar(lead.page, () =>
      lead.page.getByRole("button", { name: "Regenerar código" }).click(),
    );
    const codigo2 = (await eqL.codigo().innerText()).trim();
    const sacar = await capturar(lead.page, () => eqL.sacar(miembros[1].name));
    const dejar = await capturar(miembros[0].page, async () => {
      await miembros[0].page.goto("/equipo");
      await miembros[0].page
        .getByRole("button", { name: "Salí del equipo" })
        .click();
    });
    await libre.page.goto("/equipo");
    const unirse = await capturar(libre.page, async () => {
      await libre.page.locator("#t-code").fill(codigo2);
      await libre.page
        .getByRole("button", { name: "Unirme", exact: true })
        .click();
    });
    guardarAcciones({ regenerar, sacar, dejar, unirse });
    // Controles: con el evento ABIERTO las mismas solicitudes repetidas sí funcionan (prueba que la repetición vale).
    const antes = (await eqL.codigo().innerText()).trim();
    await repetir(lead.context.request, regenerar);
    await lead.page.reload();
    expect(
      (await eqL.codigo().innerText()).trim(),
      "control: regenerar repetido cambia el código",
    ).not.toBe(antes);
    const actual = (await eqL.codigo().innerText()).trim();
    const nuevoP = await nueva({ etiqueta: "prepn" });
    await repetir(
      nuevoP.context.request,
      conValorDeCampo(unirse, "code", actual),
    );
    await new EquipoPage(nuevoP.page).abrir();
    await expect(
      nuevoP.page.getByText(/Integrantes: \d de 6/),
      "control: unirse repetido mete a la persona",
    ).toBeVisible();
    await repetir(nuevoP.context.request, dejar);
    await new EquipoPage(nuevoP.page).abrir();
    await expect(
      nuevoP.page.getByText("Todavía no estás en un equipo"),
      "control: salir repetido saca a la persona",
    ).toBeVisible();
  });
});
