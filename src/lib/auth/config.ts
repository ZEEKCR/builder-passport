import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

import type { Database } from "@/lib/db";
import * as schema from "@/lib/db/schema";
import { authSecret, env, isProduction } from "@/lib/env";
import { sendMail } from "@/lib/mail";

export const authBasePath = "/api/auth";

type CreateAuthOptions = {
  /** En pruebas no hay contexto de Next, así que se desactiva el plugin. */
  nextCookies?: boolean;
  /** Las pruebas capturan el token en vez de enviar correo. */
  onResetPassword?: (input: {
    user: { email: string; name: string };
    token: string;
  }) => Promise<void>;
  /** Las pruebas desactivan el rate limit para no chocar entre casos. */
  rateLimit?: boolean;
};

export function createAuth(
  database: Database,
  options: CreateAuthOptions = {},
) {
  const useNextCookies = options.nextCookies ?? true;
  const googleProvider =
    env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET
      ? {
          google: {
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
          },
        }
      : undefined;

  return betterAuth({
    appName: "Builder Passport",
    baseURL: env.APP_URL,
    secret: authSecret,
    ...(googleProvider ? { socialProviders: googleProvider } : {}),
    database: drizzleAdapter(database, {
      provider: "pg",
      schema,
      usePlural: false,
      transaction: true,
    }),
    trustedOrigins: [env.APP_URL],
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
      requireEmailVerification: false,
      sendResetPassword: async ({ user, token }) => {
        if (options.onResetPassword) {
          await options.onResetPassword({
            user: { email: user.email, name: user.name },
            token,
          });
          return;
        }

        const link = `${env.APP_URL}/restablecer/${token}`;
        await sendMail({
          to: user.email,
          subject: "Restablecé tu contraseña de Builder Passport",
          text: [
            `Hola ${user.name},`,
            "",
            "Recibimos una solicitud para restablecer tu contraseña.",
            "El link vence en 1 hora y se puede usar una sola vez:",
            "",
            link,
            "",
            "Si no pediste este cambio, ignorá este mensaje.",
          ].join("\n"),
        });
      },
    },
    rateLimit: {
      enabled: options.rateLimit ?? true,
      window: 60,
      max: 20,
      customRules: {
        "/sign-in/email": { window: 60, max: 5 },
        "/sign-up/email": { window: 60, max: 5 },
        "/request-password-reset": { window: 60, max: 3 },
      },
    },
    user: {
      modelName: "users",
      additionalFields: {
        role: {
          type: "string",
          required: false,
          defaultValue: "participant",
          input: false,
        },
      },
    },
    session: {
      modelName: "sessions",
      expiresIn: 60 * 60 * 24 * 30,
      updateAge: 60 * 60 * 24,
    },
    account: {
      modelName: "accounts",
      accountLinking: {
        enabled: true,
        trustedProviders: ["google"],
      },
    },
    verification: {
      modelName: "verifications",
    },
    advanced: {
      database: {
        generateId: () => crypto.randomUUID(),
      },
      ...(isProduction
        ? {}
        : {
            // En local el link de recuperación se imprime en la consola.
            disableIPRateLimiting: false,
          }),
    },
    plugins: useNextCookies ? [nextCookies()] : [],
  });
}

export type Auth = ReturnType<typeof createAuth>;
