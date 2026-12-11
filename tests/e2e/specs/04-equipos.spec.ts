/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { test, expect } from "../fixtures/test";
import { EquipoPage } from "../pages/app-pages";
import { armarEquipo } from "../fixtures/flows";
import { equipos } from "../fixtures/datos";

// HU-EQ-01 a HU-EQ-06 · Equipos. Cada prueba arma SU equipo con personas nuevas:
// no hereda estado de otra y puede correr sola o en cualquier orden.
const ALFABETO = /^[A-HJ-NP-Z2-9]{8}$/;
const ERROR = "main .error-text, main [role=alert]";

test.describe("Equipos", () => {
  test("CP-EQ-032 · /equipo sin equipo ofrece crear o unirme", async ({
    nueva,
  }) => {
    const { page } = await nueva();
    await page.goto("/equipo");
    await expect(page.getByText("Todavía no estás en un equipo")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Crear equipo" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Unirme", exact: true }),
    ).toBeVisible();
  });

  test("CP-EQ-001 / CP-EQ-003 · Crear equipo: quien crea es lead; 11 códigos de 8 caracteres, únicos y sin 0, 1, I, O", async ({
    nueva,
  }) => {
    const { page } = await nueva();
    const eq = new EquipoPage(page);
    await eq.crear("Equipo Códigos QA", "Creado por la prueba E2E");
    await expect(page.getByText("Lead").first()).toBeVisible();
    const codigos = [(await eq.codigo().innerText()).trim()];
    for (let i = 0; i < 10; i++) {
      await page.getByRole("button", { name: "Regenerar código" }).click();
      await expect(eq.codigo()).not.toHaveText(codigos[codigos.length - 1]);
      codigos.push((await eq.codigo().innerText()).trim());
    }
    for (const c of codigos) expect(c).toMatch(ALFABETO);
    expect(new Set(codigos).size).toBe(codigos.length);
    for (const c of codigos)
      expect(equipos.map((e) => e.inviteCode)).not.toContain(c);
  });

  test("CP-EQ-004 · Unirse con código válido", async ({ nueva }) => {
    const { lead, codigo, nombre } = await armarEquipo(nueva, 1);
    void lead;
    const b = await nueva();
    await new EquipoPage(b.page).unirseConCodigo(codigo);
    await expect(b.page.getByText(nombre).first()).toBeVisible();
    await expect(b.page.getByText(b.name).first()).toBeVisible();
  });

  test("CP-EQ-005 · Unirse con el link /equipo/unirse/[código]", async ({
    nueva,
  }) => {
    const { codigo, nombre } = await armarEquipo(nueva, 1);
    const b = await nueva();
    await new EquipoPage(b.page).unirseConLink(codigo);
    await b.page.goto("/equipo");
    await expect(b.page.getByText(nombre).first()).toBeVisible();
  });

  test("CP-EQ-026 · El código vale en minúsculas y con espacios alrededor", async ({
    nueva,
  }) => {
    const { codigo, nombre } = await armarEquipo(nueva, 1);
    const a = await nueva();
    await new EquipoPage(a.page).unirseConCodigo(codigo.toLowerCase()); // minúsculas
    await a.page.goto("/equipo");
    await expect(a.page.getByText(nombre).first()).toBeVisible();
    const b = await nueva();
    await new EquipoPage(b.page).unirseConCodigo(`  ${codigo} `); // espacios (el campo corta a 8 caracteres)
    await b.page.goto("/equipo");
    const entro = await b.page.getByText(nombre).first().isVisible();
    test.info().annotations.push({
      type: "observado",
      description: `con espacios: ${entro ? "entró" : "no entró (el campo corta a 8 caracteres)"}`,
    });
    expect.soft(entro, "código con espacios alrededor").toBe(true);
  });

  test("CP-EQ-023 · Indicador de integrantes (4 de 6)", async ({ nueva }) => {
    const { lead } = await armarEquipo(nueva, 4);
    await lead.page.goto("/equipo");
    await expect(lead.page.getByText("Integrantes: 4 de 6")).toBeVisible();
  });

  test("CP-EQ-006 · Código inexistente o de largo incorrecto", async ({
    nueva,
  }) => {
    const { page } = await nueva();
    const eq = new EquipoPage(page);
    await eq.unirseConCodigo("ZZZZZZZZ");
    await expect(eq.error()).toBeVisible();
    await eq.unirseConCodigo("ABC");
    await expect(page.getByText("Todavía no estás en un equipo")).toBeVisible();
  });

  test("CP-EQ-007 · No se puede estar en dos equipos", async ({ nueva }) => {
    const a = await armarEquipo(nueva, 2, "a");
    const b = await armarEquipo(nueva, 1, "b");
    const miembro = a.miembros[0];
    await miembro.page.goto(`/equipo/unirse/${b.codigo}`);
    const boton = miembro.page.getByRole("button", {
      name: "Unirme a este equipo",
    });
    const visible = await boton.isVisible();
    test.info().annotations.push({
      type: "observado",
      description: visible
        ? "el botón aparece y el rechazo llega al hacer clic"
        : "la pantalla no ofrece el botón",
    });
    if (visible) {
      await boton.click();
      await expect(miembro.page.locator(ERROR).first()).toBeVisible();
    } else {
      await expect(miembro.page.locator("main")).toContainText(
        /ya (estás|tenés|sos|formás)|otro equipo|Mi equipo/i,
      );
    }
    await miembro.page.goto("/equipo");
    await expect(miembro.page.getByText(a.nombre).first()).toBeVisible();
    await b.lead.page.goto("/equipo");
    await expect(b.lead.page.getByText("Integrantes: 1 de 6")).toBeVisible(); // el otro equipo no ganó a nadie
  });

  test("CP-EQ-008 · Equipo lleno: la 7.ª persona no entra (dos intentos, mensaje exacto)", async ({
    nueva,
  }) => {
    const { codigo, lead } = await armarEquipo(nueva, 6);
    const p = await nueva();
    const eq = new EquipoPage(p.page);
    for (let i = 0; i < 2; i++) {
      await eq.unirseConCodigo(codigo);
      await expect(
        p.page.getByText("El equipo ya tiene 6 miembros."),
      ).toBeVisible();
    }
    await eq.esperarSinEquipo();
    await lead.page.goto("/equipo");
    await expect(lead.page.getByText("Integrantes: 6 de 6")).toBeVisible();
  });

  test("CP-EQ-009 · Equipo de 5: la 6.ª persona sí entra", async ({
    nueva,
  }) => {
    const { codigo, nombre } = await armarEquipo(nueva, 5);
    const p = await nueva();
    await new EquipoPage(p.page).unirseConCodigo(codigo);
    await p.page.goto("/equipo");
    await expect(p.page.getByText(nombre).first()).toBeVisible();
    await expect(p.page.getByText("Integrantes: 6 de 6")).toBeVisible();
  });

  test("CP-EQ-010 · Dos personas toman el último cupo a la vez (3 rondas)", async ({
    nueva,
  }) => {
    test.setTimeout(240_000);
    const { lead, codigo } = await armarEquipo(nueva, 5);
    const x = await nueva({ etiqueta: "carrera1" });
    const y = await nueva({ etiqueta: "carrera2" });
    for (let ronda = 1; ronda <= 3; ronda++) {
      await Promise.all(
        [x, y].map((p) => new EquipoPage(p.page).unirseConCodigo(codigo)),
      );
      await lead.page.goto("/equipo");
      const enEquipo = [];
      for (const p of [x, y]) {
        await p.page.goto("/equipo");
        if (await p.page.getByText(/Integrantes: \d de 6/).isVisible())
          enEquipo.push(p);
      }
      test.info().annotations.push({
        type: "observado",
        description: `ronda ${ronda}: entraron ${enEquipo.length}`,
      });
      expect(
        enEquipo.length,
        `ronda ${ronda}: debe entrar exactamente una persona`,
      ).toBe(1);
      await expect(lead.page.getByText("Integrantes: 6 de 6")).toBeVisible();
      // Se deja el equipo otra vez en 5 para la ronda siguiente.
      await new EquipoPage(lead.page).sacar(enEquipo[0].name);
      await expect(lead.page.getByText("Integrantes: 5 de 6")).toBeVisible();
    }
  });

  test("CP-EQ-016 · El lead saca a un miembro", async ({ nueva }) => {
    const { lead, miembros } = await armarEquipo(nueva, 3);
    const eq = new EquipoPage(lead.page);
    await eq.abrir();
    await eq.sacar(miembros[1].name);
    await expect(lead.page.getByText(miembros[1].name)).toHaveCount(0);
    await new EquipoPage(miembros[1].page).esperarSinEquipo();
  });

  test("CP-EQ-015 · Solo el lead ve «Sacar del equipo» y «Regenerar código»", async ({
    nueva,
  }) => {
    const { lead, miembros } = await armarEquipo(nueva, 2);
    await miembros[0].page.goto("/equipo");
    await expect(
      miembros[0].page.getByRole("button", { name: "Sacar del equipo" }),
    ).toHaveCount(0);
    await expect(
      miembros[0].page.getByRole("button", { name: "Regenerar código" }),
    ).toHaveCount(0);
    await lead.page.goto("/equipo");
    await expect(
      lead.page.getByRole("button", { name: "Regenerar código" }),
    ).toBeVisible();
  });

  test("CP-EQ-014 · El lead regenera el código y el viejo deja de servir", async ({
    nueva,
  }) => {
    const { lead, codigo } = await armarEquipo(nueva, 1);
    const eq = new EquipoPage(lead.page);
    await lead.page.getByRole("button", { name: "Regenerar código" }).click();
    await expect(eq.codigo()).not.toHaveText(codigo);
    const otro = await nueva();
    const eq1 = new EquipoPage(otro.page);
    await eq1.unirseConCodigo(codigo);
    await expect(eq1.error()).toBeVisible();
  });

  test("CP-EQ-011 · Salir siendo member", async ({ nueva }) => {
    const { miembros } = await armarEquipo(nueva, 2);
    const eq = new EquipoPage(miembros[0].page);
    await eq.salir();
    await eq.esperarSinEquipo();
  });

  test("CP-EQ-012 · Sale el lead: el rol pasa al miembro más antiguo", async ({
    nueva,
  }) => {
    const { lead, miembros } = await armarEquipo(nueva, 3);
    await new EquipoPage(lead.page).salir();
    await miembros[0].page.goto("/equipo");
    await expect(
      miembros[0].page
        .getByText(new RegExp(`${miembros[0].name}.*Lead`))
        .first(),
    ).toBeVisible();
    await expect(
      miembros[0].page.getByRole("button", { name: "Regenerar código" }),
    ).toBeVisible();
  });

  test("CP-EQ-013 · Sale la última persona: el equipo queda archivado", async ({
    nueva,
    sesionComo,
  }) => {
    const { lead, codigo, nombre } = await armarEquipo(nueva, 1);
    const eq = new EquipoPage(lead.page);
    await eq.salir();
    await eq.esperarSinEquipo();
    const otro = await nueva();
    const eq1 = new EquipoPage(otro.page);
    await eq1.unirseConCodigo(codigo);
    await expect(eq1.error()).toBeVisible();
    const admin = await sesionComo("admin.qa");
    await admin.page.goto("/admin/equipos");
    await expect(admin.page.getByText(nombre)).toHaveCount(0);
  });

  // /buscar-equipo: solo lectura sobre las personas fijas de la semilla (ninguna prueba las modifica).
  test("CP-EQ-020 · /buscar-equipo lista solo a quienes buscan y filtra por habilidad", async ({
    nueva,
  }) => {
    const { page } = await nueva();
    await page.goto("/buscar-equipo");
    for (const n of [1, 3, 5, 7])
      await expect(page.getByText(`Persona Libre ${n}`)).toBeVisible();
    for (const n of [2, 4, 6, 8])
      await expect(page.getByText(`Persona Libre ${n}`)).toHaveCount(0);
    await page.locator("#filtro-habilidad").fill("Figma");
    await expect(page.getByText("Persona Libre 1")).toBeVisible();
    await expect(page.getByText("Persona Libre 3")).toHaveCount(0);
    expect(await page.content()).not.toContain("@zeek-qa.test");
  });

  test("CP-EQ-021 · Quién ve /buscar-equipo: el juez no", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("juez.qa");
    const r = await page.goto("/buscar-equipo");
    test.info().annotations.push({
      type: "observado",
      description: `HTTP ${r?.status()} en ${page.url()}`,
    });
    await expect(page.getByText("No encontramos esa página")).toBeVisible();
    expect.soft(r?.status(), "el plan pide HTTP 404").toBe(404);
  });

  test("CP-EQ-017 · El juez no crea ni se une a equipos", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("juez.qa");
    const r = await page.goto("/equipo");
    test.info().annotations.push({
      type: "observado",
      description: `HTTP ${r?.status()} en ${page.url()}`,
    });
    const crear = page.getByRole("button", { name: "Crear equipo" });
    if (await crear.isVisible()) {
      await page.locator("#t-nombre").fill("Equipo del Juez");
      await crear.click();
      await expect(page.locator(ERROR).first()).toBeVisible();
    }
    await page.goto("/equipo");
    await expect(page.getByText(/Integrantes: \d de 6/)).toHaveCount(0);
  });
});
