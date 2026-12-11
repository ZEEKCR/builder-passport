/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import {
  test as base,
  expect,
  type Browser,
  type BrowserContext,
  type Page,
} from "@playwright/test";
import { LoginPage, RegistroPage } from "../pages/auth-pages";
import { CLAVE, unico, usuario } from "./datos";

let ipCounter = 1;
/** IP ficticia distinta por contexto: el límite de intentos es por IP. */
export function ipFicticia(): string {
  ipCounter += 1;
  return `10.77.${Math.floor(ipCounter / 250)}.${(ipCounter % 250) + 1}`;
}

export type Sesion = { page: Page; context: BrowserContext };
export type Persona = Sesion & {
  email: string;
  username: string;
  name: string;
  clave: string;
};

async function abrir(browser: Browser, baseURL: string | undefined) {
  const context = await browser.newContext({
    baseURL,
    extraHTTPHeaders: { "x-forwarded-for": ipFicticia() },
  });
  const page = await context.newPage();
  page.on("dialog", (d) => d.accept()); // «¿Seguro que querés salir?»
  return { context, page };
}

type Fixtures = {
  /** Entra como una persona de la semilla (solo para lectura: admin, juez, equipos fijos). */
  sesionComo: (key: string) => Promise<Sesion>;
  /** Crea una persona NUEVA por la pantalla de registro y deja su sesión abierta. */
  nueva: (opciones?: {
    etiqueta?: string;
    consent?: boolean;
    buscando?: boolean;
  }) => Promise<Persona>;
  /** Contexto sin sesión con IP propia (para probar sin cookies). */
  anonimo: () => Promise<Sesion>;
};

export const test = base.extend<Fixtures>({
  context: async ({ browser }, provide, testInfo) => {
    const context = await browser.newContext({
      baseURL: testInfo.project.use.baseURL,
      extraHTTPHeaders: { "x-forwarded-for": ipFicticia() },
    });
    await provide(context);
    await context.close();
  },
  sesionComo: async ({ browser }, provide, testInfo) => {
    const abiertos: Sesion[] = [];
    await provide(async (key: string) => {
      const s = await abrir(browser, testInfo.project.use.baseURL);
      abiertos.push(s);
      await new LoginPage(s.page).entrar(usuario(key).email, CLAVE);
      await expect(s.page).not.toHaveURL(/\/(login|registro)/);
      return s;
    });
    await cerrar(abiertos, testInfo);
  },
  nueva: async ({ browser }, provide, testInfo) => {
    const abiertos: Sesion[] = [];
    await provide(async (opciones = {}) => {
      const s = await abrir(browser, testInfo.project.use.baseURL);
      abiertos.push(s);
      const id = unico(opciones.etiqueta ?? "p");
      await new RegistroPage(s.page).registrar({
        email: id.email,
        username: id.username,
        nombre: id.name,
        clave: CLAVE,
        consent: opciones.consent ?? true,
      });
      await expect(s.page).toHaveURL(/\/perfil/, { timeout: 60_000 });
      if (opciones.buscando) {
        await s.page.locator("#p-looking").check();
        await s.page
          .getByRole("button", { name: "Guardá los cambios" })
          .click();
        await expect(s.page.getByText("Perfil guardado.")).toBeVisible();
      }
      return { ...s, ...id, clave: CLAVE };
    });
    await cerrar(abiertos, testInfo);
  },
  anonimo: async ({ browser }, provide, testInfo) => {
    const abiertos: Sesion[] = [];
    await provide(async () => {
      const s = await abrir(browser, testInfo.project.use.baseURL);
      abiertos.push(s);
      return s;
    });
    await cerrar(abiertos, testInfo);
  },
});

async function cerrar(
  abiertos: Sesion[],
  testInfo: import("@playwright/test").TestInfo,
) {
  for (const [i, s] of abiertos.entries()) {
    for (const [j, p] of s.context.pages().entries()) {
      await p
        .screenshot({
          path: testInfo.outputPath(`sesion-${i + 1}-pagina-${j + 1}.png`),
          fullPage: true,
        })
        .catch(() => {});
    }
    await s.context.close();
  }
}

export { expect };
