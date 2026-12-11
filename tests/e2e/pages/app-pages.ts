/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { expect, type Page } from "@playwright/test";

/** Page object de /perfil. */
export class PerfilPage {
  constructor(private readonly page: Page) {}
  async abrir() {
    await this.page.goto("/perfil");
  }
  /** Quita la validación del navegador para que la regla la juzgue el servidor. */
  async sinValidacionNavegador() {
    await this.page.evaluate(() => {
      const f = document.getElementById(
        "perfil-datos",
      ) as HTMLFormElement | null;
      f?.setAttribute("novalidate", "");
      document.getElementById("p-bio")?.removeAttribute("maxlength");
    });
  }
  async guardar() {
    await this.page.getByRole("button", { name: "Guardá los cambios" }).click();
  }
  mensaje() {
    return this.page
      .getByText(/Perfil guardado\.|Revisá los campos marcados\./)
      .first();
  }
}

/** Page object de /equipo y /equipo/unirse/[codigo]. */
export class EquipoPage {
  constructor(private readonly page: Page) {}
  async abrir() {
    await this.page.goto("/equipo");
  }
  async crear(nombre: string, descripcion = "") {
    await this.abrir();
    await this.page.locator("#t-nombre").fill(nombre);
    if (descripcion) await this.page.locator("#t-desc").fill(descripcion);
    await this.page.getByRole("button", { name: "Crear equipo" }).click();
    await expect(this.page.getByText("Integrantes: 1 de 6")).toBeVisible();
  }
  async unirseConCodigo(codigo: string) {
    await this.abrir();
    await this.page.locator("#t-code").fill(codigo);
    await this.page
      .getByRole("button", { name: "Unirme", exact: true })
      .click();
    await this.esperarResultado();
  }
  /** Espera a que el envío termine: o aparece el equipo, o un error (para no navegar a mitad del envío). */
  private async esperarResultado() {
    await this.page
      .getByText(/Integrantes: \d de 6/)
      .or(this.error())
      .first()
      .waitFor({ timeout: 15_000 })
      .catch(() => {});
  }
  async unirseConLink(codigo: string) {
    await this.page.goto(`/equipo/unirse/${codigo}`);
    await this.page
      .getByRole("button", { name: "Unirme a este equipo" })
      .click();
    await this.page
      .waitForURL(/\/equipo$/, { timeout: 15_000 })
      .catch(() => {});
    await this.esperarResultado();
  }
  codigo() {
    return this.page.getByText(/^[A-HJ-NP-Z2-9]{8}$/).first();
  }
  error() {
    return this.page.locator("main .error-text, main [role=alert]").first();
  }
  async salir() {
    await this.abrir();
    await this.page.getByRole("button", { name: "Salí del equipo" }).click();
    await expect(
      this.page.getByText("Todavía no estás en un equipo"),
    ).toBeVisible(); // el envío terminó
  }
  async sacar(nombre: string) {
    const fila = this.page
      .locator("li, tr, .member, div")
      .filter({ hasText: nombre })
      .filter({
        has: this.page.getByRole("button", { name: "Sacar del equipo" }),
      })
      .last();
    await fila.getByRole("button", { name: "Sacar del equipo" }).click();
  }
  async esperarSinEquipo() {
    await this.abrir();
    await expect(
      this.page.getByText("Todavía no estás en un equipo"),
    ).toBeVisible();
  }
}
