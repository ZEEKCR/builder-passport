/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { test, expect } from "../fixtures/test";
import { LoginPage } from "../pages/auth-pages";
import { CLAVE, usuario } from "../fixtures/datos";

// HU-AU-06 · Permisos por rol · HU-AU-02 CA-5 · redirección segura
test.describe("Permisos y rutas protegidas", () => {
  for (const ruta of [
    "/perfil",
    "/equipo",
    "/buscar-equipo",
    "/admin",
    "/jueces",
  ]) {
    test(`CP-AU-018 · Sin sesión, ${ruta} redirige a /login?next=`, async ({
      page,
    }) => {
      await page.goto(ruta);
      await expect(page).toHaveURL(
        new RegExp(`/login\\?next=${encodeURIComponent(ruta)}`),
      );
    });
  }

  test("CP-AU-018 · Código HTTP sin sesión: 307 a /login (servidor local)", async ({
    request,
  }) => {
    for (const ruta of ["/perfil", "/admin", "/jueces"]) {
      const r = await request.get(ruta, { maxRedirects: 0 });
      expect.soft(r.status(), ruta).toBe(307);
      expect
        .soft(r.headers()["location"] ?? "", ruta)
        .toContain("/login?next=");
    }
  });

  test("CP-AU-015 · Participante no entra a /admin (ve 404 sin contenido del panel)", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("libre2");
    const r = await page.goto("/admin");
    await expect(page.getByText("No encontramos esa página")).toBeVisible();
    await expect(page.getByText("Panel de admin")).toHaveCount(0);
    test.info().annotations.push({
      type: "observado",
      description: `HTTP ${r?.status()}`,
    });
    expect.soft(r?.status(), "el plan pide HTTP 404").toBe(404);
  });

  test("CP-AU-016 · Participante no entra a /jueces", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("libre2");
    const r = await page.goto("/jueces");
    await expect(page.getByText("No encontramos esa página")).toBeVisible(); // no hay contenido de jueces
    test.info().annotations.push({
      type: "observado",
      description: `HTTP ${r?.status()}`,
    });
    expect.soft(r?.status(), "el plan pide HTTP 404").toBe(404);
  });

  test("CP-AD-001 · Solo el admin entra al panel", async ({ sesionComo }) => {
    const { page } = await sesionComo("admin.qa");
    const r = await page.goto("/admin");
    expect(r?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { name: "Panel de admin" }),
    ).toBeVisible();
  });

  test("CP-PF-016 · Perfil público sin sesión redirige a login", async ({
    page,
  }) => {
    await page.goto("/u/lleno1");
    await expect(page).toHaveURL(/\/login\?next=/);
  });

  test("CP-PF-017 · username inexistente muestra 404 con código 404", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("libre2");
    const r = await page.goto("/u/no_existe_qa");
    await expect(page.getByText("No encontramos esa página")).toBeVisible();
    test.info().annotations.push({
      type: "observado",
      description: `HTTP ${r?.status()}`,
    });
    expect.soft(r?.status(), "el plan pide HTTP 404").toBe(404);
  });

  test("CP-AU-034 · Después del login vuelvo a la ruta interna pedida", async ({
    page,
  }) => {
    const login = new LoginPage(page);
    await login.abrir("/equipo");
    await login.entrar(usuario("libre2").email, CLAVE);
    await expect(page).toHaveURL(/\/equipo$/);
  });

  for (const next of [
    "//example.com",
    "/\\example.com",
    "https://example.com",
    "%2F%2Fexample.com",
  ]) {
    test(`CP-AU-034 · Redirección abierta bloqueada: next=${next}`, async ({
      page,
    }) => {
      const login = new LoginPage(page);
      await login.abrirCrudo(`?next=${next}`);
      await login.entrar(usuario("libre2").email, CLAVE);
      expect(new URL(page.url()).host).toBe("localhost:3000");
    });
  }
});
