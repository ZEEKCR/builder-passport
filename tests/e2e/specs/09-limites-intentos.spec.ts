/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { test, expect, ipFicticia } from "../fixtures/test";
import { RegistroPage } from "../pages/auth-pages";
import { capturar, repetir } from "../fixtures/acciones";
import { CLAVE, unico } from "../fixtures/datos";

/**
 * D1 ampliado · ¿el límite de intentos protege TODOS los formularios, o solo la API?
 * La app llama a auth.api.* directo desde las acciones del servidor (src/app/actions/auth.ts).
 * Método: se hace N veces la operación POR EL FORMULARIO desde una IP fija y después se llama a la
 * API de Better Auth desde esa misma IP. Si los envíos del formulario contaran para el límite, la
 * API respondería 429; si responde 200, el formulario no consume el límite (evidencia indirecta).
 * Cada «control» demuestra que el límite SÍ existe cuando se usa la API directa.
 */
const ORIGEN = { origin: "http://localhost:3000" };
const LIMITE = /Demasiados intentos/;

test.describe("Límite de intentos en todos los formularios (EXT-D1)", () => {
  test("EXT-D1-REG · Control: la API de registro bloquea el 6.º intento por minuto", async ({
    anonimo,
  }) => {
    const { context } = await anonimo();
    const codigos: number[] = [];
    for (let i = 0; i < 6; i++) {
      const id = unico("ctrlreg");
      codigos.push(
        (
          await context.request.post("/api/auth/sign-up/email", {
            data: { name: "QA", email: id.email, password: CLAVE },
            headers: ORIGEN,
          })
        ).status(),
      );
    }
    test.info().annotations.push({
      type: "observado",
      description: `códigos: ${codigos.join(",")}`,
    });
    expect(codigos.slice(0, 5).every((c) => c === 200)).toBe(true);
    expect(codigos[5]).toBe(429);
  });

  test("EXT-D1-REG · Formulario de registro: 6 registros desde la misma IP", async ({
    browser,
  }) => {
    test.setTimeout(300_000);
    const ip = ipFicticia();
    const avisos: string[] = [];
    for (let i = 0; i < 6; i++) {
      const ctx = await browser.newContext({
        baseURL: "http://localhost:3000",
        extraHTTPHeaders: { "x-forwarded-for": ip },
      });
      const page = await ctx.newPage();
      const id = unico("formreg");
      await new RegistroPage(page).registrar({
        ...id,
        nombre: id.name,
        clave: CLAVE,
        consent: true,
      });
      await expect(
        page.getByRole("button", { name: /Creando tu pasaporte/ }),
      ).toHaveCount(0, { timeout: 60_000 });
      await page.waitForLoadState("networkidle");
      avisos.push(
        new URL(page.url()).pathname === "/perfil"
          ? "ok"
          : (
              await page
                .locator(".alert, [role=alert], .error-text")
                .first()
                .innerText()
                .catch(() => "?")
            )
              .replace(/\s+/g, " ")
              .slice(0, 60),
      );
      await ctx.close();
    }
    const ctxApi = await browser.newContext({
      extraHTTPHeaders: { "x-forwarded-for": ip },
    });
    const id = unico("formregapi");
    const api = await ctxApi.request.post(
      "http://localhost:3000/api/auth/sign-up/email",
      {
        data: { name: "QA", email: id.email, password: CLAVE },
        headers: ORIGEN,
      },
    );
    await ctxApi.close();
    test.info().annotations.push({
      type: "observado",
      description: `formulario: ${avisos.join(" | ")} · API después de 6 envíos del formulario: HTTP ${api.status()}`,
    });
    const bloqueado =
      avisos.some((a) => LIMITE.test(a)) || api.status() === 429;
    expect(
      bloqueado,
      "el formulario de registro debería consumir/aplicar el límite de 5 por minuto",
    ).toBe(true);
  });

  test("EXT-D1-REC · Control: la API de recuperación bloquea el 4.º pedido por minuto", async ({
    anonimo,
  }) => {
    const { context } = await anonimo();
    const codigos: number[] = [];
    for (let i = 0; i < 4; i++)
      codigos.push(
        (
          await context.request.post("/api/auth/request-password-reset", {
            data: {
              email: "nadie.rec@zeek-qa.test",
              redirectTo: "http://localhost:3000/restablecer",
            },
            headers: ORIGEN,
          })
        ).status(),
      );
    test.info().annotations.push({
      type: "observado",
      description: `códigos: ${codigos.join(",")}`,
    });
    expect(codigos[3]).toBe(429);
  });

  test("EXT-D1-REC · Formulario de recuperación: 4 pedidos desde la misma IP", async ({
    browser,
  }) => {
    const ip = ipFicticia();
    const ctx = await browser.newContext({
      baseURL: "http://localhost:3000",
      extraHTTPHeaders: { "x-forwarded-for": ip },
    });
    const page = await ctx.newPage();
    const mensajes: string[] = [];
    for (let i = 0; i < 4; i++) {
      await page.goto("/recuperar");
      await page.locator("#rec-correo").fill("nadie.rec2@zeek-qa.test");
      await page.locator("main button[type=submit]").click();
      const msg = page
        .locator("main [role=status], main .alert, main [role=alert]")
        .first();
      await expect(msg).toBeVisible();
      mensajes.push((await msg.innerText()).replace(/\s+/g, " ").slice(0, 50));
    }
    const api = await ctx.request.post("/api/auth/request-password-reset", {
      data: {
        email: "nadie.rec3@zeek-qa.test",
        redirectTo: "http://localhost:3000/restablecer",
      },
      headers: ORIGEN,
    });
    test.info().annotations.push({
      type: "observado",
      description: `mensajes: ${[...new Set(mensajes)].join(" | ")} · API después de 4 envíos del formulario: HTTP ${api.status()}`,
    });
    await ctx.close();
    expect(
      api.status(),
      "después de 4 pedidos por el formulario, la API debería dar 429 (límite 3/min)",
    ).toBe(429);
  });

  test("EXT-D1-RES · Control: la API de restablecer bloquea tras el límite general (20/min)", async ({
    anonimo,
  }) => {
    const { context } = await anonimo();
    const codigos: number[] = [];
    for (let i = 0; i < 24; i++)
      codigos.push(
        (
          await context.request.post("/api/auth/reset-password", {
            data: { token: "tokenfalso", newPassword: "ClaveQA-2026" },
            headers: ORIGEN,
          })
        ).status(),
      );
    test.info().annotations.push({
      type: "observado",
      description: `códigos: ${codigos.join(",")}`,
    });
    expect(codigos).toContain(429);
  });

  test("EXT-D1-RES · Formulario de restablecer: 24 envíos con token falso desde la misma IP", async ({
    browser,
  }) => {
    test.setTimeout(240_000);
    const ip = ipFicticia();
    const ctx = await browser.newContext({
      baseURL: "http://localhost:3000",
      extraHTTPHeaders: { "x-forwarded-for": ip },
    });
    const page = await ctx.newPage();
    await page.goto("/restablecer/tokenfalso");
    await page.locator("#res-pass").fill("ClaveQA-2026");
    await page.locator("#res-pass2").fill("ClaveQA-2026");
    const accion = await capturar(page, () =>
      page.locator("main button[type=submit]").click(),
    );
    let limitados = 0;
    for (let i = 0; i < 24; i++) {
      const r = await repetir(ctx.request, accion);
      if (LIMITE.test(r.texto)) limitados += 1;
    }
    const api = await ctx.request.post("/api/auth/reset-password", {
      data: { token: "tokenfalso", newPassword: "ClaveQA-2026" },
      headers: ORIGEN,
    });
    test.info().annotations.push({
      type: "observado",
      description: `envíos del formulario con «Demasiados intentos»: ${limitados}/24 · API después: HTTP ${api.status()}`,
    });
    await ctx.close();
    expect(
      limitados > 0 || api.status() === 429,
      "el formulario de restablecer debería aplicar o consumir el límite",
    ).toBe(true);
  });
});
