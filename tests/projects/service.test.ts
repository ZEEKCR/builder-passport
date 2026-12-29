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
  getVisibleProjects,
  listAdminProjects,
  ProjectError,
  projectReturnedToDraft,
  revertProjectToDraftIfTeamTooSmall,
  saveProject,
  submitProject,
} from "@/lib/projects/service";
import {
  requiredFieldErrors,
  submitChecklist,
} from "@/lib/projects/validation";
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

  it("un borrador acepta campos vacíos", async () => {
    const { event, people } = await teamOf(1);

    const saved = await saveProject(
      people[0].id,
      event,
      draft({ name: "", problem: "", solution: "", repoUrl: "" }),
    );

    expect(saved).toMatchObject({
      status: "draft",
      name: "",
      problem: "",
      repoUrl: "",
    });
  });

  it("rechaza dejar vacíos campos obligatorios de un proyecto enviado", async () => {
    const event = await createEvent();
    const people = await Promise.all([
      createUser(),
      createUser(),
      createUser(),
    ]);
    const { project } = await withProject(
      event.id,
      "submitted",
      people.map((person) => person.id),
    );

    const error = await saveProject(
      people[0].id,
      event.id,
      draft({ problem: "", repoUrl: "" }),
    ).catch((thrown) => thrown);

    expect(error).toBeInstanceOf(ProjectError);
    expect(error.code).toBe("invalid_input");
    expect(error.fieldErrors).toEqual({
      problem: expect.any(String),
      repoUrl: expect.any(String),
    });
    expect(await getProjectForTeam(project.teamId)).toEqual(project);
  });

  it("guarda cambios válidos de un proyecto enviado sin cambiar submitted_at", async () => {
    const event = await createEvent();
    const people = await Promise.all([
      createUser(),
      createUser(),
      createUser(),
    ]);
    const submittedAt = new Date(Date.now() - 60_000);
    const { project } = await withProject(
      event.id,
      "submitted",
      people.map((person) => person.id),
      { submittedAt },
    );

    const saved = await saveProject(
      people[1].id,
      event.id,
      draft({ name: "Recicla CR 2.0" }),
    );

    expect(saved).toMatchObject({
      id: project.id,
      name: "Recicla CR 2.0",
      status: "submitted",
      submittedAt,
    });
  });
});

describe("enviar proyecto", () => {
  it("exige al menos 3 personas", async () => {
    const { event, people } = await teamOf(2);
    await saveProject(people[0].id, event, draft());

    await expect(
      submitProject(people[0].id, event, draft()),
    ).rejects.toMatchObject({
      code: "invalid_input",
      fieldErrors: { team: expect.any(String) },
    });
  });

  it("exige nombre, problema, solución y repositorio", async () => {
    const { event, people } = await teamOf(3);

    const error = await submitProject(
      people[0].id,
      event,
      draft({ problem: "", repoUrl: "" }),
    ).catch((thrown) => thrown);
    expect(error.code).toBe("invalid_input");
    expect(error.fieldErrors).toMatchObject({
      problem: expect.any(String),
      repoUrl: expect.any(String),
    });
  });

  it("marca el proyecto como enviado con la fecha", async () => {
    const { event, people } = await teamOf(3);
    await saveProject(people[0].id, event, draft());

    const submitted = await submitProject(people[1].id, event, draft());

    expect(submitted.status).toBe("submitted");
    expect(submitted.submittedAt).toBeInstanceOf(Date);
  });

  it("crea y envía en un solo paso si no había borrador", async () => {
    const { event, team: equipo, people } = await teamOf(3);

    const submitted = await submitProject(people[0].id, event, draft());

    expect(submitted).toMatchObject({
      teamId: equipo.id,
      eventId: event,
      name: "Recicla CR",
      repoUrl: "https://github.com/equipo/recicla",
      status: "submitted",
      submittedAt: expect.any(Date),
    });
    expect(await db.select().from(projects)).toHaveLength(1);
  });

  it("guarda los datos del formulario al enviar", async () => {
    const { event, people } = await teamOf(3);
    await saveProject(people[0].id, event, draft());

    const submitted = await submitProject(
      people[0].id,
      event,
      draft({ name: "Recicla CR 2.0" }),
    );

    expect(submitted.name).toBe("Recicla CR 2.0");
  });

  it("no crea el proyecto si el equipo tiene menos de 3 personas", async () => {
    const { event, people } = await teamOf(2);

    await expect(
      submitProject(people[0].id, event, draft()),
    ).rejects.toMatchObject({
      code: "invalid_input",
      fieldErrors: { team: expect.any(String) },
    });
    expect(await db.select().from(projects)).toHaveLength(0);
  });

  it("rechaza enviar sin repositorio y conserva el proyecto enviado", async () => {
    const event = await createEvent();
    const people = await Promise.all([
      createUser(),
      createUser(),
      createUser(),
    ]);
    const { project } = await withProject(
      event.id,
      "submitted",
      people.map((person) => person.id),
    );

    await expect(
      submitProject(
        people[0].id,
        event.id,
        draft({ name: "Otro nombre", repoUrl: "" }),
      ),
    ).rejects.toMatchObject({
      code: "invalid_input",
      fieldErrors: { repoUrl: expect.any(String) },
    });
    expect(await getProjectForTeam(project.teamId)).toEqual(project);
  });

  it("no guarda nada si el envío de un borrador está incompleto", async () => {
    const event = await createEvent();
    const people = await Promise.all([
      createUser(),
      createUser(),
      createUser(),
    ]);
    const { project } = await withProject(
      event.id,
      "draft",
      people.map((person) => person.id),
    );

    await expect(
      submitProject(
        people[0].id,
        event.id,
        draft({ name: "Otro nombre", solution: "" }),
      ),
    ).rejects.toMatchObject({ code: "invalid_input" });
    expect(await getProjectForTeam(project.teamId)).toEqual(project);
  });

  it("al reenviar actualiza submitted_at al último envío", async () => {
    const event = await createEvent();
    const people = await Promise.all([
      createUser(),
      createUser(),
      createUser(),
    ]);
    const previous = new Date(Date.now() - 60_000);
    await withProject(
      event.id,
      "submitted",
      people.map((person) => person.id),
      { submittedAt: previous },
    );

    const resubmitted = await submitProject(people[0].id, event.id, draft());

    expect(resubmitted.status).toBe("submitted");
    expect(resubmitted.submittedAt!.getTime()).toBeGreaterThan(
      previous.getTime(),
    );
  });

  it("rechaza si el evento ya cerró", async () => {
    const event = await createEvent({ closeAt: new Date(Date.now() - 1000) });
    const { people } = await teamOf(3, event.id);

    await expect(
      submitProject(people[0].id, event.id, draft()),
    ).rejects.toMatchObject({
      code: "closed",
    });
  });
});

describe("campos obligatorios", () => {
  const completo = {
    name: "Recicla CR",
    problem: "Sobra comida",
    solution: "Una app",
    repoUrl: "https://github.com/equipo/recicla",
  };

  it("no devuelve errores si todo está completo", () => {
    expect(requiredFieldErrors(completo)).toEqual({});
  });

  it.each(["name", "problem", "solution", "repoUrl"] as const)(
    "marca %s si está vacío",
    (field) => {
      expect(requiredFieldErrors({ ...completo, [field]: "  " })).toEqual({
        [field]: expect.any(String),
      });
    },
  );

  it("marca el repositorio si no es un link http(s)", () => {
    expect(requiredFieldErrors({ ...completo, repoUrl: "ftp://repo" })).toEqual(
      {
        repoUrl: "El repositorio tiene que ser un link http(s).",
      },
    );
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
      memberCount: 2,
    });
  });

  it("devuelve null si la persona no tiene equipo", async () => {
    await createEvent();
    const outsider = await createUser();
    expect(await getProjectForUser(outsider.id)).toBeNull();
  });
});

describe("visibilidad de proyectos", () => {
  it("el admin ve solo los enviados en la galería", async () => {
    const event = await createEvent();
    const [a, b] = await Promise.all([createUser(), createUser()]);
    await withProject(event.id, "draft", [a.id]);
    const dos = await withProject(event.id, "submitted", [b.id]);
    const admin = await createUser({ role: "admin" });

    const visible = await getVisibleProjects({
      userId: admin.id,
      role: "admin",
    });

    expect(visible.map((project) => project.id)).toEqual([dos.project.id]);
  });

  it("el admin puede abrir el detalle de un borrador (lo enlaza /admin/proyectos)", async () => {
    const event = await createEvent();
    const [a] = await Promise.all([createUser()]);
    const uno = await withProject(event.id, "draft", [a.id]);
    const admin = await createUser({ role: "admin" });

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
      await getVisibleProjects({ userId: juez.id, role: "judge" }),
    ).toEqual([]);

    await db
      .insert(judgeAssignments)
      .values({ eventId: event.id, userId: juez.id });

    const visible = await getVisibleProjects({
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

    const visible = await getVisibleProjects({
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

    const visible = await getVisibleProjects({
      userId: a.id,
      role: "participant",
    });

    expect(visible.map((project) => project.id).sort()).toEqual(
      [propio.project.id, otro.project.id].sort(),
    );
  });

  it("después del cierre un juez sin asignar ve los enviados", async () => {
    const event = await createEvent({ closeAt: new Date(Date.now() - 1000) });
    const [a, b] = await Promise.all([createUser(), createUser()]);
    const borrador = await withProject(event.id, "draft", [a.id]);
    const enviado = await withProject(event.id, "submitted", [b.id]);
    const juez = await createUser({ role: "judge" });
    const viewer = { userId: juez.id, role: "judge" as const };

    const visible = await getVisibleProjects(viewer);

    expect(visible.map((project) => project.id)).toEqual([enviado.project.id]);
    expect(await getVisibleProject(viewer, enviado.project.id)).not.toBeNull();
    expect(await getVisibleProject(viewer, borrador.project.id)).toBeNull();
  });

  it("un juez sin asignar no ve nada antes del cierre", async () => {
    const event = await createEvent();
    const [b] = await Promise.all([createUser()]);
    await withProject(event.id, "submitted", [b.id]);
    const juez = await createUser({ role: "judge" });

    expect(
      await getVisibleProjects({ userId: juez.id, role: "judge" }),
    ).toEqual([]);
  });

  it("con estado closed y sin fecha la galería se abre a los participantes", async () => {
    const event = await createEvent({ closeAt: null, status: "closed" });
    const [participante, b, c] = await Promise.all([
      createUser(),
      createUser(),
      createUser(),
    ]);
    const enviado = await withProject(event.id, "submitted", [b.id]);
    await withProject(event.id, "draft", [c.id]);

    const visible = await getVisibleProjects({
      userId: participante.id,
      role: "participant",
    });

    expect(visible.map((project) => project.id)).toEqual([enviado.project.id]);
  });

  it("después del cierre el participante no ve su propio borrador en la galería", async () => {
    const event = await createEvent({ closeAt: new Date(Date.now() - 1000) });
    const [a] = await Promise.all([createUser()]);
    const propio = await withProject(event.id, "draft", [a.id]);
    const viewer = { userId: a.id, role: "participant" as const };

    expect(await getVisibleProjects(viewer)).toEqual([]);
    expect(await getVisibleProject(viewer, propio.project.id)).toBeNull();
  });

  it("antes del cierre el participante ve su propio borrador", async () => {
    const event = await createEvent();
    const [a] = await Promise.all([createUser()]);
    const propio = await withProject(event.id, "draft", [a.id]);

    const visible = await getVisibleProjects({
      userId: a.id,
      role: "participant",
    });

    expect(visible.map((project) => project.id)).toEqual([propio.project.id]);
  });

  it("la galería cambia en el segundo exacto del cierre", async () => {
    const closeAt = new Date(Date.now() + 60_000);
    const event = await createEvent({ closeAt });
    const [a, b] = await Promise.all([createUser(), createUser()]);
    const propio = await withProject(event.id, "submitted", [a.id]);
    const otro = await withProject(event.id, "submitted", [b.id]);
    const viewer = { userId: a.id, role: "participant" as const };

    const antes = await getVisibleProjects(
      viewer,
      new Date(closeAt.getTime() - 1),
    );
    expect(antes.map((project) => project.id)).toEqual([propio.project.id]);

    const alCierre = await getVisibleProjects(viewer, closeAt);
    expect(alCierre.map((project) => project.id).sort()).toEqual(
      [propio.project.id, otro.project.id].sort(),
    );
  });

  it("no deja ver equipos archivados como propios", async () => {
    const event = await createEvent();
    const [a] = await Promise.all([createUser()]);
    await team(event.id, "Archivado", [a.id], { archived: true });

    expect(
      await getVisibleProjects({ userId: a.id, role: "participant" }),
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

    const despuesDelCierre = new Date(row.submissionsCloseAt!.getTime() + 1);
    expect(
      await canViewProject(
        { userId: "x", role: "judge" },
        project,
        row,
        despuesDelCierre,
      ),
    ).toBe(true);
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

describe("regla 12: volver a borrador", () => {
  it("un enviado de un equipo con 2 integrantes vuelve a draft y conserva submitted_at", async () => {
    const event = await createEvent();
    const [a, b] = await Promise.all([createUser(), createUser()]);
    const submittedAt = new Date(Date.now() - 60_000);
    const { team: equipo, project } = await withProject(
      event.id,
      "submitted",
      [a.id, b.id],
      { submittedAt },
    );

    expect(await revertProjectToDraftIfTeamTooSmall(equipo.id)).toBe(true);

    expect(await getProjectForTeam(equipo.id)).toMatchObject({
      id: project.id,
      status: "draft",
      submittedAt,
    });
  });

  it("no toca un enviado si el equipo tiene 3 integrantes", async () => {
    const event = await createEvent();
    const [a, b, c] = await Promise.all([
      createUser(),
      createUser(),
      createUser(),
    ]);
    const { team: equipo, project } = await withProject(event.id, "submitted", [
      a.id,
      b.id,
      c.id,
    ]);

    expect(await revertProjectToDraftIfTeamTooSmall(equipo.id)).toBe(false);

    expect(await getProjectForTeam(equipo.id)).toEqual(project);
  });

  it("un borrador con 2 integrantes sigue en draft sin submitted_at", async () => {
    const event = await createEvent();
    const [a, b] = await Promise.all([createUser(), createUser()]);
    const { team: equipo } = await withProject(event.id, "draft", [a.id, b.id]);

    expect(await revertProjectToDraftIfTeamTooSmall(equipo.id)).toBe(false);

    expect(await getProjectForTeam(equipo.id)).toMatchObject({
      status: "draft",
      submittedAt: null,
    });
  });

  it("un equipo de 2 sin proyecto devuelve false", async () => {
    const { team: equipo } = await teamOf(2);

    expect(await revertProjectToDraftIfTeamTooSmall(equipo.id)).toBe(false);
    expect(await getProjectForTeam(equipo.id)).toBeNull();
  });
});

describe("projectReturnedToDraft", () => {
  it("es true para un draft que ya tenía submitted_at", () => {
    expect(
      projectReturnedToDraft({ status: "draft", submittedAt: new Date() }),
    ).toBe(true);
  });

  it("es false para un draft que nunca se envió", () => {
    expect(projectReturnedToDraft({ status: "draft", submittedAt: null })).toBe(
      false,
    );
  });

  it("es false para un proyecto enviado", () => {
    expect(
      projectReturnedToDraft({ status: "submitted", submittedAt: new Date() }),
    ).toBe(false);
  });

  it("es false si el equipo no tiene proyecto", () => {
    expect(projectReturnedToDraft(null)).toBe(false);
  });
});

describe("submitChecklist", () => {
  const completo = {
    name: "Recicla CR",
    problem: "Sobra comida",
    solution: "Una app",
    repoUrl: "https://github.com/equipo/recicla",
  };

  it("marca los 5 requisitos en orden con 3 integrantes", () => {
    expect(
      submitChecklist({ ...completo, memberCount: 3 }).map(({ label, ok }) => [
        label,
        ok,
      ]),
    ).toEqual([
      ["Nombre del proyecto", true],
      ["Problema", true],
      ["Solución", true],
      ["Repositorio con URL válida", true],
      ["Equipo de 3 a 6 personas", true],
    ]);
  });

  it("marca el repositorio si la URL no es http(s)", () => {
    const checklist = submitChecklist({
      ...completo,
      repoUrl: "ftp://x",
      memberCount: 3,
    });

    expect(checklist.find((item) => item.key === "repoUrl")?.ok).toBe(false);
  });

  it.each([2, 7])("marca el equipo con %i integrantes", (memberCount) => {
    const checklist = submitChecklist({ ...completo, memberCount });

    expect(checklist.find((item) => item.key === "team")?.ok).toBe(false);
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
