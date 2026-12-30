import { eq, sql } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { invitations } from "@/lib/db/schema";
import {
  generateInvitationToken,
  INVITATION_TTL_DAYS,
  invitationExpiresAt,
  isInvitationExpired,
} from "@/lib/invitations/token";
import { createTestDb, createUser, type TestDb } from "../helpers/db";

const DAY_MS = 24 * 60 * 60 * 1000;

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

describe("token de invitación", () => {
  it("genera tokens de 43 caracteres seguros para la URL", () => {
    const token = generateInvitationToken();
    expect(token).toMatch(/^[A-Za-z0-9_-]{43}$/);
  });

  it("no repite tokens", () => {
    const tokens = new Set(
      Array.from({ length: 1000 }, () => generateInvitationToken()),
    );
    expect(tokens.size).toBe(1000);
  });

  it("vence exactamente 7 días después", () => {
    const from = new Date("2026-12-15T12:00:00Z");
    expect(INVITATION_TTL_DAYS).toBe(7);
    expect(invitationExpiresAt(from).toISOString()).toBe(
      "2026-12-22T12:00:00.000Z",
    );
  });

  it("está vigente antes del vencimiento y vencida justo al llegar", () => {
    const expiresAt = new Date("2026-12-22T12:00:00Z");
    expect(
      isInvitationExpired({ expiresAt }, new Date(expiresAt.getTime() - 1)),
    ).toBe(false);
    expect(isInvitationExpired({ expiresAt }, expiresAt)).toBe(true);
    expect(
      isInvitationExpired({ expiresAt }, new Date(expiresAt.getTime() + 1)),
    ).toBe(true);
  });
});

describe("tabla invitations", () => {
  it("guarda una invitación con los campos del plan", async () => {
    const admin = await createUser({ role: "admin" });
    const token = generateInvitationToken();
    const expiresAt = invitationExpiresAt();

    const [created] = await test.db
      .insert(invitations)
      .values({
        email: "jueza@example.com",
        role: "judge",
        token,
        expiresAt,
        createdBy: admin.id,
      })
      .returning();

    expect(created).toMatchObject({
      email: "jueza@example.com",
      role: "judge",
      token,
      acceptedAt: null,
      createdBy: admin.id,
    });
    expect(created.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(created.expiresAt.getTime()).toBe(expiresAt.getTime());
  });

  it("si no se manda expires_at, la base pone 7 días", async () => {
    const admin = await createUser({ role: "admin" });
    const before = Date.now();

    const [created] = await test.db
      .insert(invitations)
      .values({
        email: "admin2@example.com",
        role: "admin",
        token: generateInvitationToken(),
        createdBy: admin.id,
      })
      .returning();

    const diff = created.expiresAt.getTime() - before;
    expect(diff).toBeGreaterThan(7 * DAY_MS - 60_000);
    expect(diff).toBeLessThan(7 * DAY_MS + 60_000);
  });

  it("no permite dos invitaciones con el mismo token", async () => {
    const admin = await createUser({ role: "admin" });
    const token = generateInvitationToken();
    const values = {
      email: "a@example.com",
      role: "judge" as const,
      token,
      createdBy: admin.id,
    };

    await test.db.insert(invitations).values(values);
    await expect(
      test.db.insert(invitations).values({ ...values, email: "b@example.com" }),
    ).rejects.toThrow();
  });

  it("solo acepta los roles judge y admin", async () => {
    const admin = await createUser({ role: "admin" });

    await expect(
      test.db.execute(sql`
        insert into invitations (email, role, token, created_by)
        values ('p@example.com', 'participant', 'tok-participante', ${admin.id})
      `),
    ).rejects.toThrow();
  });

  it("exige un created_by que exista en users", async () => {
    await expect(
      test.db.insert(invitations).values({
        email: "x@example.com",
        role: "judge",
        token: generateInvitationToken(),
        createdBy: "usuario-que-no-existe",
      }),
    ).rejects.toThrow();
  });

  it("exige correo, rol y token", async () => {
    const admin = await createUser({ role: "admin" });

    await expect(
      test.db.execute(sql`
        insert into invitations (role, token, created_by)
        values ('judge', 'sin-correo', ${admin.id})
      `),
    ).rejects.toThrow();
    await expect(
      test.db.execute(sql`
        insert into invitations (email, token, created_by)
        values ('a@example.com', 'sin-rol', ${admin.id})
      `),
    ).rejects.toThrow();
    await expect(
      test.db.execute(sql`
        insert into invitations (email, role, created_by)
        values ('a@example.com', 'judge', ${admin.id})
      `),
    ).rejects.toThrow();
  });

  it("se marca como aceptada guardando accepted_at", async () => {
    const admin = await createUser({ role: "admin" });
    const [created] = await test.db
      .insert(invitations)
      .values({
        email: "jueza@example.com",
        role: "judge",
        token: generateInvitationToken(),
        createdBy: admin.id,
      })
      .returning();

    const acceptedAt = new Date();
    await test.db
      .update(invitations)
      .set({ acceptedAt })
      .where(eq(invitations.id, created.id));

    const [row] = await test.db
      .select()
      .from(invitations)
      .where(eq(invitations.id, created.id));
    expect(row.acceptedAt?.getTime()).toBe(acceptedAt.getTime());
  });
});
