import * as Sentry from "@sentry/nextjs";

import { env } from "@/lib/env";

/**
 * Sentry solo se activa cuando SENTRY_DSN está configurado (#8).
 * No se suben source maps: alcanza con los reportes de errores del plan gratis.
 */
export async function register() {
  if (!env.SENTRY_DSN) return;

  if (process.env.NEXT_RUNTIME === "nodejs") {
    Sentry.init({
      dsn: env.SENTRY_DSN,
      environment:
        process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "development",
      tracesSampleRate: 0.1,
    });
  }
}

export const onRequestError = Sentry.captureRequestError;
