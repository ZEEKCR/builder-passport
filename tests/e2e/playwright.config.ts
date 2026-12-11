/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { defineConfig, devices } from "@playwright/test";

/**
 * Pruebas E2E del Builder Passport.
 * - Corren contra la app LOCAL (PGlite con los datos fijos de test-data/).
 * - No crean cuentas ni escriben en el preview ni en producción: si
 *   BP_BASE_URL no es localhost, la corrida se detiene.
 */
const fase = process.env.BP_FASE_CIERRE
  ? "-cierre"
  : (process.env.BP_SUFIJO ?? "");
const baseURL = process.env.BP_BASE_URL ?? "http://localhost:3000";
if (!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(baseURL)) {
  throw new Error(
    `Solo se prueba en local. BP_BASE_URL=${baseURL} no es local.`,
  );
}

export default defineConfig({
  testDir: "./specs",
  fullyParallel: false,
  workers: 1, // la base PGlite es una sola y los casos comparten datos fijos
  retries: 0,
  timeout: 90_000,
  expect: { timeout: 15_000 },
  outputDir: `./resultados/test-results${fase}`,
  reporter: [
    ["list"],
    [
      "html",
      {
        outputFolder: `./resultados/playwright-report${fase}`,
        open: "never",
      },
    ],
    ["json", { outputFile: `./resultados/resultados${fase}.json` }],
  ],
  use: {
    baseURL,
    locale: "es-CR",
    timezoneId: "America/Costa_Rica",
    trace: "on",
    screenshot: "on",
    navigationTimeout: 60_000,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
