import { asc, eq } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import { db } from "@/lib/db";
import {
  criteria,
  events,
  judgeAssignments,
  projects,
  scores,
  teamMembers,
  teams,
} from "@/lib/db/schema";
import {
  assignJudge,
  closeScoring,
  getJudgeProjects,
  getProjectAverages,
  getProjectCriteriaAverages,
  getScoringProject,
  listJudgesForEvent,
  saveScores,
  scoringIsOpen,
} from "@/lib/judging/service";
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

let counter = 0;

async function judge(eventId: string, assigned = true) {
  const user = await createUser({ role: "judge" });
  if (assigned) {
    await db.insert(judgeAssignments).values({ eventId, userId: user.id });
  }
  return user;
}

async function submitProject(
  eventId: string,
  status: "draft" | "submitted" = "submitted",
  teamName?: string,
) {
  counter += 1;
  const name = teamName ?? `Equipo ${counter}`;
  const author = await createUser();
  const [team] = await db
    .insert(teams)
    .values({
      eventId,
      name,
      inviteCode: `JUD${String(counter).padStart(5, "0")}`,
      createdBy: author.id,
    })
    .returning();
  await db
    .insert(teamMembers)
    .values({ teamId: team.id, userId: author.id, role: "lead" });
  const [project] = await db
    .insert(projects)
    .values({
      teamId: team.id,
      eventId,
      name: `Proyecto ${counter}`,
      problem: "Problema",
      solution: "Solución",
      repoUrl: "https://github.com/equipo/proyecto",
      status,
      submittedAt: status === "submitted" ? new Date() : null,
    })
    .returning();
  return { team, project };
}

async function withCriteria(eventId: string, names = ["Problema", "Solución"]) {
  const rows = [];
  for (const [index, name] of names.entries()) {
    const [row] = await db
      .insert(criteria)
      .values({ eventId, name, order: index + 1 })
      .returning();
    rows.push(row);
  }
  return rows;
}

describe("lista de proyectos del juez", () => {
  it("sin asignación no ve nada", async () => {
    const event = await createEvent();
    await submitProject(event.id);
    const juez = await judge(event.id, false);

    expect(await getJudgeProjects(juez.id)).toEqual([]);
  });

  it("solo ve proyectos enviados del evento actual", async () => {
    const event = await createEvent();
    const otro = await createEvent({ status: "closed" });
    const enviado = await submitProject(event.id, "submitted", "Alfa");
    await submitProject(event.id, "draft", "Beta");
    await submitProject(otro.id, "submitted", "Gamma");
    const juez = await judge(event.id);

    const list = await getJudgeProjects(juez.id);

    expect(list.map((row) => row.project.id)).toEqual([enviado.project.id]);
    expect(list[0].teamName).toBe("Alfa");
  });

  it("indica cuántos criterios lleva calificados", async () => {
    const event = await createEvent();
    const [problema, solucion] = await withCriteria(event.id);
    const { project } = await submitProject(event.id);
    const juez = await judge(event.id);

    let [row] = await getJudgeProjects(juez.id);
    expect(row).toMatchObject({ criteriaCount: 2, scoredCount: 0 });

    await saveScores(juez.id, project.id, [
      { criterionId: problema.id, value: 4, comment: "" },
    ]);

    [row] = await getJudgeProjects(juez.id);
    expect(row).toMatchObject({ criteriaCount: 2, scoredCount: 1 });

    await saveScores(juez.id, project.id, [
      { criterionId: solucion.id, value: 5, comment: "" },
    ]);

    [row] = await getJudgeProjects(juez.id);
    expect(row).toMatchObject({ criteriaCount: 2, scoredCount: 2 });
  });
});

describe("calificar un proyecto", () => {
  it("devuelve criterios y notas propias", async () => {
    const event = await createEvent();
    const [problema] = await withCriteria(event.id, ["Problema"]);
    const { project } = await submitProject(event.id);
    const juez = await judge(event.id);
    await db.insert(scores).values({
      projectId: project.id,
      judgeId: juez.id,
      criterionId: problema.id,
      value: 4,
      comment: "Buen pitch",
    });

    const data = await getScoringProject(juez.id, project.id);

    expect(data?.criteria.map((row) => row.name)).toEqual(["Problema"]);
    expect(data?.scores).toHaveLength(1);
    expect(data?.scores[0]).toMatchObject({ value: 4, comment: "Buen pitch" });
  });

  it("no devuelve proyectos en draft ni sin asignación", async () => {
    const event = await createEvent();
    await withCriteria(event.id);
    const borrador = await submitProject(event.id, "draft");
    const juez = await judge(event.id);
    const sinAsignar = await judge(event.id, false);
    const { project } = await submitProject(event.id);

    expect(await getScoringProject(juez.id, borrador.project.id)).toBeNull();
    expect(await getScoringProject(sinAsignar.id, project.id)).toBeNull();
  });

  it("inserta notas nuevas y actualiza las existentes", async () => {
    const event = await createEvent();
    const [problema, solucion] = await withCriteria(event.id);
    const { project } = await submitProject(event.id);
    const juez = await judge(event.id);

    await saveScores(juez.id, project.id, [
      { criterionId: problema.id, value: 3, comment: "" },
      { criterionId: solucion.id, value: 5, comment: "Muy claro" },
    ]);

    expect(
      await db.select().from(scores).where(eq(scores.projectId, project.id)),
    ).toHaveLength(2);

    await saveScores(juez.id, project.id, [
      { criterionId: problema.id, value: 5, comment: "Mejoró" },
    ]);

    const rows = await db
      .select()
      .from(scores)
      .where(eq(scores.projectId, project.id))
      .orderBy(asc(scores.criterionId));
    expect(rows.find((row) => row.criterionId === problema.id)).toMatchObject({
      value: 5,
      comment: "Mejoró",
    });
  });

  it("rechaza notas fuera de 1 a 5 y criterios ajenos", async () => {
    const event = await createEvent();
    const otro = await createEvent({ status: "closed" });
    const [problema] = await withCriteria(event.id);
    const [ajeno] = await withCriteria(otro.id);
    const { project } = await submitProject(event.id);
    const juez = await judge(event.id);

    await expect(
      saveScores(juez.id, project.id, [
        { criterionId: problema.id, value: 0, comment: "" },
      ]),
    ).rejects.toMatchObject({ code: "invalid_score" });

    await expect(
      saveScores(juez.id, project.id, [
        { criterionId: ajeno.id, value: 4, comment: "" },
      ]),
    ).rejects.toMatchObject({ code: "not_found" });
  });

  it("no deja calificar si la calificación cerró", async () => {
    const event = await createEvent();
    const [problema] = await withCriteria(event.id);
    const { project } = await submitProject(event.id);
    const juez = await judge(event.id);
    await db
      .update(events)
      .set({ scoringClosedAt: new Date(Date.now() - 1000) })
      .where(eq(events.id, event.id));

    await expect(
      saveScores(juez.id, project.id, [
        { criterionId: problema.id, value: 4, comment: "" },
      ]),
    ).rejects.toMatchObject({ code: "closed" });
  });
});

describe("promedios y cierre", () => {
  it("calcula promedio y cantidad de jueces por proyecto", async () => {
    const event = await createEvent();
    const [problema, solucion] = await withCriteria(event.id);
    const { project } = await submitProject(event.id);
    const juezA = await judge(event.id);
    const juezB = await judge(event.id);
    await db.insert(scores).values([
      {
        projectId: project.id,
        judgeId: juezA.id,
        criterionId: problema.id,
        value: 2,
      },
      {
        projectId: project.id,
        judgeId: juezA.id,
        criterionId: solucion.id,
        value: 4,
      },
      {
        projectId: project.id,
        judgeId: juezB.id,
        criterionId: problema.id,
        value: 3,
      },
      {
        projectId: project.id,
        judgeId: juezB.id,
        criterionId: solucion.id,
        value: 5,
      },
    ]);

    const [row] = await getProjectAverages(event.id);

    expect(row).toMatchObject({
      projectId: project.id,
      judges: 2,
      average: 3.5,
    });
  });

  it("solo considera proyectos enviados", async () => {
    const event = await createEvent();
    await submitProject(event.id, "draft");
    await submitProject(event.id, "submitted");

    expect(await getProjectAverages(event.id)).toHaveLength(1);
  });

  it("calcula el promedio de cada criterio por proyecto", async () => {
    const event = await createEvent();
    const [problema, solucion] = await withCriteria(event.id);
    const { project } = await submitProject(event.id);
    const juezA = await judge(event.id);
    const juezB = await judge(event.id);
    await db.insert(scores).values([
      {
        projectId: project.id,
        judgeId: juezA.id,
        criterionId: problema.id,
        value: 2,
      },
      {
        projectId: project.id,
        judgeId: juezB.id,
        criterionId: problema.id,
        value: 4,
      },
      {
        projectId: project.id,
        judgeId: juezA.id,
        criterionId: solucion.id,
        value: 5,
      },
    ]);

    const rows = await getProjectCriteriaAverages(event.id);

    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatchObject({
      projectId: project.id,
      criterionName: "Problema",
      average: 3,
      judges: 2,
    });
    expect(rows[1]).toMatchObject({
      criterionName: "Solución",
      average: 5,
      judges: 1,
    });
  });

  it("scoringIsOpen usa scoring_closed_at", () => {
    expect(scoringIsOpen({ scoringClosedAt: null })).toBe(true);
    expect(
      scoringIsOpen({ scoringClosedAt: new Date(Date.now() + 60_000) }),
    ).toBe(true);
    expect(
      scoringIsOpen({ scoringClosedAt: new Date(Date.now() - 60_000) }),
    ).toBe(false);
  });

  it("solo un admin asigna jueces y cierra la calificación", async () => {
    const event = await createEvent();
    const admin = await createUser({ role: "admin" });
    const juez = await createUser({ role: "judge" });
    const participante = await createUser();

    await assignJudge(admin.id, event.id, juez.id);
    const assigned = await db
      .select()
      .from(judgeAssignments)
      .where(eq(judgeAssignments.userId, juez.id));
    expect(assigned).toHaveLength(1);

    await expect(assignJudge(juez.id, event.id, juez.id)).rejects.toMatchObject(
      { code: "not_assigned" },
    );
    await expect(
      assignJudge(admin.id, event.id, participante.id),
    ).rejects.toMatchObject({ code: "not_assigned" });

    await closeScoring(event.id, admin.id);
    const [row] = await db.select().from(events).where(eq(events.id, event.id));
    expect(row.scoringClosedAt).toBeInstanceOf(Date);

    await expect(closeScoring(event.id, juez.id)).rejects.toMatchObject({
      code: "not_assigned",
    });
  });
});

describe("lista de jueces del admin", () => {
  it("marca quién está asignado al evento", async () => {
    const event = await createEvent();
    const asignada = await judge(event.id);
    const sinAsignar = await judge(event.id, false);
    await createUser();
    await createUser({ role: "admin" });

    const rows = await listJudgesForEvent(event.id);
    const byId = new Map(rows.map((row) => [row.id, row]));

    expect(rows).toHaveLength(2);
    expect(byId.get(asignada.id)?.assigned).toBe(true);
    expect(byId.get(sinAsignar.id)?.assigned).toBe(false);
  });
});

describe("dos jueces", () => {
  it("cada juez ve solo sus propias notas", async () => {
    const event = await createEvent();
    const [problema] = await withCriteria(event.id);
    const { project } = await submitProject(event.id);
    const juezA = await judge(event.id);
    const juezB = await judge(event.id);

    await saveScores(juezA.id, project.id, [
      { criterionId: problema.id, value: 2, comment: "" },
    ]);
    await saveScores(juezB.id, project.id, [
      { criterionId: problema.id, value: 5, comment: "" },
    ]);

    const dataA = await getScoringProject(juezA.id, project.id);
    const dataB = await getScoringProject(juezB.id, project.id);

    expect(dataA?.scores).toHaveLength(1);
    expect(dataA?.scores[0]).toMatchObject({ value: 2, judgeId: juezA.id });
    expect(dataB?.scores).toHaveLength(1);
    expect(dataB?.scores[0]).toMatchObject({ value: 5, judgeId: juezB.id });
  });

  it("la nota de un juez no pisa la de otro", async () => {
    const event = await createEvent();
    const [problema] = await withCriteria(event.id);
    const { project } = await submitProject(event.id);
    const juezA = await judge(event.id);
    const juezB = await judge(event.id);

    await saveScores(juezA.id, project.id, [
      { criterionId: problema.id, value: 3, comment: "" },
    ]);
    await saveScores(juezB.id, project.id, [
      { criterionId: problema.id, value: 5, comment: "" },
    ]);
    await saveScores(juezA.id, project.id, [
      { criterionId: problema.id, value: 4, comment: "" },
    ]);

    const rows = await db
      .select()
      .from(scores)
      .where(eq(scores.projectId, project.id));
    expect(rows).toHaveLength(2);
    expect(rows.find((row) => row.judgeId === juezA.id)?.value).toBe(4);
    expect(rows.find((row) => row.judgeId === juezB.id)?.value).toBe(5);
  });

  it("un participante no puede ver ni guardar notas", async () => {
    const event = await createEvent();
    const [problema] = await withCriteria(event.id);
    const { project } = await submitProject(event.id);
    await judge(event.id);
    const participante = await createUser();

    expect(await getScoringProject(participante.id, project.id)).toBeNull();
    await expect(
      saveScores(participante.id, project.id, [
        { criterionId: problema.id, value: 4, comment: "" },
      ]),
    ).rejects.toMatchObject({ code: "not_assigned" });
  });

  it("después del cierre ningún juez cambia sus notas y las anteriores quedan", async () => {
    const event = await createEvent();
    const [problema] = await withCriteria(event.id);
    const { project } = await submitProject(event.id);
    const juezA = await judge(event.id);
    const admin = await createUser({ role: "admin" });

    await saveScores(juezA.id, project.id, [
      { criterionId: problema.id, value: 3, comment: "" },
    ]);
    await closeScoring(event.id, admin.id);

    await expect(
      saveScores(juezA.id, project.id, [
        { criterionId: problema.id, value: 5, comment: "" },
      ]),
    ).rejects.toMatchObject({ code: "closed" });

    const [row] = await db
      .select()
      .from(scores)
      .where(eq(scores.projectId, project.id));
    expect(row.value).toBe(3);
  });

  it("cerrar la calificación dos veces no mueve la fecha de cierre", async () => {
    const event = await createEvent();
    const admin = await createUser({ role: "admin" });
    const closedAt = new Date("2026-12-01T00:00:00.000Z");
    await db
      .update(events)
      .set({ scoringClosedAt: closedAt })
      .where(eq(events.id, event.id));

    await closeScoring(event.id, admin.id);

    const [row] = await db.select().from(events).where(eq(events.id, event.id));
    expect(row.scoringClosedAt?.getTime()).toBe(closedAt.getTime());
  });

  it("no devuelve nada si el proyecto no existe", async () => {
    const event = await createEvent();
    await withCriteria(event.id);
    const juez = await judge(event.id);

    expect(await getScoringProject(juez.id, crypto.randomUUID())).toBeNull();
  });
});
