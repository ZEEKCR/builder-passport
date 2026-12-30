import Link from "next/link";
import { connection } from "next/server";

import { Alert, Avatar } from "@/components/ui";
import {
  listTeamsWithMembers,
  listWithoutTeamLookingForTeam,
  type AdminTeam,
  type ProjectStatus,
} from "@/lib/admin/teams";
import { requireRole } from "@/lib/auth/guards";
import { eventIsOpen, getCurrentEvent } from "@/lib/events/service";
import { noindex } from "@/lib/seo/metadata";
import { TEAM_MAX_MEMBERS } from "@/lib/teams/service";
import { AssignForm, type TeamOption } from "./assign-form";

export const metadata = { title: "Equipos · Admin", robots: noindex };
export const instant = false;

const PROJECT_LABEL: Record<
  ProjectStatus,
  { text: string; className: string }
> = {
  submitted: { text: "Proyecto enviado", className: "badge-sent" },
  draft: { text: "Proyecto en borrador", className: "badge-draft" },
  none: { text: "Sin proyecto", className: "badge-closed" },
};

/** Equipos con cupo, sin el equipo actual de la persona. */
function optionsFor(teams: AdminTeam[], currentTeamId?: string): TeamOption[] {
  return teams
    .filter(
      (team) =>
        team.id !== currentTeamId && team.members.length < TEAM_MAX_MEMBERS,
    )
    .map((team) => ({
      id: team.id,
      label: `${team.name} (${team.members.length}/${TEAM_MAX_MEMBERS})`,
    }));
}

export default async function AdminTeamsPage() {
  await connection();
  await requireRole("admin");

  const event = await getCurrentEvent();
  const [teams, seekers] = event
    ? await Promise.all([
        listTeamsWithMembers(event.id),
        listWithoutTeamLookingForTeam(event.id),
      ])
    : [[], []];
  const open = event ? eventIsOpen(event) : false;

  return (
    <div className="wrap">
      <p className="kicker">
        <Link href="/admin">Panel de admin</Link>
      </p>
      <h1 className="page-title">Equipos</h1>
      <p className="lead">
        Mové personas entre equipos o asigná a quienes buscan uno. Se respetan
        las reglas de siempre: máximo {TEAM_MAX_MEMBERS} por equipo, un equipo
        por persona y nada después del cierre.
      </p>

      {!event ? (
        <Alert title="Todavía no hay evento">
          Corré <code>pnpm db:seed</code> para crearlo.
        </Alert>
      ) : !open ? (
        <Alert title="Los cambios están cerrados">
          Las entregas ya cerraron o el evento no está abierto: no se puede
          mover a nadie.
        </Alert>
      ) : null}

      <section className="section" aria-labelledby="titulo-equipos">
        <h2 className="list-title" id="titulo-equipos">
          {teams.length === 1 ? "1 equipo" : `${teams.length} equipos`}
        </h2>
        {teams.length === 0 ? (
          <p className="placeholder-text">Todavía no hay equipos.</p>
        ) : (
          teams.map((team) => {
            const project = team.projectStatus
              ? PROJECT_LABEL[team.projectStatus]
              : null;
            return (
              <article className="card" key={team.id}>
                <h3 className="list-title">{team.name}</h3>
                <div className="meta-row">
                  <span>
                    {team.members.length}/{TEAM_MAX_MEMBERS} integrantes
                  </span>
                  {project ? (
                    <span className={`badge ${project.className}`}>
                      {project.text}
                    </span>
                  ) : (
                    <span>Proyecto: —</span>
                  )}
                </div>
                {team.members.map((member) => (
                  <div className="member" key={member.userId}>
                    <Avatar />
                    <div className="who">
                      <strong>
                        <Link href={`/admin/participantes/${member.userId}`}>
                          {member.name}
                        </Link>
                        {member.role === "lead" ? " · Lead" : ""}
                      </strong>
                      <span>{member.email}</span>
                    </div>
                    <div className="actions">
                      {open ? (
                        <AssignForm
                          userId={member.userId}
                          personName={member.name}
                          options={optionsFor(teams, team.id)}
                          label="Mover a"
                          button="Mover"
                        />
                      ) : null}
                    </div>
                  </div>
                ))}
              </article>
            );
          })
        )}
      </section>

      <section className="section" aria-labelledby="titulo-buscan">
        <h2 className="list-title" id="titulo-buscan">
          Buscan equipo ({seekers.length})
        </h2>
        {seekers.length === 0 ? (
          <p className="placeholder-text">
            Nadie sin equipo activó «busco equipo».
          </p>
        ) : (
          <div className="list">
            {seekers.map((person) => (
              <div className="member" key={person.userId}>
                <Avatar />
                <div className="who">
                  <strong>
                    <Link href={`/admin/participantes/${person.userId}`}>
                      {person.name}
                    </Link>
                  </strong>
                  <span>
                    {person.email}
                    {person.skills.length > 0
                      ? ` · ${person.skills.join(", ")}`
                      : ""}
                  </span>
                </div>
                <div className="actions">
                  {open ? (
                    <AssignForm
                      userId={person.userId}
                      personName={person.name}
                      options={optionsFor(teams)}
                      label="Asignar a"
                      button="Asignar"
                    />
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
