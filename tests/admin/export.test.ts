import { sql } from "drizzle-orm";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

import {
  exportDate,
  exportDateTime,
  exportFileName,
  isExportKind,
  participantsCsv,
  projectsCsv,
  scoresCsv,
  teamsCsv,
  toCsv,
} from "@/lib/admin/export";
import { db } from "@/lib/db";
import {
  consents,
  criteria,
  profiles,
  projects,
  scores,
  teamMembers,
  teams,
} from "@/lib/db/schema";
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

/** Filas del CSV sin BOM, respetando comillas, comas y saltos escapados. */
function parse(csv: string): string[][] {
  expect(csv.startsWith("﻿")).toBe(true);
  const text = csv.slice(1);
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        cell += char;
      }
      continue;
    }
    if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\r" && text[i + 1] === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      i += 1;
    } else {
      cell += char;
    }
  }
  if (cell !== "" || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}

let counter = 0;

async function person(
  name: string,
  {
    consent,
    ...profile
  }: { consent?: boolean } & Partial<typeof profiles.$inferInsert> = {},
) {
  const user = await createUser({ name });
  await db.insert(profiles).values({
    userId: user.id,
    username: `u${(counter += 1)}`,
    ...profile,
  });
  if (consent !== undefined) {
    await db.insert(consents).values({
      userId: user.id,
      type: "share_with_sponsors",
      accepted: consent,
      acceptedAt: consent ? new Date() : null,
    });
  }
  return user;
}

async function team(eventId: string, name: string, memberIds: string[]) {
  const [created] = await db
    .insert(teams)
    .values({
      eventId,
      name,
      inviteCode: `CODE${String((counter += 1)).padStart(4, "0")}`,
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

describe("formato CSV", () => {
  it("lleva BOM, separa filas con CRLF y escapa comillas, comas y saltos", () => {
    const csv = toCsv([
      ["a", 'dice "hola"', "uno, dos"],
      ["línea\nnueva", null, 3],
    ]);
    expect(csv).toBe('﻿a,"dice ""hola""","uno, dos"\r\n"línea\nnueva",,3');
  });

  it("no deja que Excel lea una celda como fórmula", () => {
    expect(toCsv([["=1+1", "+50", "-2", "@SUMA(A1)", "normal"]])).toBe(
      "﻿'=1+1,'+50,'-2,'@SUMA(A1),normal",
    );
  });

  it("nombra el archivo con la fecha de Costa Rica", () => {
    // 2026-12-16 02:00 UTC todavía es 15 de diciembre en Costa Rica (UTC-6).
    const now = new Date("2026-12-16T02:00:00Z");
    expect(exportDate(now)).toBe("2026-12-15");
    expect(exportFileName("participantes", false, now)).toBe(
      "participantes-2026-12-15.csv",
    );
    expect(exportFileName("equipos", true, now)).toBe(
      "equipos-con-consentimiento-2026-12-15.csv",
    );
    expect(exportFileName("proyectos", true, now)).toBe(
      "proyectos-con-consentimiento-2026-12-15.csv",
    );
    expect(exportFileName("notas", false, now)).toBe("notas-2026-12-15.csv");
    expect(exportFileName("notas", true, now)).toBe("notas-2026-12-15.csv");
  });

  it("formatea fecha y hora de envío en Costa Rica, no en UTC", () => {
    expect(exportDateTime(new Date("2026-12-10T12:00:00Z"))).toBe(
      "2026-12-10 06:00",
    );
    // 02:30 UTC del 11 todavía es 10 de diciembre a las 20:30 en Costa Rica.
    expect(exportDateTime(new Date("2026-12-11T02:30:00Z"))).toBe(
      "2026-12-10 20:30",
    );
  });

  it("solo acepta los archivos que existen", () => {
    expect(isExportKind("participantes")).toBe(true);
    expect(isExportKind("equipos")).toBe(true);
    expect(isExportKind("proyectos")).toBe(true);
    expect(isExportKind("notas")).toBe(true);
    expect(isExportKind("otro")).toBe(false);
  });
});

describe("participantes", () => {
  it("trae las columnas del plan, el equipo del evento y el consentimiento", async () => {
    const event = await createEvent();
    const otro = await createEvent();
    const ana = await person("Ana Núñez", {
      consent: true,
      city: "San José",
      organization: "UCR",
      skills: ["React", "Diseño"],
      githubUrl: "https://github.com/ana",
      portfolioUrl: "https://ana.dev",
    });
    const beto = await person("Beto Solís", { consent: false });
    await team(event.id, "Las Tildes", [ana.id]);
    await team(otro.id, "Otro evento", [beto.id]);
    await createUser({ name: "Jueza", role: "judge" });
    await createUser({ name: "Admin", role: "admin" });

    const rows = parse(await participantsCsv(event.id));

    expect(rows[0]).toEqual([
      "Nombre",
      "Correo",
      "Usuario",
      "Ciudad",
      "Organización",
      "Habilidades",
      "Links",
      "Equipo",
      "Consentimiento",
    ]);
    expect(rows).toHaveLength(3);
    expect(rows[1]).toEqual([
      "Ana Núñez",
      ana.email,
      expect.stringMatching(/^u\d+$/),
      "San José",
      "UCR",
      "React; Diseño",
      "https://github.com/ana https://ana.dev",
      "Las Tildes",
      "Sí",
    ]);
    expect(rows[2]).toEqual([
      "Beto Solís",
      beto.email,
      expect.any(String),
      "",
      "",
      "",
      "",
      "",
      "No",
    ]);
  });

  it("con el filtro deja fuera a quien no aceptó o nunca respondió", async () => {
    const event = await createEvent();
    await person("Sí acepta", { consent: true });
    await person("No acepta", { consent: false });
    await person("Sin respuesta");

    const rows = parse(await participantsCsv(event.id, { onlyConsent: true }));

    expect(rows.slice(1).map((row) => row[0])).toEqual(["Sí acepta"]);
  });

  it("ordena en español: las tildes no mandan a nadie al final", async () => {
    const event = await createEvent();
    await person("Zoe");
    await person("Ángela");
    await person("beto");
    await team(event.id, "Zeta", [(await person("Uno")).id]);
    await team(event.id, "Ñandú", [(await person("Dos")).id]);
    await team(event.id, "Águila", [(await person("Tres")).id]);

    const names = parse(await participantsCsv(event.id))
      .slice(1)
      .map((row) => row[0]);
    const teamNames = parse(await teamsCsv(event.id))
      .slice(1)
      .map((row) => row[0]);

    expect(names).toEqual(["Ángela", "beto", "Dos", "Tres", "Uno", "Zoe"]);
    expect(teamNames).toEqual(["Águila", "Ñandú", "Zeta"]);
  });

  it("no muestra equipos archivados", async () => {
    const event = await createEvent();
    const ana = await person("Ana");
    const archivado = await team(event.id, "Archivado", [ana.id]);
    await db
      .update(teams)
      .set({ archivedAt: new Date() })
      .where(sql`${teams.id} = ${archivado.id}`);

    const rows = parse(await participantsCsv(event.id));

    expect(rows[1][7]).toBe("");
  });
});

describe("equipos", () => {
  it("trae integrantes con correo, cantidad y estado del proyecto", async () => {
    const event = await createEvent();
    const [ana, beto, caro] = await Promise.all([
      person("Ana", { consent: true }),
      person("Beto", { consent: false }),
      person("Caro", { consent: true }),
    ]);
    const conProyecto = await team(event.id, "Alfa", [ana.id, beto.id]);
    await team(event.id, "Beta", [caro.id]);
    await db.insert(projects).values({
      teamId: conProyecto.id,
      eventId: event.id,
      name: "Proyecto enviado",
      status: "submitted",
    });

    const rows = parse(await teamsCsv(event.id));

    expect(rows).toEqual([
      ["Equipo", "Integrantes", "Cantidad", "Estado del proyecto"],
      ["Alfa", `Ana <${ana.email}>; Beto <${beto.email}>`, "2", "Enviado"],
      ["Beta", `Caro <${caro.email}>`, "1", "Sin proyecto"],
    ]);
  });

  it("con el filtro solo lista integrantes que aceptaron, la cantidad es la real", async () => {
    const event = await createEvent();
    const ana = await person("Ana", { consent: true });
    const beto = await person("Beto", { consent: false });
    await team(event.id, "Alfa", [ana.id, beto.id]);

    const rows = parse(await teamsCsv(event.id, { onlyConsent: true }));

    expect(rows[1]).toEqual([
      "Alfa",
      `Ana <${ana.email}>`,
      "2",
      "Sin proyecto",
    ]);
  });

  it("sin evento solo trae el encabezado", async () => {
    expect(parse(await teamsCsv(null))).toHaveLength(1);
  });
});

describe("proyectos y notas de jueces", () => {
  async function projectWithJudge() {
    const event = await createEvent();
    const ana = await person("Ana", { consent: true });
    const beto = await person("Beto", { consent: false });
    const equipo = await team(event.id, "Alfa", [ana.id, beto.id]);
    const [project] = await db
      .insert(projects)
      .values({
        teamId: equipo.id,
        eventId: event.id,
        name: "Recicla CR",
        problem: "Sobra comida",
        solution: "App de rescate",
        repoUrl: "https://github.com/equipo/recicla",
        status: "submitted",
        submittedAt: new Date("2026-12-10T12:00:00Z"),
      })
      .returning();
    const [problem] = await db
      .insert(criteria)
      .values({ eventId: event.id, name: "Problema", order: 1 })
      .returning();
    const [solution] = await db
      .insert(criteria)
      .values({ eventId: event.id, name: "Solución", order: 2 })
      .returning();
    const judge = await createUser({ name: "Jueza", role: "judge" });
    await db.insert(scores).values({
      projectId: project.id,
      judgeId: judge.id,
      criterionId: problem.id,
      value: 4,
      comment: "Buen pitch",
    });
    return { event, project, judge, ana, beto, problem, solution };
  }

  it("proyectos trae integrantes, links, estado, hora de Costa Rica y una columna por criterio", async () => {
    const { event, ana, beto } = await projectWithJudge();

    const rows = parse(await projectsCsv(event.id));

    expect(rows[0]).toEqual([
      "Proyecto",
      "Equipo",
      "Integrantes con correo",
      "Problema",
      "Solución",
      "Repositorio",
      "Demo",
      "Video",
      "Diapositivas",
      "Estado",
      "Fecha de envío",
      "Promedio",
      "Problema",
      "Solución",
    ]);
    expect(rows[1]).toEqual([
      "Recicla CR",
      "Alfa",
      `Ana <${ana.email}>; Beto <${beto.email}>`,
      "Sobra comida",
      "App de rescate",
      "https://github.com/equipo/recicla",
      "",
      "",
      "",
      "Enviado",
      "2026-12-10 06:00",
      "4",
      "4",
      "",
    ]);
  });

  it("deja vacías las columnas de criterio si el proyecto no tiene notas", async () => {
    const event = await createEvent();
    const ana = await person("Ana", { consent: true });
    const equipo = await team(event.id, "Alfa", [ana.id]);
    await db.insert(projects).values({
      teamId: equipo.id,
      eventId: event.id,
      name: "Sin notas",
      status: "submitted",
      submittedAt: new Date("2026-12-11T02:30:00Z"),
    });
    await db.insert(criteria).values([
      { eventId: event.id, name: "Problema", order: 1 },
      { eventId: event.id, name: 'Impacto, "social"', order: 2 },
    ]);

    const rows = parse(await projectsCsv(event.id));

    expect(rows[0].slice(-2)).toEqual(["Problema", 'Impacto, "social"']);
    expect(rows[1][10]).toBe("2026-12-10 20:30");
    expect(rows[1].slice(-2)).toEqual(["", ""]);
  });

  it("sin criterios cargados deja la columna Notas vacía", async () => {
    const event = await createEvent();
    const ana = await person("Ana");
    const equipo = await team(event.id, "Alfa", [ana.id]);
    await db.insert(projects).values({
      teamId: equipo.id,
      eventId: event.id,
      name: "Borrador",
      status: "draft",
    });

    const rows = parse(await projectsCsv(event.id));

    expect(rows[0].at(-1)).toBe("Notas");
    expect(rows[1].at(-1)).toBe("");
    expect(rows[1][10]).toBe("");
  });

  it("con el filtro deja solo integrantes que aceptaron", async () => {
    const { event, ana } = await projectWithJudge();

    const rows = parse(await projectsCsv(event.id, { onlyConsent: true }));

    expect(rows[1][2]).toBe(`Ana <${ana.email}>`);
  });

  it("notas trae juez, criterio, nota, comentario y promedio", async () => {
    const { event, project, judge, ana } = await projectWithJudge();

    const rows = parse(await scoresCsv(event.id));

    expect(rows[0]).toEqual([
      "Proyecto",
      "Juez",
      "Correo del juez",
      "Criterio",
      "Nota",
      "Comentario",
      "Promedio del proyecto",
    ]);
    expect(rows[1]).toEqual([
      "Recicla CR",
      "Jueza",
      judge.email,
      "Problema",
      "4",
      "Buen pitch",
      "4",
    ]);
    expect(project.id).toBeTruthy();
    expect(ana.id).toBeTruthy();
  });

  it("sin evento solo trae el encabezado", async () => {
    expect(parse(await projectsCsv(null))).toHaveLength(1);
    expect(parse(await scoresCsv(null))).toHaveLength(1);
  });
});
