import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { acceptInvitationAction } from "@/app/invitacion/[token]/actions";
import { idleState } from "@/lib/forms";
import { createTestDb, type TestDb } from "../helpers/db";

let test: TestDb;

beforeAll(async () => {
  test = await createTestDb();
});

afterAll(async () => {
  await test.close();
});

beforeEach(async () => {
  await test.reset();
});

function form(values: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

describe("aceptar invitación: el formulario no pierde el nombre", () => {
  it("si las contraseñas no coinciden devuelve el nombre, no las contraseñas", async () => {
    const state = await acceptInvitationAction(
      idleState,
      form({
        token: "cualquiera",
        name: "  Ana Juez ",
        password: "una-clave-1",
        confirmation: "otra-clave-1",
      }),
    );

    expect(state).toEqual({
      status: "error",
      message: "Las contraseñas no coinciden.",
      values: { name: "Ana Juez" },
    });
  });

  it("si el servicio rechaza la invitación también devuelve el nombre", async () => {
    const state = await acceptInvitationAction(
      idleState,
      form({
        token: "no-existe",
        name: "Ana Juez",
        password: "una-clave-1",
        confirmation: "una-clave-1",
      }),
    );

    expect(state).toMatchObject({
      status: "error",
      message: "La invitación no existe.",
      values: { name: "Ana Juez" },
    });
  });
});
