import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

import type { Database } from "@/lib/db";
import * as schema from "@/lib/db/schema";
import { authSecret, env, isProduction } from "@/lib/env";
import { sendMail } from "@/lib/mail";

export const authBasePath = "/api/auth";

type RateLimitEntry = {
  count: number;
  lastRequest: number;
  expiresAt: number;
};

type RateLimitStore = Map<string, RateLimitEntry>;

/**
 * En Next, el route handler de auth y las server actions pueden vivir en
 * bundles separados. Guardar el contador en `globalThis` hace que ambos
 * compartan el mismo rate limit por IP dentro del proceso.
 */
function sharedRateLimitStore(): RateLimitStore {
  const globalStore = globalThis as unknown as {
    __builderPassportRateLimit?: RateLimitStore;
  };
  return (globalStore.__builderPassportRateLimit ??= new Map());
}

function sharedRateLimitStorage() {
  return {
    async consume(key: string, rule: { window: number; max: number }) {
      const store = sharedRateLimitStore();
      const now = Date.now();
      for (const [entryKey, entry] of store) {
        if (now >= entry.expiresAt) store.delete(entryKey);
      }

      const windowMs = rule.window * 1000;
      const entry = store.get(key);
      if (!entry || now - entry.lastRequest >= windowMs) {
        store.set(key, {
          count: 1,
          lastRequest: now,
          expiresAt: now + windowMs,
        });
        return { allowed: true, retryAfter: null as number | null };
      }

      if (entry.count >= rule.max) {
        return {
          allowed: false,
          retryAfter: Math.max(
            1,
            Math.ceil((entry.lastRequest + windowMs - now) / 1000),
          ),
        };
      }

      entry.count += 1;
      entry.lastRequest = now;
      entry.expiresAt = now + windowMs;
      return { allowed: true, retryAfter: null as number | null };
    },
  };
}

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
      customStorage: sharedRateLimitStorage(),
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
