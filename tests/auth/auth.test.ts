import { eq } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { createAuth } from "@/lib/auth/config";
import { db } from "@/lib/db";
import { accounts, users } from "@/lib/db/schema";
import { createTestDb, type TestDb } from "../helpers/db";

let test: TestDb;
let auth: ReturnType<typeof createAuth>;
let resetToken: string | null = null;

const EMAIL = "builder@example.com";
const PASSWORD = "password-123";

beforeAll(async () => {
  test = await createTestDb();
  auth = createAuth(test.db, {
    nextCookies: false,
    rateLimit: false,
    onResetPassword: async ({ token }) => {
      resetToken = token;
    },
  });
});

afterAll(async () => {
  await test.close();
});

beforeEach(async () => {
  await test.reset();
  resetToken = null;
});

async function signUp(email = EMAIL, password = PASSWORD) {
  return auth.api.signUpEmail({
    body: { name: "Builder Test", email, password },
  });
}

describe("registro con Better Auth", () => {
  it("crea el usuario con rol participant y su cuenta con contraseña", async () => {
    const result = await signUp();

    expect(result.user.email).toBe(EMAIL);

    const [row] = await db.select().from(users).where(eq(users.email, EMAIL));
    expect(row.role).toBe("participant");

    const [account] = await db
      .select()
      .from(accounts)
      .where(eq(accounts.userId, result.user.id));
    expect(account.providerId).toBe("credential");
    expect(account.password).toBeTruthy();
    expect(account.password).not.toBe(PASSWORD);
  });

  it("exige una contraseña de al menos 8 caracteres", async () => {
    await expect(signUp(EMAIL, "corta1")).rejects.toBeTruthy();

    const rows = await db.select().from(users);
    expect(rows).toHaveLength(0);
  });

  it("no permite dos cuentas con el mismo correo", async () => {
    await signUp();
    await expect(signUp()).rejects.toBeTruthy();
  });
});

describe("login", () => {
  it("rechaza una contraseña incorrecta", async () => {
    await signUp();

    await expect(
      auth.api.signInEmail({
        body: { email: EMAIL, password: "otra-clave-larga" },
      }),
    ).rejects.toBeTruthy();
  });

  it("acepta las credenciales correctas", async () => {
    await signUp();

    const result = await auth.api.signInEmail({
      body: { email: EMAIL, password: PASSWORD },
    });

    expect(result.user.email).toBe(EMAIL);
    expect(result.token).toBeTruthy();
  });
});

describe("recuperar contraseña", () => {
  it("genera un token, permite cambiarla y entrar con la nueva", async () => {
    await signUp();

    await auth.api.requestPasswordReset({
      body: { email: EMAIL, redirectTo: "http://localhost:3000/restablecer" },
    });

    expect(resetToken).toBeTruthy();

    await auth.api.resetPassword({
      body: { token: resetToken!, newPassword: "nueva-clave-456" },
    });

    const login = await auth.api.signInEmail({
      body: { email: EMAIL, password: "nueva-clave-456" },
    });
    expect(login.user.email).toBe(EMAIL);

    await expect(
      auth.api.signInEmail({ body: { email: EMAIL, password: PASSWORD } }),
    ).rejects.toBeTruthy();
  });

  it("no revela si el correo existe", async () => {
    await expect(
      auth.api.requestPasswordReset({
        body: { email: "nadie@example.com" },
      }),
    ).resolves.toBeTruthy();
  });
});
