/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { test, expect } from "../fixtures/test";

// Pasada exploratoria corta: errores de consola, 404 reales, celular (360 px) y modo oscuro.
const publicas = [
  "/",
  "/login",
  "/registro",
  "/recuperar",
  "/terminos",
  "/privacidad",
];

test.describe("Exploratorio", () => {
  test("EXP-01 · Errores de consola en páginas públicas y privadas", async ({
    page,
    sesionComo,
  }) => {
    const errores: string[] = [];
    const escuchar = (p: import("@playwright/test").Page) =>
      p.on("console", (m) => {
        if (m.type() === "error")
          errores.push(`${p.url()} :: ${m.text().slice(0, 180)}`);
      });
    escuchar(page);
    for (const r of publicas) {
      await page.goto(r);
      await page.waitForLoadState("networkidle");
    }
    const { page: priv } = await sesionComo("libre1");
    escuchar(priv);
    for (const r of ["/perfil", "/equipo", "/buscar-equipo", "/u/lleno1"]) {
      await priv.goto(r);
      await priv.waitForLoadState("networkidle");
    }
    await test.info().attach("errores-consola.txt", {
      body: errores.join("\n") || "(ninguno)",
      contentType: "text/plain",
    });
    test.info().annotations.push({
      type: "observado",
      description: `${errores.length} errores de consola`,
    });
    expect.soft(errores, "errores de consola").toEqual([]);
  });

  test("EXP-02 · Ruta inexistente responde 404", async ({ request }) => {
    const r = await request.get("/esta-ruta-no-existe-qa");
    expect(r.status()).toBe(404);
  });

  test("CP-AU-030 (parcial) · Sin scroll horizontal a 360 px en acceso", async ({
    browser,
  }) => {
    const ctx = await browser.newContext({
      viewport: { width: 360, height: 740 },
    });
    const page = await ctx.newPage();
    const malas: string[] = [];
    for (const r of ["/", "/login", "/registro", "/recuperar"]) {
      await page.goto(r);
      await page.waitForLoadState("networkidle");
      const desborde = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      if (desborde > 1) malas.push(`${r} (+${desborde}px)`);
      await page.screenshot({
        path: test
          .info()
          .outputPath(`360px${r.replace(/\//g, "_") || "_inicio"}.png`),
        fullPage: true,
      });
    }
    await ctx.close();
    expect(malas).toEqual([]);
  });

  test("EXP-03 · Modo oscuro se mantiene al recargar", async ({ page }) => {
    await page.goto("/");
    const toggle = page
      .getByRole("button", { name: /tema|oscuro|claro/i })
      .first();
    await toggle.click();
    const tema = await page.evaluate(() => localStorage.getItem("zeek-theme"));
    await page.reload();
    expect(await page.evaluate(() => localStorage.getItem("zeek-theme"))).toBe(
      tema,
    );
    expect(tema).not.toBeNull();
  });
});
