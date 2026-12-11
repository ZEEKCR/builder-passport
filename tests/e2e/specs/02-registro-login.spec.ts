/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { test, expect, ipFicticia } from "../fixtures/test";
import { LoginPage, RegistroPage } from "../pages/auth-pages";
import { CLAVE, unico, usuario } from "../fixtures/datos";

// HU-AU-01 Registro · HU-AU-02 Login · HU-AU-03 Recuperación
// Cada prueba crea sus propios correos (unico()): no dependen de otra ni de una base limpia.
test.describe("Registro", () => {
  test("CP-AU-001 · Registro válido con consentimiento crea cuenta y abre /perfil", async ({
    page,
  }) => {
    const id = unico("valido");
    await new RegistroPage(page).registrar({
      ...id,
      nombre: id.name,
      clave: CLAVE,
      consent: true,
    });
    await expect(page).toHaveURL(/\/perfil/, { timeout: 60_000 });
    await expect(page.getByText(`@${id.username}`).first()).toBeVisible();
    await expect(page.locator("#p-consent")).toBeChecked();
  });

  test("CP-AU-002 · Contraseña de 7 caracteres rechazada con mensaje y sin crear la cuenta", async ({
    page,
    anonimo,
  }) => {
    const id = unico("siete");
    const reg = new RegistroPage(page);
    await reg.abrir();
    await reg.pasoCuenta(id.email, "Abc1234");
    await expect(
      page.getByText("La contraseña debe tener al menos 8 caracteres."),
    ).toBeVisible();
    await expect(page.locator("#field-email")).toBeVisible(); // no avanzó del paso 1
    // Que no exista la cuenta: el inicio de sesión con ese correo falla.
    const { context } = await anonimo();
    const r = await context.request.post("/api/auth/sign-in/email", {
      data: { email: id.email, password: "Abc1234" },
      headers: { origin: "http://localhost:3000" },
    });
    expect(r.status()).toBe(401);
  });

  test("CP-AU-003 · Contraseña de exactamente 8 caracteres aceptada y sirve para entrar", async ({
    page,
    anonimo,
  }) => {
    const id = unico("ocho");
    await new RegistroPage(page).registrar({
      ...id,
      nombre: id.name,
      clave: "Qa-12345",
      consent: true,
    });
    await expect(page).toHaveURL(/\/perfil/, { timeout: 60_000 });
    const otro = await anonimo();
    await new LoginPage(otro.page).entrar(id.email, "Qa-12345");
    await expect(otro.page).toHaveURL(/\/perfil/);
  });

  test("CP-AU-005 · Correo duplicado rechazado sin crear cuenta", async ({
    page,
  }) => {
    await new RegistroPage(page).registrar({
      email: usuario("libre2").email,
      nombre: "Duplicado QA",
      clave: CLAVE,
      consent: true,
    });
    await expect(
      page.getByText(/Ya existe una cuenta con ese correo/),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/registro/);
  });

  test("CP-AU-006 · Registro sin marcar el consentimiento (se registra lo observado, PA-02)", async ({
    page,
    anonimo,
  }) => {
    const id = unico("sinconsent");
    await new RegistroPage(page).registrar({
      ...id,
      nombre: id.name,
      clave: CLAVE,
      consent: false,
    });
    // Se espera a que el envío termine de verdad (botón de «Creando tu pasaporte…» ya no está).
    await expect(
      page.getByRole("button", { name: /Creando tu pasaporte/ }),
    ).toHaveCount(0, { timeout: 60_000 });
    await page.waitForLoadState("networkidle");
    const ruta = new URL(page.url()).pathname;
    const aviso =
      ruta === "/registro"
        ? (
            await page
              .locator(".alert, [role=alert], .error-text")
              .first()
              .innerText()
              .catch(() => "")
          )
            .replace(/\s+/g, " ")
            .slice(0, 120)
        : "";
    // ¿Quedó cuenta? Se comprueba entrando con ella desde otro contexto.
    const otro = await anonimo();
    const r = await otro.context.request.post("/api/auth/sign-in/email", {
      data: { email: id.email, password: CLAVE },
      headers: { origin: "http://localhost:3000" },
    });
    let consent = "";
    if (ruta === "/perfil")
      consent = (await page.locator("#p-consent").isChecked())
        ? "marcado"
        : "sin marcar";
    test.info().annotations.push({
      type: "observado",
      description: `Termina en ${ruta}${aviso ? ` · aviso: ${aviso}` : ""} · cuenta creada: ${r.status() === 200 ? "sí" : "no"}${consent ? ` · consentimiento ${consent}` : ""}`,
    });
    // PA-02 sigue abierta: el criterio no está definido, así que solo se exige un resultado coherente:
    // si entró a /perfil la casilla no puede quedar marcada; si no, no debe haber cuenta a medias.
    if (ruta === "/perfil")
      await expect(page.locator("#p-consent")).not.toBeChecked();
    else
      expect(
        r.status(),
        "se quedó en /registro: no debería existir cuenta",
      ).not.toBe(200);
  });
});

test.describe("Login y sesión", () => {
  test("CP-AU-008 / CP-AU-011 · Login válido, logout, y la cookie vieja ya no sirve", async ({
    page,
    browser,
  }) => {
    const login = new LoginPage(page);
    await login.entrar(usuario("libre2").email, CLAVE);
    await expect(page).toHaveURL(/\/perfil/);
    const vieja = await page.context().cookies();
    await login.salir();
    await page.goto("/perfil");
    await expect(page).toHaveURL(/\/login\?next=/);
    // Se reenvía la cookie anterior desde otro navegador: el servidor debe rechazarla.
    const ctx = await browser.newContext({
      baseURL: "http://localhost:3000",
      extraHTTPHeaders: { "x-forwarded-for": ipFicticia() },
    });
    await ctx.addCookies(vieja);
    const p = await ctx.newPage();
    await p.goto("/perfil");
    await expect(p).toHaveURL(/\/login\?next=/);
    await ctx.close();
  });

  test("CP-AU-009 · Login con contraseña incorrecta", async ({ page }) => {
    const login = new LoginPage(page);
    await login.abrir();
    await login.enviar(usuario("libre2").email, "ClaveMala-999");
    await expect(
      page.getByText("Correo o contraseña incorrectos."),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test("CP-AU-010 · Límite de intentos en la API de Better Auth: el 6.º en 60 s da 429 y luego entra", async ({
    playwright,
  }) => {
    test.setTimeout(180_000);
    const api = await playwright.request.newContext({
      baseURL: "http://localhost:3000",
      extraHTTPHeaders: {
        "x-forwarded-for": ipFicticia(),
        origin: "http://localhost:3000",
      },
    });
    const intento = (password: string) =>
      api.post("/api/auth/sign-in/email", {
        data: { email: usuario("cinco4").email, password },
      });
    const codigos: number[] = [];
    for (let i = 1; i <= 6; i++)
      codigos.push((await intento(`ClaveMala-${i}`)).status());
    test.info().annotations.push({
      type: "observado",
      description: `códigos: ${codigos.join(",")}`,
    });
    expect(codigos.slice(0, 5).every((c) => c === 401)).toBe(true);
    expect(codigos[5]).toBe(429);
    await new Promise((r) => setTimeout(r, 62_000));
    expect((await intento(CLAVE)).status()).toBe(200);
    await api.dispose();
  });

  test("CP-AU-033 · Límite de intentos desde el formulario de /login (6.º intento bloqueado)", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      extraHTTPHeaders: { "x-forwarded-for": ipFicticia() },
    });
    const page = await context.newPage();
    const login = new LoginPage(page);
    await login.abrir();
    for (let i = 1; i <= 5; i++) {
      await login.enviar(usuario("libre8").email, `ClaveMala-${i}`);
      await expect(
        page.getByText(/Correo o contraseña incorrectos|Demasiados intentos/),
      ).toBeVisible();
    }
    await login.enviar(usuario("libre8").email, "ClaveMala-6");
    await page.waitForTimeout(3000);
    await page.screenshot({
      path: test.info().outputPath("sexto-intento.png"),
    });
    await expect(
      page.getByText(
        "Demasiados intentos. Esperá un minuto y volvé a intentar.",
      ),
    ).toBeVisible({ timeout: 5000 });
    await context.close();
  });

  test("CP-AU-035 · Recuperar contraseña no revela si el correo tiene cuenta", async ({
    page,
  }) => {
    const pedir = async (correo: string) => {
      await page.goto("/recuperar");
      await page.locator("#rec-correo").fill(correo);
      await page.locator("main button[type=submit]").click();
      const msg = page
        .locator("main [role=status], main .alert, main [role=alert]")
        .first();
      await expect(msg).toBeVisible();
      return (await msg.innerText()).trim();
    };
    const existe = await pedir(usuario("libre3").email);
    const noExiste = await pedir("nadie.existe@zeek-qa.test");
    expect(noExiste).toBe(existe);
  });
});
