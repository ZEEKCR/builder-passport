import { z } from "zod";

/**
 * Variables de entorno del proyecto (ver docs/PLAN.md).
 * Nunca se escriben valores reales en el código.
 */
const envSchema = z.object({
  DATABASE_URL: z
    .string()
    .min(1)
    .startsWith("postgres", "DATABASE_URL debe ser una URL de Postgres")
    .optional(),
  BETTER_AUTH_SECRET: z.string().min(32).optional(),
  GOOGLE_CLIENT_ID: z.string().min(1).optional(),
  GOOGLE_CLIENT_SECRET: z.string().min(1).optional(),
  APP_URL: z.url().default("http://localhost:3000"),
  RESEND_API_KEY: z.string().min(1).optional(),
  MAIL_FROM: z.string().min(1).optional(),
  BLOB_READ_WRITE_TOKEN: z.string().min(1).optional(),
  SENTRY_DSN: z.url().optional(),
  SEED_ADMIN_EMAIL: z.email().optional(),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
});

export type Env = z.infer<typeof envSchema>;

function loadEnv(): Env {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
      .join("; ");
    throw new Error(`Variables de entorno inválidas: ${details}`);
  }

  const value = parsed.data;

  // En producción el secreto de Better Auth es obligatorio.
  if (value.NODE_ENV === "production" && !value.BETTER_AUTH_SECRET) {
    throw new Error("BETTER_AUTH_SECRET es obligatorio en producción");
  }

  return value;
}

export const env = loadEnv();

/**
 * Secreto de desarrollo. En producción `env.BETTER_AUTH_SECRET` es obligatorio,
 * así que este valor nunca se usa fuera de local o pruebas.
 */
export const authSecret =
  env.BETTER_AUTH_SECRET ?? "builder-passport-dev-secret-solo-local-0000";

export const isProduction = env.NODE_ENV === "production";
