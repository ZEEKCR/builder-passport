/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { expect, type Page } from "@playwright/test";

/** Page object de /login, /recuperar y /restablecer. */
export class LoginPage {
  constructor(private readonly page: Page) {}

  async abrir(next?: string) {
    await this.page.goto(
      next ? `/login?next=${encodeURIComponent(next)}` : "/login",
    );
  }

  /** Abre /login con el querystring tal cual (para probar redirecciones). */
  async abrirCrudo(query: string) {
    await this.page.goto(`/login${query}`);
  }

  async enviar(email: string, clave: string) {
    await this.page.locator("#log-correo").fill(email);
    await this.page.locator("#log-pass").fill(clave);
    await this.page
      .getByRole("button", { name: "Entrar", exact: true })
      .click();
  }

  async entrar(email: string, clave: string, next?: string) {
    if (!this.page.url().includes("/login")) await this.abrir(next);
    await this.enviar(email, clave);
    await this.page.waitForURL((url) => !url.pathname.startsWith("/login"), {
      timeout: 60_000,
    });
  }

  alerta() {
    return this.page.locator(".alert, [role=alert], .error-text").first();
  }

  async salir() {
    // El botón de salir vive en el encabezado (a veces dentro del menú).
    const salir = this.page
      .getByRole("button", { name: /salir|cerrar sesión/i })
      .first();
    if (!(await salir.isVisible()))
      await this.page
        .getByRole("button", { name: "Menú" })
        .click()
        .catch(() => {});
    await salir.click();
    await expect(this.page).not.toHaveURL(/\/perfil/);
  }
}

/** Page object del registro por pasos (/registro). */
export class RegistroPage {
  constructor(private readonly page: Page) {}

  async abrir() {
    await this.page.goto("/registro");
  }

  continuar() {
    return this.page.getByRole("button", { name: "Continuar", exact: true });
  }

  async pasoCuenta(email: string, clave: string, username?: string) {
    await this.page.locator("#field-email").fill(email);
    await this.page.locator("#field-password").fill(clave);
    if (username) await this.page.locator("#field-username").fill(username);
    await this.continuar().click();
  }

  /** Completa los pasos 2 a 5 con datos válidos y envía. */
  async completarResto(
    nombre: string,
    opciones: { consent: boolean; bio?: string },
  ) {
    await this.page.locator("#field-name").fill(nombre);
    await this.continuar().click();
    if (opciones.bio) await this.page.locator("#bio").fill(opciones.bio);
    await this.continuar().click();
    await this.page.locator(".level-card").first().click();
    await this.continuar().click();
    await this.page
      .getByRole("button", { name: "Testing", exact: true })
      .click();
    if (opciones.consent) await this.page.locator("#consent").check();
    await this.page.getByRole("button", { name: "Crear mi pasaporte" }).click();
  }

  async registrar(d: {
    email: string;
    clave: string;
    username?: string;
    nombre: string;
    consent: boolean;
  }) {
    await this.abrir();
    await this.pasoCuenta(d.email, d.clave, d.username);
    await this.completarResto(d.nombre, { consent: d.consent });
  }
}
