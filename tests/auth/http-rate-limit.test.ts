import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { parseSetCookie, postAuthEndpoint } from "@/lib/auth/http";
import { createAuth } from "@/lib/auth/config";
import { createTestDb, type TestDb } from "../helpers/db";

const BASE_URL = "http://localhost:3000";
const PASSWORD = "password-123";

let test: TestDb;
let auth: ReturnType<typeof createAuth>;
let ipCounter = 0;

function nextIp() {
  ipCounter += 1;
  return `10.${Math.floor(ipCounter / 250)}.${ipCounter % 250}.7`;
}

beforeAll(async () => {
  test = await createTestDb();
  auth = createAuth(test.db, {
    nextCookies: false,
    rateLimit: true,
    onResetPassword: async () => undefined,
  });
});

afterAll(async () => {
  await test.close();
});

describe("acciones de auth pasan por el rate limit HTTP", () => {
  it("el formulario de registro se bloquea en el 6.º intento por minuto", async () => {
    const ip = nextIp();
    const headers = new Headers({ "x-forwarded-for": ip });
    for (let i = 0; i < 5; i += 1) {
      const result = await postAuthEndpoint(
        auth,
        BASE_URL,
        "/sign-up/email",
        {
          name: `Persona ${i}`,
          email: `registro-${ip.replaceAll(".", "-")}-${i}@example.com`,
          password: PASSWORD,
        },
        headers,
      );
      expect(result.ok).toBe(true);
    }
    const blocked = await postAuthEndpoint(
      auth,
      BASE_URL,
      "/sign-up/email",
      {
        name: "Persona 6",
        email: `registro-${ip.replaceAll(".", "-")}-6@example.com`,
        password: PASSWORD,
      },
      headers,
    );
    expect(blocked.ok).toBe(false);
    if (!blocked.ok) expect(blocked.error.status).toBe(429);
  });

  it("el formulario de login se bloquea en el 6.º intento por minuto", async () => {
    const email = `login-${ipCounter}@example.com`;
    await postAuthEndpoint(
      auth,
      BASE_URL,
      "/sign-up/email",
      { name: "Persona Login", email, password: PASSWORD },
      new Headers({ "x-forwarded-for": nextIp() }),
    );

    const headers = new Headers({ "x-forwarded-for": nextIp() });
    for (let i = 0; i < 5; i += 1) {
      const result = await postAuthEndpoint(
        auth,
        BASE_URL,
        "/sign-in/email",
        { email, password: `MalaClave-${i}` },
        headers,
      );
      expect(result.ok).toBe(false);
      if (!result.ok) expect(result.error.status).toBe(401);
    }
    const blocked = await postAuthEndpoint(
      auth,
      BASE_URL,
      "/sign-in/email",
      { email, password: PASSWORD },
      headers,
    );
    expect(blocked.ok).toBe(false);
    if (!blocked.ok) expect(blocked.error.status).toBe(429);
  });

  it("el formulario de recuperación se bloquea en el 4.º pedido por minuto", async () => {
    const headers = new Headers({ "x-forwarded-for": nextIp() });
    for (let i = 0; i < 3; i += 1) {
      const result = await postAuthEndpoint(
        auth,
        BASE_URL,
        "/request-password-reset",
        {
          email: `recuperar-${ipCounter}@example.com`,
          redirectTo: `${BASE_URL}/restablecer`,
        },
        headers,
      );
      expect(result.ok).toBe(true);
    }
    const blocked = await postAuthEndpoint(
      auth,
      BASE_URL,
      "/request-password-reset",
      {
        email: `recuperar-${ipCounter}@example.com`,
        redirectTo: `${BASE_URL}/restablecer`,
      },
      headers,
    );
    expect(blocked.ok).toBe(false);
    if (!blocked.ok) expect(blocked.error.status).toBe(429);
  });

  it("devuelve el código de correo duplicado para mostrarlo junto al campo", async () => {
    const email = `duplicado-${ipCounter}@example.com`;
    const first = await postAuthEndpoint(
      auth,
      BASE_URL,
      "/sign-up/email",
      { name: "Persona Duplicada", email, password: PASSWORD },
      new Headers({ "x-forwarded-for": nextIp() }),
    );
    expect(first.ok).toBe(true);

    const second = await postAuthEndpoint(
      auth,
      BASE_URL,
      "/sign-up/email",
      { name: "Persona Duplicada", email, password: PASSWORD },
      new Headers({ "x-forwarded-for": nextIp() }),
    );
    expect(second.ok).toBe(false);
    if (!second.ok) {
      expect(second.error.code).toBe("USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL");
    }
  });

  it("dos instancias de auth comparten el límite (bundles separados)", async () => {
    const anotherAuth = createAuth(test.db, {
      nextCookies: false,
      rateLimit: true,
      onResetPassword: async () => undefined,
    });
    const headers = new Headers({ "x-forwarded-for": nextIp() });
    for (let i = 0; i < 3; i += 1) {
      const result = await postAuthEndpoint(
        auth,
        BASE_URL,
        "/request-password-reset",
        {
          email: `separado-${ipCounter}@example.com`,
          redirectTo: `${BASE_URL}/restablecer`,
        },
        headers,
      );
      expect(result.ok).toBe(true);
    }
    const blocked = await postAuthEndpoint(
      anotherAuth,
      BASE_URL,
      "/request-password-reset",
      {
        email: `separado-${ipCounter}@example.com`,
        redirectTo: `${BASE_URL}/restablecer`,
      },
      headers,
    );
    expect(blocked.ok).toBe(false);
    if (!blocked.ok) expect(blocked.error.status).toBe(429);
  });

  it("parsea las cookies de sesión que devuelve Better Auth", () => {
    const cookie = parseSetCookie(
      "better-auth.session_token=abc%2Bdef%3D; Max-Age=2592000; Path=/; HttpOnly; SameSite=Lax",
    );
    expect(cookie).toEqual({
      name: "better-auth.session_token",
      value: "abc%2Bdef%3D",
      options: {
        maxAge: 2592000,
        path: "/",
        httpOnly: true,
        sameSite: "lax",
      },
    });
  });

  it("el formulario de restablecer pasa por el límite general de 20 por minuto", async () => {
    const headers = new Headers({ "x-forwarded-for": nextIp() });
    for (let i = 0; i < 20; i += 1) {
      const result = await postAuthEndpoint(
        auth,
        BASE_URL,
        "/reset-password",
        { token: "token-falso", newPassword: PASSWORD },
        headers,
      );
      expect(result.ok).toBe(false);
      if (!result.ok) expect(result.error.status).not.toBe(429);
    }
    const blocked = await postAuthEndpoint(
      auth,
      BASE_URL,
      "/reset-password",
      { token: "token-falso", newPassword: PASSWORD },
      headers,
    );
    expect(blocked.ok).toBe(false);
    if (!blocked.ok) expect(blocked.error.status).toBe(429);
  });
});
