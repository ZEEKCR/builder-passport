import { eq } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import {
  assignToTeam,
  listTeamsWithMembers,
  listWithoutTeamLookingForTeam,
} from "@/lib/admin/teams";
import { db } from "@/lib/db";
import { profiles, projects, teamMembers, teams } from "@/lib/db/schema";
import { TeamError } from "@/lib/teams/service";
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

let codeCounter = 0;

async function person(name: string, lookingForTeam = false) {
  const user = await createUser({ name });
  await db.insert(profiles).values({
    userId: user.id,
    username: `u${(codeCounter += 1)}${name.toLowerCase().replace(/\W/g, "")}`,
    lookingForTeam,
  });
  return user;
}

async function team(eventId: string, name: string, memberIds: string[]) {
  const [created] = await db
    .insert(teams)
    .values({
      eventId,
      name,
      inviteCode: `CODE${String((codeCounter += 1)).padStart(4, "0")}`,
      createdBy: memberIds[0],
    })
    .returning();
  for (const [index, userId] of memberIds.entries()) {
    await db.insert(teamMembers).values({
      teamId: created.id,
      userId,
      role: index === 0 ? "lead" : "member",
      joinedAt: new Date(Date.now() - (memberIds.length - index) * 60_000),
    });
  }
  return created;
}

async function membersOf(teamId: string) {
  return db
    .select({ userId: teamMembers.userId, role: teamMembers.role })
    .from(teamMembers)
    .where(eq(teamMembers.teamId, teamId));
}

async function people(count: number) {
  return Promise.all(
    Array.from({ length: count }, (_, index) => person(`Persona ${index}`)),
  );
}

describe("lista de equipos", () => {
  it("muestra integrantes con el lead primero, sin archivados ni de otros eventos", async () => {
    const event = await createEvent();
    const other = await createEvent();
    const [ana, beto, caro, dani] = await people(4);
    await team(event.id, "Zeta", [ana.id, beto.id]);
    const archived = await team(event.id, "Archivado", [caro.id]);
    await db
      .update(teams)
      .set({ archivedAt: new Date() })
      .where(eq(teams.id, archived.id));
    await team(other.id, "Otro evento", [dani.id]);

    const list = await listTeamsWithMembers(event.id);

    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ name: "Zeta", projectStatus: "none" });
    expect(
      list[0].members.map((member) => [member.userId, member.role]),
    ).toEqual([
      [ana.id, "lead"],
      [beto.id, "member"],
    ]);
    expect(list[0].members[0].email).toBe(ana.email);
  });

  it("muestra el estado del proyecto de cada equipo", async () => {
    const event = await createEvent();
    const [ana, beto] = await people(2);
    const conProyecto = await team(event.id, "Con proyecto", [ana.id]);
    await team(event.id, "Sin proyecto", [beto.id]);
    await db.insert(projects).values({
      teamId: conProyecto.id,
      eventId: event.id,
      name: "Proyecto enviado",
      status: "submitted",
    });

    const list = await listTeamsWithMembers(event.id);

    expect(
      Object.fromEntries(list.map((item) => [item.name, item.projectStatus])),
    ).toEqual({ "Con proyecto": "submitted", "Sin proyecto": "none" });
  });
});

describe("asignar y mover personas", () => {
  it("asigna a quien busca equipo a un equipo con cupo", async () => {
    const event = await createEvent();
    const lead = await person("Lead");
    const busca = await person("Busca", true);
    const destino = await team(event.id, "Destino", [lead.id]);

    expect(await listWithoutTeamLookingForTeam(event.id)).toHaveLength(1);
    const result = await assignToTeam(busca.id, destino.id);

    expect(result.fromTeamId).toBeNull();
    expect(await membersOf(destino.id)).toContainEqual({
      userId: busca.id,
      role: "member",
    });
    expect(await listWithoutTeamLookingForTeam(event.id)).toEqual([]);
  });

  it("mueve a una persona de un equipo a otro", async () => {
    const event = await createEvent();
    const [a, b, c] = await people(3);
    const origen = await team(event.id, "Origen", [a.id, b.id]);
    const destino = await team(event.id, "Destino", [c.id]);

    const result = await assignToTeam(b.id, destino.id);

    expect(result.fromTeamId).toBe(origen.id);
    expect((await membersOf(origen.id)).map((m) => m.userId)).toEqual([a.id]);
    expect((await membersOf(destino.id)).map((m) => m.userId).sort()).toEqual(
      [b.id, c.id].sort(),
    );
  });

  it("si se mueve al lead, el rol pasa al miembro más antiguo", async () => {
    const event = await createEvent();
    const [lead, antiguo, nuevo, otro] = await people(4);
    const origen = await team(event.id, "Origen", [
      lead.id,
      antiguo.id,
      nuevo.id,
    ]);
    const destino = await team(event.id, "Destino", [otro.id]);

    await assignToTeam(lead.id, destino.id);

    expect(await membersOf(origen.id)).toContainEqual({
      userId: antiguo.id,
      role: "lead",
    });
    expect(await membersOf(origen.id)).toContainEqual({
      userId: nuevo.id,
      role: "member",
    });
    expect(await membersOf(destino.id)).toContainEqual({
      userId: lead.id,
      role: "member",
    });
  });

  it("si el equipo de origen se queda vacío, se archiva", async () => {
    const event = await createEvent();
    const [solo, otro] = await people(2);
    const origen = await team(event.id, "Origen", [solo.id]);
    const destino = await team(event.id, "Destino", [otro.id]);

    await assignToTeam(solo.id, destino.id);

    const [row] = await db.select().from(teams).where(eq(teams.id, origen.id));
    expect(row.archivedAt).not.toBeNull();
    expect((await listTeamsWithMembers(event.id)).map((t) => t.name)).toEqual([
      "Destino",
    ]);
  });

  it("no deja pasar de 6 miembros", async () => {
    const event = await createEvent();
    const seis = await people(6);
    const lleno = await team(
      event.id,
      "Lleno",
      seis.map((user) => user.id),
    );
    const extra = await person("Extra", true);

    await expect(assignToTeam(extra.id, lleno.id)).rejects.toMatchObject({
      code: "team_full",
    });
    expect(await membersOf(lleno.id)).toHaveLength(6);
  });

  it("no hace nada si la persona ya está en ese equipo", async () => {
    const event = await createEvent();
    const [a] = await people(1);
    const equipo = await team(event.id, "Equipo", [a.id]);

    await expect(assignToTeam(a.id, equipo.id)).rejects.toMatchObject({
      code: "already_in_team",
    });
    expect(await membersOf(equipo.id)).toEqual([
      { userId: a.id, role: "lead" },
    ]);
  });

  it("no mete jueces ni admins en equipos", async () => {
    const event = await createEvent();
    const [a] = await people(1);
    const equipo = await team(event.id, "Equipo", [a.id]);

    for (const role of ["judge", "admin"] as const) {
      const user = await createUser({ role });
      await expect(assignToTeam(user.id, equipo.id)).rejects.toMatchObject({
        code: "forbidden",
      });
    }
    expect(await membersOf(equipo.id)).toHaveLength(1);
  });

  it("después del cierre no deja mover a nadie", async () => {
    const event = await createEvent({ closeAt: new Date(Date.now() - 1000) });
    const [a, b] = await people(2);
    const origen = await team(event.id, "Origen", [a.id, b.id]);
    const destino = await team(event.id, "Destino", [
      (await person("Otro")).id,
    ]);

    await expect(assignToTeam(b.id, destino.id)).rejects.toMatchObject({
      code: "closed",
    });
    expect(await membersOf(origen.id)).toHaveLength(2);
  });

  it("no asigna a un equipo archivado ni a uno que no existe", async () => {
    const event = await createEvent();
    const [a, b] = await people(2);
    const archivado = await team(event.id, "Archivado", [a.id]);
    await db
      .update(teams)
      .set({ archivedAt: new Date() })
      .where(eq(teams.id, archivado.id));

    await expect(assignToTeam(b.id, archivado.id)).rejects.toMatchObject({
      code: "archived",
    });
    await expect(
      assignToTeam(b.id, "00000000-0000-0000-0000-000000000000"),
    ).rejects.toBeInstanceOf(TeamError);
    await expect(assignToTeam("no-existe", archivado.id)).rejects.toMatchObject(
      { code: "not_found" },
    );
  });

  it("si el equipo de origen baja de 3 con proyecto enviado, vuelve a draft", async () => {
    const event = await createEvent();
    const [a, b, c, d] = await people(4);
    const origen = await team(event.id, "Origen", [a.id, b.id, c.id]);
    const destino = await team(event.id, "Destino", [d.id]);
    await db.insert(projects).values({
      teamId: origen.id,
      eventId: event.id,
      name: "Proyecto enviado",
      status: "submitted",
    });

    await assignToTeam(c.id, destino.id);

    const [project] = await db
      .select({ status: projects.status })
      .from(projects)
      .where(eq(projects.teamId, origen.id));
    expect(project.status).toBe("draft");
  });

  it("si el equipo de origen tiene 4 y el enviado sigue submitted al mover a uno", async () => {
    const event = await createEvent();
    const [a, b, c, d, e] = await people(5);
    const origen = await team(event.id, "Origen", [a.id, b.id, c.id, d.id]);
    const destino = await team(event.id, "Destino", [e.id]);
    await db.insert(projects).values({
      teamId: origen.id,
      eventId: event.id,
      name: "Proyecto enviado",
      status: "submitted",
    });

    await assignToTeam(d.id, destino.id);

    const [project] = await db
      .select({ status: projects.status })
      .from(projects)
      .where(eq(projects.teamId, origen.id));
    expect(project.status).toBe("submitted");
  });

  it("la lista de quienes buscan equipo excluye a quien ya tiene y a jueces", async () => {
    const event = await createEvent();
    const conEquipo = await person("Con equipo", true);
    await person("Sin equipo", true);
    await person("No busca", false);
    const juez = await createUser({ role: "judge" });
    await db
      .insert(profiles)
      .values({ userId: juez.id, username: "juez", lookingForTeam: true });
    await team(event.id, "Equipo", [conEquipo.id]);

    expect(
      (await listWithoutTeamLookingForTeam(event.id)).map((p) => p.name),
    ).toEqual(["Sin equipo"]);
  });
});
