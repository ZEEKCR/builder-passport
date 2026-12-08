import { and, eq } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { db } from "@/lib/db";
import {
  events,
  judgeAssignments,
  projects,
  teamMembers,
  teams,
} from "@/lib/db/schema";
import {
  canViewProject,
  getProjectForTeam,
  getProjectForUser,
  getVisibleProject,
  listAdminProjects,
  listVisibleProjects,
  ProjectError,
  saveProject,
  submitProject,
} from "@/lib/projects/service";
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

async function team(
  eventId: string,
  name: string,
  memberIds: string[],
  { archived = false } = {},
) {
  const [created] = await db
    .insert(teams)
    .values({
      eventId,
      name,
      inviteCode: `PRJ${String((codeCounter += 1)).padStart(5, "0")}`,
      createdBy: memberIds[0],
      archivedAt: archived ? new Date() : null,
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

async function teamOf(count: number, eventId?: string) {
  const event = eventId ? null : await createEvent();
  const eventIdUsed = eventId ?? event!.id;
  const people = await Promise.all(
    Array.from({ length: count }, () => createUser()),
  );
  const created = await team(
    eventIdUsed,
    `Equipo ${codeCounter}`,
    people.map((person) => person.id),
  );
  return { event: eventIdUsed, team: created, people };
}

function draft(overrides: Record<string, string> = {}) {
  return {
    name: "Recicla CR",
    problem: "Sobra comida en restaurantes",
    solution: "App que conecta restaurantes con bancos de alimentos",
    repoUrl: "https://github.com/equipo/recicla",
    demoUrl: "",
    videoUrl: "",
    slidesUrl: "",
    ...overrides,
  };
}

async function withProject(
  eventId: string,
  status: "draft" | "submitted",
  memberIds: string[],
  overrides: Partial<typeof projects.$inferInsert> = {},
) {
  const created = await team(eventId, `Equipo ${codeCounter}`, memberIds);
  const [project] = await db
    .insert(projects)
    .values({
      teamId: created.id,
      eventId,
      ...draft(),
      status,
      submittedAt: status === "submitted" ? new Date() : null,
      ...overrides,
    })
    .returning();
  return { team: created, project };
}

describe("guardar borrador", () => {
  it("crea un proyecto en draft para un miembro del equipo", async () => {
    const { event, team: equipo, people } = await teamOf(1);

    const saved = await saveProject(people[0].id, event, draft());

    expect(saved).toMatchObject({
      teamId: equipo.id,
      eventId: event,
      name: "Recicla CR",
      status: "draft",
      submittedAt: null,
    });
    expect(await getProjectForTeam(equipo.id)).toMatchObject({
      id: saved.id,
    });
  });

  it("actualiza el borrador existente sin crear otro", async () => {
    const { event, people } = await teamOf(2);

    const first = await saveProject(people[0].id, event, draft());
    const second = await saveProject(
      people[1].id,
      event,
      draft({ name: "Recicla CR 2.0" }),
    );

    expect(second.id).toBe(first.id);
    expect(second.name).toBe("Recicla CR 2.0");
    const rows = await db.select().from(projects);
    expect(rows).toHaveLength(1);
  });

  it("rechaza a quien no está en un equipo del evento", async () => {
    const event = await createEvent();
    const outsider = await createUser();

    await expect(
      saveProject(outsider.id, event.id, draft()),
    ).rejects.toMatchObject({ code: "not_member" });
  });

  it("rechaza si el evento está cerrado", async () => {
    const event = await createEvent({ status: "closed" });
    const { people } = await teamOf(1, event.id);

    await expect(
      saveProject(people[0].id, event.id, draft()),
    ).rejects.toMatchObject({ code: "closed" });
  });

  it("rechaza después de la fecha de cierre", async () => {
    const event = await createEvent({ closeAt: new Date(Date.now() - 1000) });
    const { people } = await teamOf(1, event.id);

    await expect(
      saveProject(people[0].id, event.id, draft()),
    ).rejects.toMatchObject({ code: "closed" });
  });

  it("valida los links y devuelve fieldErrors", async () => {
    const { event, people } = await teamOf(1);

    const error = await saveProject(
      people[0].id,
      event,
      draft({ repoUrl: "no-es-un-link", demoUrl: "ftp://raro" }),
    ).catch((thrown) => thrown);

    expect(error).toBeInstanceOf(ProjectError);
    expect(error.code).toBe("invalid_input");
    expect(error.fieldErrors).toMatchObject({
      repoUrl: expect.any(String),
      demoUrl: expect.any(String),
    });
  });
});

describe("enviar proyecto", () => {
  it("exige al menos 3 personas", async () => {
    const { event, people } = await teamOf(2);
    await saveProject(people[0].id, event, draft());

    await expect(submitProject(people[0].id, event)).rejects.toMatchObject({
      code: "invalid_input",
      fieldErrors: { team: expect.any(String) },
    });
  });

  it("exige nombre, problema, solución y repositorio", async () => {
    const { event, people } = await teamOf(3);
    await saveProject(people[0].id, event, draft({ problem: "", repoUrl: "" }));

    const error = await submitProject(people[0].id, event).catch(
      (thrown) => thrown,
    );
    expect(error.code).toBe("invalid_input");
    expect(error.fieldErrors).toMatchObject({
      problem: expect.any(String),
      repoUrl: expect.any(String),
    });
  });

  it("marca el proyecto como enviado con la fecha", async () => {
    const { event, people } = await teamOf(3);
    await saveProject(people[0].id, event, draft());

    const submitted = await submitProject(people[1].id, event);

    expect(submitted.status).toBe("submitted");
    expect(submitted.submittedAt).toBeInstanceOf(Date);
  });

  it("rechaza si todavía no existe borrador", async () => {
    const { event, people } = await teamOf(3);

    await expect(submitProject(people[0].id, event)).rejects.toMatchObject({
      code: "not_found",
    });
  });

  it("rechaza si el evento ya cerró", async () => {
    const event = await createEvent({ closeAt: new Date(Date.now() - 1000) });
    const { people } = await teamOf(3, event.id);

    await expect(submitProject(people[0].id, event.id)).rejects.toMatchObject({
      code: "closed",
    });
  });
});

describe("consulta del proyecto propio", () => {
  it("devuelve proyecto, equipo y evento", async () => {
    const { event, team: equipo, people } = await teamOf(2);
    const saved = await saveProject(people[0].id, event, draft());

    const found = await getProjectForUser(people[0].id);

    expect(found).toMatchObject({
      project: { id: saved.id },
      teamId: equipo.id,
      teamName: equipo.name,
      event: { id: event },
    });
  });

  it("devuelve null si la persona no tiene equipo", async () => {
    await createEvent();
    const outsider = await createUser();
    expect(await getProjectForUser(outsider.id)).toBeNull();
  });
});

describe("visibilidad de proyectos", () => {
  it("el admin ve borradores y enviados", async () => {
    const event = await createEvent();
    const [a, b] = await Promise.all([createUser(), createUser()]);
    const uno = await withProject(event.id, "draft", [a.id]);
    const dos = await withProject(event.id, "submitted", [b.id]);
    const admin = await createUser({ role: "admin" });

    const visible = await listVisibleProjects({
      userId: admin.id,
      role: "admin",
    });

    expect(visible.map((project) => project.id).sort()).toEqual(
      [uno.project.id, dos.project.id].sort(),
    );
    expect(
      await getVisibleProject(
        { userId: admin.id, role: "admin" },
        uno.project.id,
      ),
    ).not.toBeNull();
  });

  it("el juez solo ve enviados si está asignado", async () => {
    const event = await createEvent();
    const [a, b] = await Promise.all([createUser(), createUser()]);
    const borrador = await withProject(event.id, "draft", [a.id]);
    const enviado = await withProject(event.id, "submitted", [b.id]);
    const juez = await createUser({ role: "judge" });

    expect(
      await listVisibleProjects({ userId: juez.id, role: "judge" }),
    ).toEqual([]);

    await db
      .insert(judgeAssignments)
      .values({ eventId: event.id, userId: juez.id });

    const visible = await listVisibleProjects({
      userId: juez.id,
      role: "judge",
    });
    expect(visible.map((project) => project.id)).toEqual([enviado.project.id]);
    expect(
      await getVisibleProject(
        { userId: juez.id, role: "judge" },
        borrador.project.id,
      ),
    ).toBeNull();
  });

  it("antes del cierre el participante solo ve el proyecto de su equipo", async () => {
    const event = await createEvent();
    const [a, b, c] = await Promise.all([
      createUser(),
      createUser(),
      createUser(),
    ]);
    const propio = await withProject(event.id, "submitted", [a.id, b.id]);
    await withProject(event.id, "submitted", [c.id]);

    const visible = await listVisibleProjects({
      userId: a.id,
      role: "participant",
    });

    expect(visible.map((project) => project.id)).toEqual([propio.project.id]);
  });

  it("después del cierre el participante ve todos los enviados", async () => {
    const event = await createEvent();
    const [a, b, c] = await Promise.all([
      createUser(),
      createUser(),
      createUser(),
    ]);
    const propio = await withProject(event.id, "submitted", [a.id]);
    const otro = await withProject(event.id, "submitted", [b.id]);
    await withProject(event.id, "draft", [c.id]);

    await db
      .update(events)
      .set({ submissionsCloseAt: new Date(Date.now() - 1000) })
      .where(eq(events.id, event.id));

    const visible = await listVisibleProjects({
      userId: a.id,
      role: "participant",
    });

    expect(visible.map((project) => project.id).sort()).toEqual(
      [propio.project.id, otro.project.id].sort(),
    );
  });

  it("no deja ver equipos archivados como propios", async () => {
    const event = await createEvent();
    const [a] = await Promise.all([createUser()]);
    await team(event.id, "Archivado", [a.id], { archived: true });

    expect(
      await listVisibleProjects({ userId: a.id, role: "participant" }),
    ).toEqual([]);
  });

  it("canViewProject respeta el rol", async () => {
    const event = await createEvent();
    const [a] = await Promise.all([createUser()]);
    const { project } = await withProject(event.id, "submitted", [a.id]);
    const [row] = await db.select().from(events).where(eq(events.id, event.id));

    expect(
      await canViewProject({ userId: a.id, role: "participant" }, project, row),
    ).toBe(true);
    expect(
      await canViewProject({ userId: "x", role: "admin" }, project, row),
    ).toBe(true);
    expect(
      await canViewProject({ userId: "x", role: "judge" }, project, row),
    ).toBe(false);
  });
});

describe("listado de admin", () => {
  it("trae proyectos con equipo y cantidad de integrantes", async () => {
    const event = await createEvent();
    const [a, b] = await Promise.all([createUser(), createUser()]);
    const { project } = await withProject(event.id, "submitted", [a.id, b.id]);

    const rows = await listAdminProjects(event.id);

    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      project: { id: project.id },
      memberCount: 2,
    });
  });

  it("no mezcla proyectos de otros eventos", async () => {
    const event = await createEvent();
    const other = await createEvent();
    const [a, b] = await Promise.all([createUser(), createUser()]);
    await withProject(event.id, "submitted", [a.id]);
    await withProject(other.id, "submitted", [b.id]);

    const rows = await listAdminProjects(event.id);
    expect(rows).toHaveLength(1);
  });
});

describe("restricciones de la tabla", () => {
  it("un equipo no puede tener dos proyectos", async () => {
    const event = await createEvent();
    const [a] = await Promise.all([createUser()]);
    const { team: equipo } = await withProject(event.id, "draft", [a.id]);

    await expect(
      db.insert(projects).values({
        teamId: equipo.id,
        eventId: event.id,
        ...draft(),
      }),
    ).rejects.toThrow();
  });

  it("solo acepta los estados draft y submitted", async () => {
    const event = await createEvent();
    const [a] = await Promise.all([createUser()]);
    const { team: equipo } = await withProject(event.id, "draft", [a.id]);

    await expect(
      db
        .update(projects)
        .set({ status: "otro" as "draft" })
        .where(and(eq(projects.teamId, equipo.id))),
    ).rejects.toThrow();
  });
});
