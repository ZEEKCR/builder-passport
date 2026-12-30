import { asc, eq } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { db } from "@/lib/db";
import { events, projects, teamMembers, teams } from "@/lib/db/schema";
import {
  createTeam,
  getTeamOverview,
  joinTeam,
  leaveTeam,
  listLookingForTeam,
  regenerateInviteCode,
  removeMember,
  TEAM_MAX_MEMBERS,
} from "@/lib/teams/service";
import {
  createEvent,
  createProfile,
  createTestDb,
  createUser,
  setUserRole,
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

async function teamWithMembers(count: number) {
  await createEvent();
  const lead = await createUser();
  const team = await createTeam(lead.id, {
    name: "Los Builders",
    description: "Equipo de prueba",
  });
  const members = [lead];

  for (let index = 1; index < count; index += 1) {
    const member = await createUser();
    await joinTeam(member.id, team.inviteCode);
    members.push(member);
  }

  return { lead, team, members };
}

async function insertProject(
  teamId: string,
  eventId: string,
  status: "draft" | "submitted",
) {
  const [project] = await db
    .insert(projects)
    .values({
      teamId,
      eventId,
      name: "Proyecto",
      status,
      submittedAt: status === "submitted" ? new Date() : null,
    })
    .returning();
  return project;
}

function projectsOf(teamId: string) {
  return db.select().from(projects).where(eq(projects.teamId, teamId));
}

describe("crear equipo", () => {
  it("deja al creador como lead y genera un código de 8 caracteres", async () => {
    await createEvent();
    const user = await createUser();

    const team = await createTeam(user.id, {
      name: "Los Builders",
      description: "",
    });

    expect(team.inviteCode).toHaveLength(8);
    expect(team.inviteCode).toMatch(/^[A-Z0-9]+$/);

    const [membership] = await db
      .select()
      .from(teamMembers)
      .where(eq(teamMembers.userId, user.id));
    expect(membership.role).toBe("lead");
  });

  it("no permite que un juez o un admin esté en un equipo", async () => {
    await createEvent();
    const judge = await createUser();
    await setUserRole(judge.id, "judge");

    await expect(
      createTeam(judge.id, { name: "Jueces FC", description: "" }),
    ).rejects.toMatchObject({ code: "forbidden" });

    const admin = await createUser();
    await setUserRole(admin.id, "admin");

    await expect(
      createTeam(admin.id, { name: "Admin FC", description: "" }),
    ).rejects.toMatchObject({ code: "forbidden" });
  });

  it("una persona solo puede tener un equipo por evento", async () => {
    await createEvent();
    const user = await createUser();

    await createTeam(user.id, { name: "Equipo A", description: "" });

    await expect(
      createTeam(user.id, { name: "Equipo B", description: "" }),
    ).rejects.toMatchObject({ code: "already_in_team" });
  });

  it("no crea equipos después del cierre", async () => {
    await createEvent({ closeAt: new Date(Date.now() - 1000) });
    const user = await createUser();

    await expect(
      createTeam(user.id, { name: "Tarde", description: "" }),
    ).rejects.toMatchObject({ code: "closed" });
  });
});

describe("unirse a un equipo", () => {
  it("rechaza códigos inválidos", async () => {
    await createEvent();
    const user = await createUser();

    await expect(joinTeam(user.id, "NOEXISTE")).rejects.toMatchObject({
      code: "invalid_code",
    });
  });

  it("acepta hasta 6 miembros y rechaza al séptimo", async () => {
    const { team } = await teamWithMembers(TEAM_MAX_MEMBERS);
    const extra = await createUser();

    await expect(joinTeam(extra.id, team.inviteCode)).rejects.toMatchObject({
      code: "team_full",
    });

    const rows = await db
      .select()
      .from(teamMembers)
      .where(eq(teamMembers.teamId, team.id));
    expect(rows).toHaveLength(TEAM_MAX_MEMBERS);
  });

  it("no deja entrar a la misma persona dos veces", async () => {
    const { lead, team } = await teamWithMembers(1);

    await expect(joinTeam(lead.id, team.inviteCode)).rejects.toMatchObject({
      code: "already_in_team",
    });
  });

  it("no deja entrar después del cierre", async () => {
    const { team } = await teamWithMembers(1);
    await db
      .update(events)
      .set({ submissionsCloseAt: new Date(Date.now() - 1000) })
      .where(eq(events.id, team.eventId));

    const late = await createUser();
    await expect(joinTeam(late.id, team.inviteCode)).rejects.toMatchObject({
      code: "closed",
    });
  });

  it("la base impide estar en dos equipos del mismo evento", async () => {
    await createEvent();
    const first = await createUser();
    const second = await createUser();
    const teamA = await createTeam(first.id, {
      name: "Equipo A",
      description: "",
    });
    const teamB = await createTeam(second.id, {
      name: "Equipo B",
      description: "",
    });

    await expect(
      db.insert(teamMembers).values({
        teamId: teamB.id,
        userId: first.id,
      }),
    ).rejects.toBeTruthy();

    expect(teamA.id).not.toBe(teamB.id);
  });
});

describe("salir y administrar", () => {
  it("si sale el lead, el miembro más antiguo pasa a lead", async () => {
    const { lead, team, members } = await teamWithMembers(3);
    const base = Date.now();
    const ordered = await db
      .select()
      .from(teamMembers)
      .where(eq(teamMembers.teamId, team.id))
      .orderBy(asc(teamMembers.joinedAt), asc(teamMembers.userId));

    for (const [index, membership] of ordered.entries()) {
      await db
        .update(teamMembers)
        .set({ joinedAt: new Date(base + index * 1000) })
        .where(eq(teamMembers.userId, membership.userId));
    }

    await leaveTeam(lead.id);

    const remaining = await db
      .select()
      .from(teamMembers)
      .where(eq(teamMembers.teamId, team.id))
      .orderBy(asc(teamMembers.joinedAt));

    expect(remaining[0].role).toBe("lead");
    expect(remaining.map((row) => row.userId)).not.toContain(lead.id);
    expect(members).toHaveLength(3);
  });

  it("archiva el equipo cuando se queda sin miembros", async () => {
    await createEvent();
    const user = await createUser();
    const team = await createTeam(user.id, { name: "Solo", description: "" });

    await leaveTeam(user.id);

    const [row] = await db.select().from(teams).where(eq(teams.id, team.id));
    expect(row.archivedAt).toBeInstanceOf(Date);
  });

  it("solo el lead puede regenerar el código o sacar gente", async () => {
    const { team, members } = await teamWithMembers(2);
    const member = members[1];

    await expect(regenerateInviteCode(member.id)).rejects.toMatchObject({
      code: "forbidden",
    });

    const oldCode = team.inviteCode;
    const newCode = await regenerateInviteCode(members[0].id);
    expect(newCode).not.toBe(oldCode);
    expect(newCode).toHaveLength(8);

    const third = await createUser();
    await joinTeam(third.id, newCode);

    await removeMember(members[0].id, third.id);
    const rows = await db
      .select()
      .from(teamMembers)
      .where(eq(teamMembers.teamId, team.id));
    expect(rows).toHaveLength(2);
  });

  it("no permite cambios después del cierre", async () => {
    const { team, members } = await teamWithMembers(2);
    await db
      .update(events)
      .set({ submissionsCloseAt: new Date(Date.now() - 1000) })
      .where(eq(events.id, team.eventId));

    await expect(leaveTeam(members[1].id)).rejects.toMatchObject({
      code: "closed",
    });
    await expect(
      removeMember(members[0].id, members[1].id),
    ).rejects.toMatchObject({ code: "closed" });
    await expect(regenerateInviteCode(members[0].id)).rejects.toMatchObject({
      code: "closed",
    });
    const [row] = await db.select().from(teams).where(eq(teams.id, team.id));
    expect(row.inviteCode).toBe(team.inviteCode);
  });
});

describe("reglas de proyecto y lista de búsqueda", () => {
  it("si el equipo baja de 3, el proyecto enviado vuelve a draft", async () => {
    const { team, members } = await teamWithMembers(3);
    await insertProject(team.id, team.eventId, "submitted");

    await removeMember(members[0].id, members[2].id);

    const [project] = await projectsOf(team.id);
    expect(project.status).toBe("draft");
    expect(project.submittedAt).not.toBeNull();
  });

  it("si sale un integrante y el equipo queda con 2, el enviado vuelve a draft", async () => {
    const { team, members } = await teamWithMembers(3);
    await insertProject(team.id, team.eventId, "submitted");

    await leaveTeam(members[2].id);

    const [project] = await projectsOf(team.id);
    expect(project.status).toBe("draft");
  });

  it("si el equipo tiene 4 y baja a 3, el proyecto enviado sigue submitted", async () => {
    const { team, members } = await teamWithMembers(4);
    await insertProject(team.id, team.eventId, "submitted");

    await removeMember(members[0].id, members[3].id);

    const [project] = await projectsOf(team.id);
    expect(project.status).toBe("submitted");
  });

  it("un borrador que baja de 3 a 2 sigue draft sin submitted_at", async () => {
    const { team, members } = await teamWithMembers(3);
    await insertProject(team.id, team.eventId, "draft");

    await removeMember(members[0].id, members[2].id);

    const [project] = await projectsOf(team.id);
    expect(project.status).toBe("draft");
    expect(project.submittedAt).toBeNull();
  });

  it("lista solo a quienes buscan equipo y no tienen uno", async () => {
    const event = await createEvent();
    const free = await createUser({ name: "Persona Libre" });
    const inTeam = await createUser({ name: "Persona En Equipo" });
    await createProfile(free.id, {
      username: "libre",
      lookingForTeam: true,
      skills: ["React"],
    });
    await createProfile(inTeam.id, {
      username: "ocupada",
      lookingForTeam: true,
    });

    const lead = await createUser();
    const team = await createTeam(lead.id, { name: "Equipo", description: "" });
    await joinTeam(inTeam.id, team.inviteCode);

    const list = await listLookingForTeam(event.id);
    expect(list.map((person) => person.username)).toEqual(["libre"]);
  });

  it("getTeamOverview devuelve los miembros y el lead", async () => {
    const { lead, team } = await teamWithMembers(2);

    const overview = await getTeamOverview(lead.id);
    expect(overview?.team.id).toBe(team.id);
    expect(overview?.isLead).toBe(true);
    expect(overview?.members).toHaveLength(2);
    expect(overview?.members[0].role).toBe("lead");
  });
});
