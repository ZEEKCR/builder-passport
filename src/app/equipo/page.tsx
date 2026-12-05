import Link from "next/link";

import {
  leaveTeamAction,
  regenerateCodeAction,
  removeMemberAction,
} from "@/app/equipo/actions";
import { CreateTeamForm, JoinCodeForm } from "@/components/forms/team-forms";
import { Alert } from "@/components/ui";
import { requireRole } from "@/lib/auth/guards";
import { deliveryMessage, deliverySlots } from "@/lib/team";
import { getTeamOverview } from "@/lib/teams/service";

export const metadata = { title: "Mi equipo" };
export const instant = false;

export default async function Page() {
  const { user } = await requireRole("participant");
  const overview = await getTeamOverview(user.id);

  if (!overview) {
    return (
      <div className="page">
        <div className="wrap">
          <p className="kicker">{user.name}</p>
          <h1 className="page-title">Todavía no estás en un equipo</h1>
          <p className="lead">
            Para entregar un proyecto tenés que estar en un equipo de 3 a 6
            personas. Podés crear uno o unirte con un código de 8 caracteres.
          </p>
          <div className="split split-2">
            <CreateTeamForm />
            <JoinCodeForm />
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/buscar-equipo">Ver personas que buscan equipo</Link>
          </p>
        </div>
      </div>
    );
  }

  const count = overview.members.length;
  const message = deliveryMessage(count);
  const closed = !overview.isOpen;

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">
          {closed ? "Mi equipo · solo lectura" : "Mi equipo"}
        </p>
        <h1 className="page-title">{overview.team.name}</h1>
        <p
          className={`lead${overview.team.description ? "" : "placeholder-text"}`}
        >
          {overview.team.description ||
            "Este equipo todavía no tiene descripción."}
        </p>
        {closed ? (
          <Alert tone="info" title="Las entregas ya cerraron.">
            Nadie entra ni sale del equipo.
          </Alert>
        ) : message ? (
          <Alert tone={message.tone} title={message.title}>
            {count < 3
              ? `Hoy son ${count} de 6.`
              : `Son ${count} de 6 integrantes.`}
          </Alert>
        ) : null}
        <p className="meter">Integrantes: {count} de 6</p>
        <div className="slots" aria-hidden="true">
          {deliverySlots(count).map((slot, index) => (
            <span
              key={index}
              className={`slot${slot === "filled" ? "is-filled" : ""}${slot === "needed" ? "is-needed" : ""}`}
            />
          ))}
        </div>
        {closed ? (
          <p className="hint">
            El código de invitación ya no se puede usar ni regenerar.
          </p>
        ) : (
          <div className="code-box">
            <div>
              <p className="kicker" style={{ margin: "0 0 0.25rem" }}>
                Código de invitación
              </p>
              <code>{overview.team.inviteCode}</code>
            </div>
            {overview.isLead ? (
              <form action={regenerateCodeAction}>
                <button className="btn btn-ghost btn-sm" type="submit">
                  Regenerar código
                </button>
              </form>
            ) : null}
          </div>
        )}
        <div className="list">
          {overview.members.map((member) => (
            <div className="member" key={member.userId}>
              <span className="avatar avatar-empty" aria-hidden="true" />
              <div className="who">
                <strong>
                  {member.username ? (
                    <Link href={`/u/${member.username}`}>{member.name}</Link>
                  ) : (
                    member.name
                  )}
                </strong>
                <span>
                  {member.username ? `@${member.username} · ` : ""}
                  {member.role === "lead" ? "Lead" : "Integrante"}
                </span>
              </div>
              <div className="actions">
                {member.role === "lead" ? (
                  <span className="badge">Lead</span>
                ) : null}
                {!closed && overview.isLead && member.userId !== user.id ? (
                  <form action={removeMemberAction}>
                    <input
                      type="hidden"
                      name="targetUserId"
                      value={member.userId}
                    />
                    <button className="btn btn-danger btn-sm" type="submit">
                      Sacar del equipo
                    </button>
                  </form>
                ) : null}
              </div>
            </div>
          ))}
        </div>
        <div className="btn-row" style={{ marginTop: "1.5rem" }}>
          {count >= 3 && count <= 6 ? (
            <Link className="btn btn-primary" href="/proyecto">
              Ir al proyecto
            </Link>
          ) : (
            <Link className="btn btn-secondary" href="/buscar-equipo">
              Buscar personas
            </Link>
          )}
          {closed ? null : (
            <form action={leaveTeamAction}>
              <button className="btn btn-danger" type="submit">
                Salí del equipo
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
