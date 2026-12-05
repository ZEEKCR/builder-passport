import Link from "next/link";

import { Avatar } from "@/components/avatar";
import { requireRole } from "@/lib/auth/guards";
import { noindex } from "@/lib/seo/metadata";
import {
  getTeamOverview,
  TEAM_MAX_MEMBERS,
  TEAM_MIN_TO_SUBMIT,
} from "@/lib/teams/service";
import { InviteCode } from "./invite-code";
import {
  CreateTeamForm,
  JoinTeamForm,
  LeaveTeamButton,
  RegenerateCodeButton,
  RemoveMemberButton,
} from "./team-forms";

export const metadata = { title: "Mi equipo", robots: noindex };
export const instant = false;

export default async function TeamPage() {
  const { user } = await requireRole("participant");
  const overview = await getTeamOverview(user.id);

  if (!overview) {
    return (
      <div className="wrap">
        <p className="kicker">Builder Challenge IID 2026</p>
        <h1 className="page-title">Todavía no estás en un equipo</h1>
        <p className="lead">
          Para entregar un proyecto tenés que estar en un equipo de 3 a 6
          personas. Podés crear uno (quedás como lead) o unirte con un código de
          8 caracteres. Una persona solo puede estar en un equipo por evento.
        </p>

        <div className="split split-2">
          <CreateTeamForm />
          <JoinTeamForm />
        </div>

        <p style={{ marginTop: "1.5rem" }}>
          <Link href="/buscar-equipo">Ver personas que buscan equipo</Link>
        </p>
      </div>
    );
  }

  const { team, members, isLead, isOpen } = overview;
  const missing = Math.max(0, TEAM_MIN_TO_SUBMIT - members.length);

  return (
    <div className="wrap">
      <p className="kicker">Mi equipo</p>
      <h1 className="page-title">{team.name}</h1>
      {team.description ? (
        <p className="lead">{team.description}</p>
      ) : (
        <p className="lead placeholder-text">
          La descripción del equipo aparece acá.
        </p>
      )}

      {!isOpen ? (
        <div className="alert alert-info">
          <strong>Las entregas ya cerraron.</strong>
          El equipo queda como está: nadie puede entrar ni salir.
        </div>
      ) : missing > 0 ? (
        <div className="alert alert-info">
          <strong>
            Tu equipo necesita al menos {TEAM_MIN_TO_SUBMIT} integrantes para
            entregar.
          </strong>
          Actualmente tenés {members.length} de {TEAM_MAX_MEMBERS} integrantes.
          Podés comenzar a formar tu equipo con 1 o 2 personas, pero para enviar
          el proyecto necesitarás entre {TEAM_MIN_TO_SUBMIT} y{" "}
          {TEAM_MAX_MEMBERS} integrantes.
        </div>
      ) : (
        <div className="alert alert-ok">
          <strong>El equipo ya puede entregar.</strong>
          Son {members.length} de {TEAM_MAX_MEMBERS} integrantes.
        </div>
      )}

      <p className="meter">
        Integrantes: {members.length} de {TEAM_MAX_MEMBERS}
      </p>
      <div className="slots" aria-hidden="true">
        {Array.from({ length: TEAM_MAX_MEMBERS }, (_, index) => {
          const filled = index < members.length;
          const needed = !filled && index < TEAM_MIN_TO_SUBMIT;
          return (
            <span
              key={index}
              className={`slot${filled ? "is-filled" : needed ? "is-needed" : ""}`}
            />
          );
        })}
      </div>

      <InviteCode code={team.inviteCode} />
      {isLead && isOpen ? (
        <div className="btn-row" style={{ marginBottom: "1.5rem" }}>
          <RegenerateCodeButton />
        </div>
      ) : null}

      <div className="list">
        {members.map((member) => (
          <div key={member.userId} className="member">
            <Avatar src={member.photoUrl} name={member.name} />
            <div className="who">
              <strong>
                {member.username ? (
                  <Link href={`/u/${member.username}`}>{member.name}</Link>
                ) : (
                  member.name
                )}
                {member.userId === user.id ? " (vos)" : ""}
              </strong>
              <span>
                {member.username ? `@${member.username} · ` : ""}
                {member.role === "lead" ? "Lead" : "Integrante"}
              </span>
            </div>
            <div className="actions">
              {isLead && isOpen && member.userId !== user.id ? (
                <RemoveMemberButton userId={member.userId} />
              ) : (
                <span className="badge">
                  {member.role === "lead" ? "Lead" : "Integrante"}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="btn-row" style={{ marginTop: "1.5rem" }}>
        <Link className="btn btn-secondary" href="/buscar-equipo">
          Buscar personas
        </Link>
        {isOpen ? <LeaveTeamButton /> : null}
      </div>
    </div>
  );
}
