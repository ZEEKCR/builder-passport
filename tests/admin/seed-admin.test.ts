import { verifyPassword } from "better-auth/crypto";
import { eq } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { accounts, profiles, teamMembers, teams, users } from "@/lib/db/schema";
import {
  AdminInTeamError,
  parseAdminEmail,
  seedAdmin,
} from "../../scripts/admin";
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

describe("parseAdminEmail", () => {
  it("normaliza espacios y mayúsculas", () => {
    expect(parseAdminEmail("  Admin@ZEEK.cr ")).toBe("admin@zeek.cr");
  });

  it("falla si falta el correo", () => {
    expect(() => parseAdminEmail(undefined)).toThrow(/SEED_ADMIN_EMAIL/);
    expect(() => parseAdminEmail("   ")).toThrow(/SEED_ADMIN_EMAIL/);
  });

  it("falla si el correo no es válido", () => {
    expect(() => parseAdminEmail("no-es-un-correo")).toThrow(/no es un correo/);
  });
});

describe("seedAdmin", () => {
  it("crea la cuenta admin con perfil y una contraseña que sirve", async () => {
    const result = await seedAdmin(test.db, "Admin@Example.com");

    expect(result.status).toBe("created");
    if (result.status !== "created") return;
    expect(result.email).toBe("admin@example.com");
    expect(result.password).toHaveLength(16);

    const [user] = await test.db
      .select()
      .from(users)
      .where(eq(users.email, "admin@example.com"));
    expect(user.role).toBe("admin");
    expect(user.emailVerified).toBe(true);

    const [profile] = await test.db
      .select()
      .from(profiles)
      .where(eq(profiles.userId, user.id));
    expect(profile.username).toBe(result.username);

    const [account] = await test.db
      .select()
      .from(accounts)
      .where(eq(accounts.userId, user.id));
    expect(account.providerId).toBe("credential");
    expect(account.password).not.toBe(result.password);
    expect(
      await verifyPassword({
        hash: account.password!,
        password: result.password,
      }),
    ).toBe(true);
  });

  it("promueve a admin una cuenta que ya existe, sin duplicarla", async () => {
    const participant = await createUser({ email: "persona@example.com" });

    const result = await seedAdmin(test.db, "PERSONA@example.com");

    expect(result).toEqual({
      status: "promoted",
      email: "persona@example.com",
      previousRole: "participant",
    });
    const rows = await test.db
      .select()
      .from(users)
      .where(eq(users.id, participant.id));
    expect(rows).toHaveLength(1);
    expect(rows[0].role).toBe("admin");
    expect(await test.db.select().from(accounts)).toHaveLength(0);
  });

  it("no sube a admin una cuenta que está en un equipo y pide sacarla", async () => {
    const event = await createEvent();
    const participant = await createUser({ email: "lead@example.com" });
    const [team] = await test.db
      .insert(teams)
      .values({
        eventId: event.id,
        name: "Las Builders",
        inviteCode: "ABCDEFGH",
        createdBy: participant.id,
      })
      .returning();
    await test.db
      .insert(teamMembers)
      .values({ teamId: team.id, userId: participant.id, role: "lead" });

    const attempt = seedAdmin(test.db, "lead@example.com");

    await expect(attempt).rejects.toBeInstanceOf(AdminInTeamError);
    await expect(attempt).rejects.toThrow(/Las Builders.*sacala del equipo/);
    const [row] = await test.db
      .select()
      .from(users)
      .where(eq(users.id, participant.id));
    expect(row.role).toBe("participant");
  });

  it("después de sacarla del equipo, sí la sube a admin", async () => {
    const event = await createEvent();
    const participant = await createUser({ email: "lead@example.com" });
    const [team] = await test.db
      .insert(teams)
      .values({
        eventId: event.id,
        name: "Equipo",
        inviteCode: "ABCDEFGH",
        createdBy: participant.id,
      })
      .returning();
    await test.db
      .insert(teamMembers)
      .values({ teamId: team.id, userId: participant.id, role: "lead" });
    await expect(seedAdmin(test.db, "lead@example.com")).rejects.toThrow();

    await test.db
      .delete(teamMembers)
      .where(eq(teamMembers.userId, participant.id));

    expect(await seedAdmin(test.db, "lead@example.com")).toMatchObject({
      status: "promoted",
    });
  });

  it("correrlo dos veces no cambia nada la segunda vez", async () => {
    await seedAdmin(test.db, "admin@example.com");
    const second = await seedAdmin(test.db, "admin@example.com");

    expect(second).toEqual({
      status: "already_admin",
      email: "admin@example.com",
    });
    expect(await test.db.select().from(users)).toHaveLength(1);
    expect(await test.db.select().from(accounts)).toHaveLength(1);
  });

  it("usa otro username si el del correo ya está tomado", async () => {
    const other = await createUser();
    await test.db
      .insert(profiles)
      .values({ userId: other.id, username: "admin" });

    const result = await seedAdmin(test.db, "admin@example.com");

    expect(result.status).toBe("created");
    if (result.status !== "created") return;
    expect(result.username).not.toBe("admin");
    expect(result.username).toMatch(/^admin\d{3}$/);
  });

  it("no toca la base si el correo no es válido", async () => {
    await expect(seedAdmin(test.db, "")).rejects.toThrow(/SEED_ADMIN_EMAIL/);
    expect(await test.db.select().from(users)).toHaveLength(0);
  });
});
