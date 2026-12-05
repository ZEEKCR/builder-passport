import { expect, test } from "@playwright/test";

test("recorre inicio, registro y el modo oscuro", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "The future is built together.",
  );
  await page.getByRole("link", { name: "Creá tu perfil" }).first().click();
  await expect(page).toHaveURL(/\/registro$/);
  await expect(page.getByLabel("Nombre")).toBeVisible();
  await expect(page.getByLabel(/Acepto que ZEEK/)).toBeVisible();

  const theme = page.getByRole("button", { name: "Cambiar a modo oscuro" });
  await theme.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Cambiar a modo claro" })).toBeVisible();
});

test("el registro de ejemplo abre el perfil y el equipo", async ({ page }) => {
  await page.goto("/registro");
  await page.getByLabel("Nombre").fill("Nombre del participante");
  await page.getByLabel("Correo").fill("persona@example.com");
  await page.getByLabel("Contraseña").fill("clave-de-ejemplo");
  await page.getByLabel(/Acepto que ZEEK/).check();
  await page.getByRole("button", { name: "Crear perfil" }).click();
  await expect(page).toHaveURL(/\/perfil$/);
  await expect(page.getByRole("heading", { name: "Mi perfil" })).toBeVisible();
  await page.getByRole("link", { name: "Mi equipo" }).click();
  await expect(page.getByRole("heading", { name: "Todavía no estás en un equipo" })).toBeVisible();
  await expect(page.getByLabel("Nombre del equipo")).toBeVisible();
});
