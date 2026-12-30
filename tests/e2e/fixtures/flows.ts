/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { expect, type Page } from "@playwright/test";
import { EquipoPage } from "../pages/app-pages";
import { unico } from "./datos";
import type { Persona } from "./test";

type Nueva = (o?: {
  etiqueta?: string;
  consent?: boolean;
  buscando?: boolean;
}) => Promise<Persona>;

/** Crea un equipo NUEVO con su lead y `total - 1` miembros nuevos (cada prueba arma el suyo). */
export async function armarEquipo(
  nueva: Nueva,
  total: number,
  etiqueta = "eq",
) {
  const lead = await nueva({ etiqueta: `${etiqueta}lead` });
  const nombre = `Equipo ${unico(etiqueta).username}`;
  const eq = new EquipoPage(lead.page);
  await eq.crear(nombre, "Equipo creado por la prueba");
  const codigo = (await eq.codigo().innerText()).trim();
  const miembros: Persona[] = [];
  for (let i = 1; i < total; i++) {
    const m = await nueva({ etiqueta: `${etiqueta}m${i}` });
    await new EquipoPage(m.page).unirseConCodigo(codigo);
    await expect(m.page.getByText(nombre).first()).toBeVisible();
    miembros.push(m);
  }
  return { lead, miembros, codigo, nombre };
}

/** Busca el id interno de una persona desde el panel de admin (para pruebas de solicitudes directas). */
export async function idDe(
  adminPage: Page,
  persona: { email: string; name: string },
) {
  await adminPage.goto("/admin/participantes");
  await adminPage.locator("#buscar-participante").fill(persona.email);
  await adminPage.getByRole("button", { name: "Buscar" }).click();
  await adminPage
    .getByRole("link", { name: new RegExp(persona.name) })
    .first()
    .click();
  await adminPage.waitForURL(/\/admin\/participantes\/[^/]+$/);
  return adminPage.url().split("/").pop()!;
}
