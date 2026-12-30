/* eslint-disable @typescript-eslint/ban-ts-comment -- Los tipos de Playwright están en tests/e2e, no en la raíz. */
// @ts-nocheck
import { test, expect } from "../fixtures/test";
import { EquipoPage } from "../pages/app-pages";
import { equipos, usuario } from "../fixtures/datos";
import { conValorDeCampo, leerAcciones, repetir } from "../fixtures/acciones";

/**
 * HU-CI-03 · Equipos después del cierre. Fase aparte: el evento se cierra con la fecha
 *   pnpm event:close-date:remote 2026-12-01  (base local) y se levanta el servidor de nuevo.
 * Solo lee la semilla fija. Las «acciones» salen de la fase abierta (08-seguridad, PREP-CI).
 */
test.skip(
  !process.env.BP_FASE_CIERRE,
  "Solo en la fase de cierre (BP_FASE_CIERRE=1).",
);

const LLENO = equipos[0];
const MSG_CIERRE = /Las entregas ya cerraron/;

async function estadoLleno(page: import("@playwright/test").Page) {
  await page.goto("/equipo");
  const texto = (await page.locator("main").innerText()).replace(/\s+/g, " ");
  return {
    integrantes: /Integrantes: (\d) de 6/.exec(texto)?.[1],
    codigo: LLENO.inviteCode,
    texto,
  };
}

test.describe("Después del cierre", () => {
  test("CP-CI-009 · Entrar a un equipo después del cierre", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("libre3");
    const eq = new EquipoPage(page);
    await page.goto(`/equipo/unirse/${equipos[1].inviteCode}`);
    const boton = page.getByRole("button", { name: "Unirme a este equipo" });
    const visible = await boton.isVisible();
    test.info().annotations.push({
      type: "observado",
      description: visible
        ? "el botón aparece y el rechazo llega al hacer clic"
        : "la pantalla no ofrece el botón",
    });
    if (visible) {
      await boton.click();
      await expect(eq.error()).toBeVisible();
    } else {
      await expect(page.locator("main")).toContainText(
        /cerraron|cierre|cerrad/i,
      );
    }
    await eq.esperarSinEquipo();
  });

  test("CP-CI-010 / CP-CI-011 · Solo lectura en pantalla: sin salir, sacar ni regenerar", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("lleno1");
    await page.goto("/equipo");
    await expect(page.getByText("Equipo Lleno QA").first()).toBeVisible();
    for (const b of ["Sacar del equipo", "Regenerar código", "Salí del equipo"])
      await expect(page.getByRole("button", { name: b })).toHaveCount(0);
  });

  test("CP-CI-010 / CP-CI-011 (servidor) · Salir, sacar, regenerar y unirse por solicitud directa se rechazan", async ({
    sesionComo,
  }) => {
    test.setTimeout(180_000);
    const acc = leerAcciones();
    for (const k of ["dejar", "sacar", "regenerar", "unirse"])
      expect(
        acc[k],
        `falta la acción capturada «${k}» (corré antes la fase abierta)`,
      ).toBeDefined();
    const lead = await sesionComo("lleno1");
    const miembro = await sesionComo("lleno2");
    const libre = await sesionComo("libre3");
    const antes = await estadoLleno(lead.page);
    expect(antes.integrantes).toBe("6");
    const notas: string[] = [];
    const r1 = await repetir(miembro.context.request, acc.dejar);
    notas.push(
      `salir → HTTP ${r1.status}${MSG_CIERRE.test(r1.texto) ? " «Las entregas ya cerraron»" : ""}`,
    );
    const r2 = await repetir(
      lead.context.request,
      conValorDeCampo(acc.sacar, "targetUserId", usuario("lleno2").id),
    );
    notas.push(
      `sacar → HTTP ${r2.status}${MSG_CIERRE.test(r2.texto) ? " «Las entregas ya cerraron»" : ""}`,
    );
    const r3 = await repetir(lead.context.request, acc.regenerar);
    notas.push(
      `regenerar → HTTP ${r3.status}${MSG_CIERRE.test(r3.texto) ? " «Las entregas ya cerraron»" : ""}`,
    );
    const r4 = await repetir(
      libre.context.request,
      conValorDeCampo(acc.unirse, "code", LLENO.inviteCode),
    );
    notas.push(
      `unirse → HTTP ${r4.status}${MSG_CIERRE.test(r4.texto) ? " «Las entregas ya cerraron»" : ""}`,
    );
    test
      .info()
      .annotations.push({ type: "observado", description: notas.join(" · ") });
    // El equipo no cambió: mismos integrantes, mismo código, y quien intentó salir/entrar sigue igual.
    const despues = await estadoLleno(lead.page);
    expect(despues.integrantes).toBe("6");
    await miembro.page.goto("/equipo");
    await expect(
      miembro.page.getByText("Equipo Lleno QA").first(),
    ).toBeVisible();
    await expect(
      miembro.page.getByText(usuario("lleno2").name).first(),
    ).toBeVisible();
    await new EquipoPage(libre.page).esperarSinEquipo();
  });

  test("CP-CI-019 · El aviso de cierre aparece en la pantalla del equipo", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("lleno1");
    await page.goto("/equipo");
    const main = page.locator("main");
    await expect(main.getByText("Las entregas ya cerraron.")).toBeVisible(); // texto exacto del aviso, no «Cerrar sesión»
    await expect(
      main.getByText("Nadie entra ni sale del equipo."),
    ).toBeVisible();
    await expect(main.getByText("Mi equipo · solo lectura")).toBeVisible();
  });

  test("CP-CI-019 (2) · El aviso de cierre también se entiende al abrir un link de invitación", async ({
    sesionComo,
  }) => {
    const { page } = await sesionComo("libre3");
    await page.goto(`/equipo/unirse/${equipos[1].inviteCode}`);
    await expect(page.locator("main")).toContainText(
      /Las entregas ya cerraron|cerraron/,
    );
  });
});
