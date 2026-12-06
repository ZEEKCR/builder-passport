import { eq } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import {
  AdminError,
  createPasswordResetLink,
  generateResetToken,
  getAdminTotals,
  getParticipant,
  listParticipants,
  updateParticipantBasics,
} from "@/lib/admin/service";
import {
  parseConsentFilter,
  validateParticipantBasics,
} from "@/lib/admin/validation";
import { createAuth } from "@/lib/auth/config";
import { db } from "@/lib/db";
import {
  consents,
  profiles,
  teamMembers,
  teams,
  users,
  verifications,
} from "@/lib/db/schema";
import { env } from "@/lib/env";
import {
  createEvent,
  createTestDb,
  createUser,
  type TestDb,
} from "../helpers/db";

// Datos de prueba inventados, no son claves reales.
const VIEJA = "vieja-1234";
const NUEVA = "nueva-1234";
const OTRA = "otra-12345";

let test: TestDb;
let auth: ReturnType<typeof createAuth>;

beforeAll(async () => {
  test = await createTestDb();
  auth = createAuth(test.db, { nextCookies: false, rateLimit: false });
});

afterAll(async () => {
  await test.close();
});

beforeEach(async () => {
  await test.reset();
});

async function participant(
  name: string,
  email: string,
  username: string,
  consent = false,
) {
  const user = await createUser({ name, email });
  await db.insert(profiles).values({ userId: user.id, username });
  await db.insert(consents).values({
    userId: user.id,
    type: "share_with_sponsors",
    accepted: consent,
    acceptedAt: consent ? new Date() : null,
  });
  return user;
}

async function team(eventId: string, name: string, memberIds: string[]) {
  const [created] = await db
    .insert(teams)
    .values({
      eventId,
      name,
      inviteCode: generateResetToken(8).toUpperCase(),
      createdBy: memberIds[0],
    })
    .returning();
  for (const [index, userId] of memberIds.entries()) {
    await db.insert(teamMembers).values({
      teamId: created.id,
      userId,
      role: index === 0 ? "lead" : "member",
    });
  }
  return created;
}

describe("totales del admin", () => {
  it("cuenta participantes, equipos activos del evento y jueces", async () => {
    const event = await createEvent();
    const other = await createEvent();
    const ana = await participant("Ana", "ana@example.com", "ana");
    const beto = await participant("Beto", "beto@example.com", "beto");
    await participant("Caro", "caro@example.com", "caro");
    await createUser({ role: "judge" });
    await createUser({ role: "judge" });
    await createUser({ role: "admin" });

    await team(event.id, "Activo", [ana.id]);
    const archived = await team(event.id, "Archivado", [beto.id]);
    await db
      .update(teams)
      .set({ archivedAt: new Date() })
      .where(eq(teams.id, archived.id));
    await team(other.id, "Otro evento", [
      (await participant("Dani", "dani@example.com", "dani")).id,
    ]);

    const totals = await getAdminTotals(event.id);

    expect(totals).toEqual({
      participants: 4,
      teams: 1,
      submittedProjects: null,
      judges: 2,
    });
  });

  it("sin evento devuelve 0 equipos y proyectos pendientes", async () => {
    expect(await getAdminTotals(null)).toEqual({
      participants: 0,
      teams: 0,
      submittedProjects: null,
      judges: 0,
    });
  });
});

describe("lista de participantes", () => {
  it("muestra nombre, correo, equipo y consentimiento, sin jueces ni admins", async () => {
    const event = await createEvent();
    const ana = await participant("Ana Mora", "ana@example.com", "ana", true);
    await participant("Beto Solís", "beto@example.com", "beto");
    await createUser({ name: "Jueza", role: "judge" });
    await createUser({ name: "Admin", role: "admin" });
    await team(event.id, "Las Builders", [ana.id]);

    const rows = await listParticipants(event.id);

    expect(rows).toEqual([
      {
        id: ana.id,
        name: "Ana Mora",
        email: "ana@example.com",
        username: "ana",
        teamName: "Las Builders",
        consent: true,
      },
      expect.objectContaining({
        name: "Beto Solís",
        teamName: null,
        consent: false,
      }),
    ]);
  });

  it("busca por nombre, correo, username o equipo sin importar mayúsculas", async () => {
    const event = await createEvent();
    const ana = await participant("Ana Mora", "ana@zeek.cr", "anita");
    await participant("Beto Solís", "beto@example.com", "beto");
    await team(event.id, "Las Builders", [ana.id]);

    for (const query of ["MORA", "zeek.cr", "anit", "builders"]) {
      const rows = await listParticipants(event.id, { query });
      expect(
        rows.map((row) => row.name),
        query,
      ).toEqual(["Ana Mora"]);
    }
    expect(await listParticipants(event.id, { query: "nadie" })).toEqual([]);
  });

  it("trata % y _ como texto, no como comodines", async () => {
    const event = await createEvent();
    await participant("Ana", "ana@example.com", "ana");

    expect(await listParticipants(event.id, { query: "%" })).toEqual([]);
    expect(await listParticipants(event.id, { query: "_" })).toEqual([]);
  });

  it("filtra por consentimiento", async () => {
    const event = await createEvent();
    await participant("Con", "con@example.com", "con", true);
    await participant("Sin", "sin@example.com", "sin", false);

    const names = async (consent: "todos" | "si" | "no") =>
      (await listParticipants(event.id, { consent })).map((row) => row.name);

    expect(await names("si")).toEqual(["Con"]);
    expect(await names("no")).toEqual(["Sin"]);
    expect(await names("todos")).toEqual(["Con", "Sin"]);
  });

  it("no muestra el equipo de otro evento ni uno archivado, y no duplica personas", async () => {
    const event = await createEvent();
    const other = await createEvent();
    const ana = await participant("Ana", "ana@example.com", "ana");
    await team(other.id, "Del otro evento", [ana.id]);
    await team(event.id, "Del evento actual", [ana.id]);

    const rows = await listParticipants(event.id);

    expect(rows).toHaveLength(1);
    expect(rows[0].teamName).toBe("Del evento actual");
  });
});

describe("editar datos básicos", () => {
  const valid = {
    name: "Ana María Mora",
    email: "ANA.MARIA@example.com",
    username: "ana_maria",
    city: "Heredia",
    organization: "UNA",
  };

  it("actualiza nombre, correo, username, ciudad y organización", async () => {
    const event = await createEvent();
    const ana = await participant("Ana", "ana@example.com", "ana", true);

    const parsed = validateParticipantBasics(valid);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    await updateParticipantBasics(ana.id, parsed.data);

    const detail = await getParticipant(event.id, ana.id);
    expect(detail).toMatchObject({
      name: "Ana María Mora",
      email: "ana.maria@example.com",
      username: "ana_maria",
      city: "Heredia",
      organization: "UNA",
      consent: true,
    });
  });

  it("deja ciudad y organización en null si vienen vacías", async () => {
    const ana = await participant("Ana", "ana@example.com", "ana");
    await updateParticipantBasics(ana.id, {
      ...valid,
      email: "ana@example.com",
      city: " ",
      organization: "",
    });

    const [profile] = await db
      .select()
      .from(profiles)
      .where(eq(profiles.userId, ana.id));
    expect(profile.city).toBeNull();
    expect(profile.organization).toBeNull();
  });

  it("rechaza un correo que ya usa otra cuenta", async () => {
    const ana = await participant("Ana", "ana@example.com", "ana");
    await participant("Beto", "beto@example.com", "beto");

    await expect(
      updateParticipantBasics(ana.id, { ...valid, email: "BETO@example.com" }),
    ).rejects.toMatchObject({ code: "email_taken", field: "email" });
  });

  it("rechaza un username que ya usa otra persona", async () => {
    const ana = await participant("Ana", "ana@example.com", "ana");
    await participant("Beto", "beto@example.com", "beto");

    await expect(
      updateParticipantBasics(ana.id, {
        ...valid,
        email: "ana@example.com",
        username: "BETO",
      }),
    ).rejects.toMatchObject({ code: "username_taken", field: "username" });
  });

  it("permite guardar sin cambiar el correo ni el username propios", async () => {
    const ana = await participant("Ana", "ana@example.com", "ana");

    await expect(
      updateParticipantBasics(ana.id, {
        ...valid,
        email: "ana@example.com",
        username: "ana",
      }),
    ).resolves.toBeUndefined();
  });

  it("no edita jueces, admins ni cuentas que no existen", async () => {
    const judge = await createUser({ role: "judge" });
    const admin = await createUser({ role: "admin" });

    for (const id of [judge.id, admin.id, "no-existe"]) {
      await expect(updateParticipantBasics(id, valid)).rejects.toBeInstanceOf(
        AdminError,
      );
    }
    const [row] = await db.select().from(users).where(eq(users.id, judge.id));
    expect(row.name).not.toBe(valid.name);
  });

  it("valida los campos antes de guardar", () => {
    const result = validateParticipantBasics({
      name: "A",
      email: "no-es-correo",
      username: "Con Espacios",
      city: "x".repeat(101),
      organization: "y".repeat(121),
    });

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.fieldErrors).sort()).toEqual([
      "city",
      "email",
      "name",
      "organization",
      "username",
    ]);
  });

  it("el filtro de consentimiento ignora valores raros", () => {
    expect(parseConsentFilter("si")).toBe("si");
    expect(parseConsentFilter("no")).toBe("no");
    expect(parseConsentFilter("cualquier")).toBe("todos");
    expect(parseConsentFilter(undefined)).toBe("todos");
  });
});

describe("link de recuperación de contraseña", () => {
  async function signUpParticipant() {
    const result = await auth.api.signUpEmail({
      body: {
        name: "Ana",
        email: "ana@example.com",
        password: VIEJA,
      },
    });
    return result.user.id;
  }

  it("genera un link de /restablecer que vence en 1 hora", async () => {
    const userId = await signUpParticipant();
    const before = Date.now();

    const { url, expiresAt } = await createPasswordResetLink(auth, userId);

    expect(url).toMatch(
      new RegExp(`^${env.APP_URL}/restablecer/[A-Za-z0-9]{24}$`),
    );
    const ttl = expiresAt.getTime() - before;
    expect(ttl).toBeGreaterThan(59 * 60 * 1000);
    expect(ttl).toBeLessThanOrEqual(60 * 60 * 1000 + 1000);
  });

  it("el link sirve para cambiar la contraseña una sola vez", async () => {
    const userId = await signUpParticipant();
    const { url } = await createPasswordResetLink(auth, userId);
    const token = url.split("/").pop()!;

    await auth.api.resetPassword({
      body: { token, newPassword: NUEVA },
    });

    const signIn = await auth.api.signInEmail({
      body: { email: "ana@example.com", password: NUEVA },
    });
    expect(signIn.user.id).toBe(userId);

    await expect(
      auth.api.resetPassword({
        body: { token, newPassword: OTRA },
      }),
    ).rejects.toThrow();
  });

  it("un link vencido no sirve", async () => {
    const userId = await signUpParticipant();
    const { url } = await createPasswordResetLink(auth, userId);
    const token = url.split("/").pop()!;
    await db
      .update(verifications)
      .set({ expiresAt: new Date(Date.now() - 1000) })
      .where(eq(verifications.identifier, `reset-password:${token}`));

    await expect(
      auth.api.resetPassword({
        body: { token, newPassword: NUEVA },
      }),
    ).rejects.toThrow();
  });

  it("no genera links para jueces, admins ni cuentas que no existen", async () => {
    const judge = await createUser({ role: "judge" });
    const admin = await createUser({ role: "admin" });

    for (const id of [judge.id, admin.id, "no-existe"]) {
      await expect(createPasswordResetLink(auth, id)).rejects.toMatchObject({
        code: "not_found",
      });
    }
    expect(await db.select().from(verifications)).toHaveLength(0);
  });

  it("cada link es distinto", () => {
    const tokens = new Set(
      Array.from({ length: 500 }, () => generateResetToken()),
    );
    expect(tokens.size).toBe(500);
    for (const token of tokens) expect(token).toMatch(/^[A-Za-z0-9]{24}$/);
  });
});
