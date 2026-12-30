import { and, asc, eq, sql } from "drizzle-orm";

import { db } from "@/lib/db";
import {
  consents,
  criteria,
  profiles,
  projects,
  scores,
  users,
} from "@/lib/db/schema";
import { listCriteria } from "@/lib/db/queries/judging";
import {
  getProjectAverages,
  getProjectCriteriaAverages,
} from "@/lib/judging/service";
import {
  listAdminProjects,
  listParticipantEmailsForProject,
} from "@/lib/projects/service";
import { listTeamsWithMembers, type ProjectStatus } from "./teams";

/**
 * Exportaciones CSV del panel de admin (#33 y #35). CSV en UTF-8 con BOM para
 * que Excel muestre bien las tildes. Quien llama revisa antes el rol `admin`.
 */

export type ExportKind = "participantes" | "equipos" | "proyectos" | "notas";

export const EXPORT_KINDS: readonly ExportKind[] = [
  "participantes",
  "equipos",
  "proyectos",
  "notas",
];

export function isExportKind(value: string): value is ExportKind {
  return (EXPORT_KINDS as readonly string[]).includes(value);
}

const BOM = "﻿";

/**
 * Una celda que empieza con = + - @ (o tab/retorno) Excel la toma como
 * fórmula. Se le antepone un apóstrofo para que quede como texto.
 */
function csvCell(value: string | number | null | undefined): string {
  let text = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function toCsv(rows: (string | number | null | undefined)[][]): string {
  return BOM + rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
}

const COSTA_RICA = "America/Costa_Rica";

/** Fecha de hoy en Costa Rica, como 2026-12-15. */
export function exportDate(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: COSTA_RICA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/**
 * Fecha y hora en Costa Rica, como `2026-12-10 06:00`. Formato estable para
 * Excel: se puede ordenar y no depende de la zona del servidor (UTC).
 */
export function exportDateTime(date: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: COSTA_RICA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")} ${value("hour")}:${value("minute")}`;
}

export function exportFileName(
  kind: ExportKind,
  onlyConsent: boolean,
  now = new Date(),
): string {
  // Las notas de jueces no filtran por consentimiento: el nombre no debe
  // decir "con-consentimiento" aunque la casilla de /admin/exportar esté marcada.
  const suffix = onlyConsent && kind !== "notas" ? "-con-consentimiento" : "";
  return `${kind}${suffix}-${exportDate(now)}.csv`;
}

/** Promedio listo para CSV: vacío si no hay nota, si no con hasta 2 decimales. */
function csvAverage(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "";
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

type ExportOptions = { onlyConsent?: boolean };

/** Orden alfabético en español: "Ángela" va con la A, no al final. */
const byName = new Intl.Collator("es", { sensitivity: "base" }).compare;

const consentAccepted = sql<boolean>`coalesce(${consents.accepted}, false)`;

export async function participantsCsv(
  eventId: string | null,
  { onlyConsent = false }: ExportOptions = {},
): Promise<string> {
  const teamName = eventId
    ? sql<string | null>`(
        select t.name from team_members tm
        inner join teams t on t.id = tm.team_id
        where tm.user_id = ${users.id}
          and t.event_id = ${eventId}
          and t.archived_at is null
        limit 1
      )`
    : sql<string | null>`null`;

  const rows = await db
    .select({
      name: users.name,
      email: users.email,
      username: profiles.username,
      city: profiles.city,
      organization: profiles.organization,
      skills: profiles.skills,
      githubUrl: profiles.githubUrl,
      linkedinUrl: profiles.linkedinUrl,
      portfolioUrl: profiles.portfolioUrl,
      teamName,
      consent: consentAccepted,
    })
    .from(users)
    .leftJoin(profiles, eq(profiles.userId, users.id))
    .leftJoin(
      consents,
      and(
        eq(consents.userId, users.id),
        eq(consents.type, "share_with_sponsors"),
      ),
    )
    .where(
      and(
        eq(users.role, "participant"),
        onlyConsent ? sql`${consentAccepted} = true` : undefined,
      ),
    )
    .orderBy(asc(users.email));
  rows.sort((a, b) => byName(a.name, b.name));

  return toCsv([
    [
      "Nombre",
      "Correo",
      "Usuario",
      "Ciudad",
      "Organización",
      "Habilidades",
      "Links",
      "Equipo",
      "Consentimiento",
    ],
    ...rows.map((row) => [
      row.name,
      row.email,
      row.username,
      row.city,
      row.organization,
      (row.skills ?? []).join("; "),
      [row.githubUrl, row.linkedinUrl, row.portfolioUrl]
        .filter(Boolean)
        .join(" "),
      row.teamName,
      row.consent ? "Sí" : "No",
    ]),
  ]);
}

const PROJECT_STATUS_TEXT: Record<ProjectStatus, string> = {
  submitted: "Enviado",
  draft: "Borrador",
  none: "Sin proyecto",
};

/**
 * Con "solo con consentimiento", la lista de integrantes deja fuera a quien no
 * aceptó compartir sus datos; la cantidad sigue siendo la real del equipo.
 */
/** IDs de quienes aceptaron compartir sus datos con patrocinadores. */
async function consentingUserIds(): Promise<Set<string>> {
  const rows = await db
    .select({ userId: consents.userId })
    .from(consents)
    .where(
      and(
        eq(consents.type, "share_with_sponsors"),
        eq(consents.accepted, true),
      ),
    );
  return new Set(rows.map((row) => row.userId));
}

export async function teamsCsv(
  eventId: string | null,
  { onlyConsent = false }: ExportOptions = {},
): Promise<string> {
  const teams = eventId ? await listTeamsWithMembers(eventId) : [];
  teams.sort((a, b) => byName(a.name, b.name));

  const allowed = onlyConsent ? await consentingUserIds() : null;

  return toCsv([
    ["Equipo", "Integrantes", "Cantidad", "Estado del proyecto"],
    ...teams.map((team) => [
      team.name,
      team.members
        .filter((member) => !allowed || allowed.has(member.userId))
        .map((member) => `${member.name} <${member.email}>`)
        .join("; "),
      team.members.length,
      PROJECT_STATUS_TEXT[team.projectStatus ?? "none"],
    ]),
  ]);
}

/** Proyectos con integrantes, links, promedio y una columna por criterio (#35). */
export async function projectsCsv(
  eventId: string | null,
  { onlyConsent = false }: ExportOptions = {},
): Promise<string> {
  if (!eventId) return toCsv([["Proyecto"]]);

  const rows = await listAdminProjects(eventId);
  const averages = new Map(
    (await getProjectAverages(eventId)).map((row) => [
      row.projectId,
      row.average,
    ]),
  );
  const eventCriteria = await listCriteria(eventId);
  const criteriaAverages = await getProjectCriteriaAverages(eventId);
  const averageByProjectCriterion = new Map(
    criteriaAverages.map((row) => [
      `${row.projectId}:${row.criterionId}`,
      row.average,
    ]),
  );
  const allowed = onlyConsent ? await consentingUserIds() : null;

  const teamMembers = await Promise.all(
    rows.map(async (row) => ({
      teamId: row.project.teamId,
      members: await listParticipantEmailsForProject(row.project.teamId),
    })),
  );
  const membersByTeam = new Map(
    teamMembers.map((row) => [
      row.teamId,
      row.members
        .filter((member) => !allowed || allowed.has(member.userId))
        .map((member) => `${member.name} <${member.email}>`)
        .join("; "),
    ]),
  );

  // Plan B: una columna por criterio, en el orden oficial. Si no hay criterios
  // cargados, se deja la columna vacía "Notas" para anotar a mano.
  const criterionHeaders =
    eventCriteria.length > 0
      ? eventCriteria.map((criterion) => criterion.name)
      : ["Notas"];

  return toCsv([
    [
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
      ...criterionHeaders,
    ],
    ...rows.map((row) => [
      row.project.name,
      row.teamName,
      membersByTeam.get(row.project.teamId) ?? "",
      row.project.problem,
      row.project.solution,
      row.project.repoUrl,
      row.project.demoUrl,
      row.project.videoUrl,
      row.project.slidesUrl,
      row.project.status === "submitted" ? "Enviado" : "Borrador",
      row.project.submittedAt ? exportDateTime(row.project.submittedAt) : "",
      csvAverage(averages.get(row.project.id)),
      ...(eventCriteria.length > 0
        ? eventCriteria.map((criterion) =>
            csvAverage(
              averageByProjectCriterion.get(
                `${row.project.id}:${criterion.id}`,
              ),
            ),
          )
        : [""]),
    ]),
  ]);
}

/** Notas de jueces por criterio y promedio del proyecto (#35). */
export async function scoresCsv(eventId: string | null): Promise<string> {
  if (!eventId) return toCsv([["Proyecto"]]);

  const rows = await db
    .select({
      projectId: projects.id,
      projectName: projects.name,
      judgeName: users.name,
      judgeEmail: users.email,
      criterion: criteria.name,
      value: scores.value,
      comment: scores.comment,
    })
    .from(scores)
    .innerJoin(projects, eq(projects.id, scores.projectId))
    .innerJoin(users, eq(users.id, scores.judgeId))
    .innerJoin(criteria, eq(criteria.id, scores.criterionId))
    .where(and(eq(projects.eventId, eventId), eq(projects.status, "submitted")))
    .orderBy(asc(projects.name), asc(users.name), asc(criteria.order));

  const averages = new Map(
    (await getProjectAverages(eventId)).map((row) => [
      row.projectId,
      row.average,
    ]),
  );

  return toCsv([
    [
      "Proyecto",
      "Juez",
      "Correo del juez",
      "Criterio",
      "Nota",
      "Comentario",
      "Promedio del proyecto",
    ],
    ...rows.map((row) => [
      row.projectName,
      row.judgeName,
      row.judgeEmail,
      row.criterion,
      row.value,
      row.comment,
      averages.get(row.projectId) ?? "",
    ]),
  ]);
}
