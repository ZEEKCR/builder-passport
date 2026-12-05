import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { createTeam } from "@/lib/teams/service";
import {
  eventIsOpen,
  getCurrentEvent,
  isPastClose,
} from "@/lib/events/service";
import { parseCloseAt } from "../../scripts/close-date";
import {
  createEvent,
  createTestDb,
  createUser,
  type TestDb,
} from "../helpers/db";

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

describe("cierre del evento sin fecha", () => {
  it("un evento abierto sin fecha de cierre sigue abierto", async () => {
    const event = await createEvent({ closeAt: null });

    expect(event.submissionsCloseAt).toBeNull();
    expect(eventIsOpen(event)).toBe(true);
    expect(isPastClose(event)).toBe(false);
  });

  it("un evento cerrado o por abrir no está abierto aunque no tenga fecha", async () => {
    const closed = await createEvent({ closeAt: null, status: "closed" });
    const upcoming = await createEvent({ closeAt: null, status: "upcoming" });

    expect(eventIsOpen(closed)).toBe(false);
    expect(eventIsOpen(upcoming)).toBe(false);
  });

  it("con fecha de cierre pasada el evento ya cerró", async () => {
    const event = await createEvent({ closeAt: new Date(Date.now() - 1000) });

    expect(eventIsOpen(event)).toBe(false);
    expect(isPastClose(event)).toBe(true);
  });

  it("se puede crear un equipo cuando el evento no tiene fecha de cierre", async () => {
    await createEvent({ closeAt: null });
    const user = await createUser();

    const team = await createTeam(user.id, {
      name: "Equipo sin fecha",
      description: "",
    });

    expect(team.name).toBe("Equipo sin fecha");
  });

  it("elige el evento con fecha de cierre antes que uno sin fecha", async () => {
    await createEvent({ closeAt: null });
    const withDate = await createEvent({
      closeAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    const current = await getCurrentEvent();
    expect(current?.id).toBe(withDate.id);
  });
});

describe("parseCloseAt", () => {
  it("vacío o `ninguna` significa sin fecha", () => {
    expect(parseCloseAt(undefined)).toBeNull();
    expect(parseCloseAt("")).toBeNull();
    expect(parseCloseAt("ninguna")).toBeNull();
  });

  it("una fecha sola cierra a las 23:59:59 de Costa Rica", () => {
    expect(parseCloseAt("2026-12-20")?.toISOString()).toBe(
      "2026-12-21T05:59:59.000Z",
    );
  });

  it("acepta una fecha ISO con zona horaria", () => {
    expect(parseCloseAt("2026-12-20T12:00:00-06:00")?.toISOString()).toBe(
      "2026-12-20T18:00:00.000Z",
    );
    expect(parseCloseAt("2026-12-20T18:00:00Z")?.toISOString()).toBe(
      "2026-12-20T18:00:00.000Z",
    );
  });

  it("rechaza una fecha ISO sin zona horaria", () => {
    expect(() => parseCloseAt("2026-12-20T23:59:59")).toThrow(/inválida/);
  });

  it("rechaza fechas inválidas", () => {
    expect(() => parseCloseAt("mañana")).toThrow(/inválida/);
  });
});
