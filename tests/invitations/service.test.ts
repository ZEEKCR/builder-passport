import { eq, sql } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { db } from "@/lib/db";
import {
  accounts,
  consents,
  invitations,
  judgeAssignments,
  profiles,
  teamMembers,
  teams,
  users,
} from "@/lib/db/schema";
import {
  acceptInvitation,
  createInvitation,
  getInvitation,
  invitationUrl,
  listInvitations,
} from "@/lib/invitations/service";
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

async function admin() {
  return createUser({ role: "admin" });
}

describe("crear invitaciones", () => {
  it("crea un link de juez que vence en 7 días", async () => {
    const owner = await admin();

    const invitation = await createInvitation(owner.id, {
      email: "  Jueza@Example.com ",
      role: "judge",
    });

    expect(invitation).toMatchObject({
      email: "jueza@example.com",
      role: "judge",
      status: "pending",
      acceptedAt: null,
      url: invitationUrl(invitation.token),
    });
    expect(invitation.url).toContain(`/invitacion/${invitation.token}`);
    const days = (invitation.expiresAt.getTime() - Date.now()) / 86_400_000;
    expect(days).toBeGreaterThan(6.9);
    expect(days).toBeLessThan(7.1);
  });

  it("rechaza correos y roles inválidos", async () => {
    const owner = await admin();

    await expect(
      createInvitation(owner.id, { email: "no-es-correo", role: "judge" }),
    ).rejects.toMatchObject({ code: "invalid_input" });
    await expect(
      createInvitation(owner.id, {
        email: "a@example.com",
        role: "participant",
      }),
    ).rejects.toMatchObject({ code: "invalid_input" });
  });

  it("lista pendientes, aceptadas y vencidas", async () => {
    const owner = await admin();
    const pendiente = await createInvitation(owner.id, {
      email: "pendiente@example.com",
      role: "judge",
    });
    const aceptada = await createInvitation(owner.id, {
      email: "aceptada@example.com",
      role: "judge",
    });
    const vencida = await createInvitation(owner.id, {
      email: "vencida@example.com",
      role: "judge",
    });

    await db
      .update(invitations)
      .set({ acceptedAt: new Date() })
      .where(eq(invitations.id, aceptada.id));
    await db
      .update(invitations)
      .set({ expiresAt: new Date(Date.now() - 1000) })
      .where(eq(invitations.id, vencida.id));

    const rows = await listInvitations();
    const status = new Map(rows.map((row) => [row.email, row.status]));

    expect(status.get(pendiente.email)).toBe("pending");
    expect(status.get(aceptada.email)).toBe("accepted");
    expect(status.get(vencida.email)).toBe("expired");
  });
});

describe("ver una invitación", () => {
  it("detecta si el correo ya tiene cuenta", async () => {
    const owner = await admin();
    const existing = await createUser({ email: "existe@example.com" });
    const invitation = await createInvitation(owner.id, {
      email: existing.email,
      role: "judge",
    });

    expect(await getInvitation(invitation.token)).toMatchObject({
      existingUser: true,
      status: "pending",
    });
  });

  it("devuelve null para un token inexistente", async () => {
    expect(await getInvitation("no-existe")).toBeNull();
  });
});

describe("aceptar invitaciones", () => {
  it("crea cuenta, perfil, consentimiento y asignación de juez", async () => {
    const event = await createEvent();
    const owner = await admin();
    const invitation = await createInvitation(owner.id, {
      email: "nueva@example.com",
      role: "judge",
    });

    const result = await acceptInvitation(invitation.token, {
      name: "Nueva Jueza",
      password: "contrasena-segura",
    });

    expect(result).toEqual({ email: "nueva@example.com", role: "judge" });

    const [created] = await db
      .select()
      .from(users)
      .where(eq(users.email, "nueva@example.com"));
    expect(created).toMatchObject({ name: "Nueva Jueza", role: "judge" });

    expect(
      await db.select().from(profiles).where(eq(profiles.userId, created.id)),
    ).toHaveLength(1);
    expect(
      await db.select().from(accounts).where(eq(accounts.userId, created.id)),
    ).toHaveLength(1);
    expect(
      await db.select().from(consents).where(eq(consents.userId, created.id)),
    ).toHaveLength(1);
    expect(
      await db
        .select()
        .from(judgeAssignments)
        .where(eq(judgeAssignments.userId, created.id)),
    ).toMatchObject([{ eventId: event.id }]);

    const [updated] = await db
      .select()
      .from(invitations)
      .where(eq(invitations.id, invitation.id));
    expect(updated.acceptedAt).toBeInstanceOf(Date);
  });

  it("no asigna juez cuando la invitación es de admin", async () => {
    await createEvent();
    const owner = await admin();
    const invitation = await createInvitation(owner.id, {
      email: "nuevo-admin@example.com",
      role: "admin",
    });

    await acceptInvitation(invitation.token, {
      name: "Nuevo Admin",
      password: "contrasena-segura",
    });

    const [created] = await db
      .select()
      .from(users)
      .where(eq(users.email, "nuevo-admin@example.com"));
    expect(created.role).toBe("admin");
    expect(
      await db
        .select()
        .from(judgeAssignments)
        .where(eq(judgeAssignments.userId, created.id)),
    ).toEqual([]);
  });

  it("cambia a juez a un participante que ya tiene cuenta", async () => {
    const event = await createEvent();
    const owner = await admin();
    const participant = await createUser({ email: "participa@example.com" });
    const invitation = await createInvitation(owner.id, {
      email: participant.email,
      role: "judge",
    });

    await acceptInvitation(invitation.token, {});

    const [updated] = await db
      .select()
      .from(users)
      .where(eq(users.id, participant.id));
    expect(updated.role).toBe("judge");
    expect(
      await db
        .select()
        .from(judgeAssignments)
        .where(eq(judgeAssignments.userId, participant.id)),
    ).toMatchObject([{ eventId: event.id }]);
  });

  it("no deja aceptar si la persona está en un equipo", async () => {
    const event = await createEvent();
    const owner = await admin();
    const participant = await createUser({ email: "en-equipo@example.com" });
    const [team] = await db
      .insert(teams)
      .values({
        eventId: event.id,
        name: "Los Builders",
        inviteCode: "INVTEAM1",
        createdBy: participant.id,
      })
      .returning();
    await db
      .insert(teamMembers)
      .values({ teamId: team.id, userId: participant.id, role: "lead" });
    const invitation = await createInvitation(owner.id, {
      email: participant.email,
      role: "judge",
    });

    await expect(acceptInvitation(invitation.token, {})).rejects.toMatchObject({
      code: "in_team",
    });
  });

  it("rechaza invitaciones vencidas o ya usadas", async () => {
    const owner = await admin();
    const vencida = await createInvitation(owner.id, {
      email: "vencida@example.com",
      role: "judge",
    });
    await db
      .update(invitations)
      .set({ expiresAt: new Date(Date.now() - 1000) })
      .where(eq(invitations.id, vencida.id));

    await expect(
      acceptInvitation(vencida.token, {
        name: "Tarde",
        password: "contrasena-segura",
      }),
    ).rejects.toMatchObject({ code: "expired" });

    const usada = await createInvitation(owner.id, {
      email: "usada@example.com",
      role: "judge",
    });
    await db
      .update(invitations)
      .set({ acceptedAt: new Date() })
      .where(eq(invitations.id, usada.id));

    await expect(
      acceptInvitation(usada.token, {
        name: "Repetida",
        password: "contrasena-segura",
      }),
    ).rejects.toMatchObject({ code: "accepted" });
  });

  it("valida nombre y contraseña al crear la cuenta", async () => {
    const owner = await admin();
    const invitation = await createInvitation(owner.id, {
      email: "sin-datos@example.com",
      role: "judge",
    });

    await expect(
      acceptInvitation(invitation.token, { name: "A", password: "corta" }),
    ).rejects.toMatchObject({
      code: "invalid_input",
      fieldErrors: {
        name: expect.any(String),
        password: expect.any(String),
      },
    });
  });

  it("aceptar dos veces la misma invitación falla", async () => {
    await createEvent();
    const owner = await admin();
    const invitation = await createInvitation(owner.id, {
      email: "unica@example.com",
      role: "judge",
    });

    await acceptInvitation(invitation.token, {
      name: "Única",
      password: "contrasena-segura",
    });

    await expect(acceptInvitation(invitation.token, {})).rejects.toMatchObject({
      code: "accepted",
    });
  });

  it("el email se compara sin importar mayúsculas", async () => {
    const owner = await admin();
    await createUser({ email: "Mayus@Example.com" });
    const invitation = await createInvitation(owner.id, {
      email: "mayus@example.com",
      role: "judge",
    });

    const [found] = await db
      .select()
      .from(users)
      .where(sql`lower(${users.email}) = 'mayus@example.com'`);
    expect(await getInvitation(invitation.token)).toMatchObject({
      existingUser: true,
    });
    expect(found.email).toBe("Mayus@Example.com");
  });
});
