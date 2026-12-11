/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { test, expect } from "../fixtures/test";
import { PerfilPage } from "../pages/app-pages";
import { usuario } from "../fixtures/datos";

// HU-PF-01 a HU-PF-05 · Perfiles y consentimiento. Cada prueba crea su persona nueva.
test.describe("Perfil", () => {
  test("CP-PF-001 · Editar perfil con datos válidos", async ({ nueva }) => {
    const { page } = await nueva();
    const perfil = new PerfilPage(page);
    await perfil.abrir();
    await page.locator("#p-ciudad").fill("Alajuela");
    await page.locator("#p-org").fill("Comunidad QA");
    await page.locator("#p-gh").fill("https://github.com/qa-ficticio");
    await perfil.guardar();
    await expect(page.getByText("Perfil guardado.")).toBeVisible();
    await page.reload();
    await expect(page.locator("#p-ciudad")).toHaveValue("Alajuela");
  });

  test("CP-PF-002 · Bio de exactamente 280 caracteres se guarda", async ({
    nueva,
  }) => {
    const { page } = await nueva();
    const perfil = new PerfilPage(page);
    await perfil.abrir();
    await page.locator("#p-bio").fill("b".repeat(280));
    await perfil.guardar();
    await expect(page.getByText("Perfil guardado.")).toBeVisible();
    await page.reload();
    await expect(page.locator("#p-bio")).toHaveValue("b".repeat(280));
  });

  test("CP-PF-003 · Bio de 281 caracteres rechazada (pantalla y servidor)", async ({
    nueva,
  }) => {
    const { page } = await nueva();
    const perfil = new PerfilPage(page);
    await perfil.abrir();
    await page.locator("#p-bio").fill("c".repeat(281));
    await expect(page.locator("#p-bio")).toHaveValue("c".repeat(280)); // pantalla: maxlength 280
    await perfil.sinValidacionNavegador();
    await page.locator("#p-bio").fill("c".repeat(281));
    await perfil.guardar();
    await expect(
      page.getByText("Máximo 280 caracteres.").first(),
    ).toBeVisible();
    await page.reload();
    await expect(page.locator("#p-bio")).not.toHaveValue("c".repeat(281));
  });

  test("CP-PF-004 · username repetido rechazado", async ({ nueva }) => {
    const { page } = await nueva();
    const perfil = new PerfilPage(page);
    await perfil.abrir();
    await page.locator("#p-user").fill("lleno1"); // existe en la semilla
    await perfil.guardar();
    await expect(page.locator("#p-user-error")).not.toBeEmpty();
  });

  test("CP-PF-006 · URL de link inválida (validada en servidor)", async ({
    nueva,
  }) => {
    const { page } = await nueva();
    const perfil = new PerfilPage(page);
    await perfil.abrir();
    await perfil.sinValidacionNavegador();
    await page.locator("#p-li").fill("esto-no-es-url");
    await perfil.guardar();
    await expect(page.locator("#p-li-error")).toContainText("http");
  });

  test("CP-PF-007 · Link con esquema peligroso (javascript:) rechazado", async ({
    nueva,
  }) => {
    const { page } = await nueva();
    const perfil = new PerfilPage(page);
    await perfil.abrir();
    await page.locator("#p-port").fill("javascript:alert(1)");
    await perfil.sinValidacionNavegador();
    await perfil.guardar();
    await expect(page.locator("#p-port-error")).toContainText("http");
  });

  test("CP-PF-013 · Sin token de Blob el perfil funciona sin foto", async ({
    nueva,
  }) => {
    const { page } = await nueva();
    await page.goto("/perfil");
    await expect(
      page.getByText("La subida de fotos todavía no está configurada."),
    ).toBeVisible();
  });

  test("CP-PF-014 / CP-PF-015 · Perfil público de otra persona sin correo (ni en las respuestas de red)", async ({
    nueva,
  }) => {
    const { page } = await nueva();
    const correo = usuario("lleno1").email;
    const respuestas: string[] = [];
    page.on("response", async (r) => {
      const t = r.request().resourceType();
      if (["document", "fetch", "xhr"].includes(t) || r.url().includes("_rsc="))
        respuestas.push(await r.text().catch(() => ""));
    });
    await page.goto("/u/lleno1");
    await expect(page.getByText("Integrante Lleno 1").first()).toBeVisible();
    await expect(page.getByText("Equipo Lleno QA")).toBeVisible();
    await page.waitForLoadState("networkidle");
    expect(await page.content()).not.toContain(correo);
    expect(
      respuestas.length,
      "se esperaba capturar al menos el documento",
    ).toBeGreaterThan(0);
    for (const r of respuestas) expect(r).not.toContain(correo);
  });

  test("CP-PF-018 · Retirar y volver a aceptar el consentimiento", async ({
    nueva,
  }) => {
    const { page } = await nueva({ consent: true });
    await page.goto("/perfil");
    const check = page.locator("#p-consent");
    await expect(check).toBeChecked();
    await check.uncheck(); // el formulario se envía solo al cambiar la casilla
    await expect(
      page.getByText(
        "Guardado: no compartimos tus datos con los patrocinadores.",
      ),
    ).toBeVisible();
    await page.reload();
    await expect(page.locator("#p-consent")).not.toBeChecked();
    await page.locator("#p-consent").check();
    await expect(
      page.getByText(
        "Guardado: aceptás compartir tus datos con los patrocinadores.",
      ),
    ).toBeVisible();
  });

  test("CP-PF-020 · Activar y desactivar «busco equipo»", async ({ nueva }) => {
    const p = await nueva();
    const perfil = new PerfilPage(p.page);
    await perfil.abrir();
    await p.page.locator("#p-looking").check();
    await perfil.guardar();
    await expect(p.page.getByText("Perfil guardado.")).toBeVisible();
    await p.page.goto("/buscar-equipo");
    await expect(p.page.getByText(p.name)).toBeVisible();
    await perfil.abrir();
    await p.page.locator("#p-looking").uncheck();
    await perfil.guardar();
    await expect(p.page.getByText("Perfil guardado.")).toBeVisible();
    await p.page.goto("/buscar-equipo");
    await expect(p.page.getByText(p.name)).toHaveCount(0);
  });

  test("CP-PF-022 · Código en la bio se muestra como texto (no se ejecuta)", async ({
    nueva,
  }) => {
    const p = await nueva();
    let alerta = false;
    p.page.on("dialog", () => {
      alerta = true;
    });
    const perfil = new PerfilPage(p.page);
    await perfil.abrir();
    await p.page
      .locator("#p-bio")
      .fill('<img src=x onerror="alert(1)"><script>alert(2)</script>');
    await perfil.guardar();
    await expect(p.page.getByText("Perfil guardado.")).toBeVisible();
    await p.page.goto(`/u/${p.username}`);
    await expect(
      p.page.getByText("<script>alert(2)</script>", { exact: false }),
    ).toBeVisible();
    expect(alerta).toBe(false);
  });
});
