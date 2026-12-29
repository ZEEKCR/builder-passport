import Link from "next/link";

import { leaveTeamAction, removeMemberAction } from "@/app/equipo/actions";
import {
  ConfirmSubmit,
  InviteCode,
  TeamNotice,
} from "@/app/equipo/invite-code";
import { CreateTeamForm, JoinCodeForm } from "@/components/forms/team-forms";
import { Alert, Avatar } from "@/components/ui";
import { requireRole } from "@/lib/auth/guards";
import { cx } from "@/lib/cx";
import { noindex } from "@/lib/seo/metadata";
import { getCurrentEvent } from "@/lib/events/service";
import { deliveryMessage, deliverySlots } from "@/lib/team";
import { getTeamOverview } from "@/lib/teams/service";

export const metadata = { title: "Mi equipo", robots: noindex };
export const instant = false;

export default async function Page() {
  const { user } = await requireRole("participant");
  const [overview, event] = await Promise.all([
    getTeamOverview(user.id),
    getCurrentEvent(),
  ]);

  if (!overview) {
    return (
      <div className="page">
        <div className="wrap">
          <p className="kicker">
            {event?.name ?? "Builder Challenge IID 2026"}
          </p>
          <TeamNotice />
          <h1 className="page-title">Todavía no estás en un equipo</h1>
          <p className="lead">
            Para entregar un proyecto tenés que estar en un equipo de 3 a 6
            personas. Podés crear uno (quedás como lead) o unirte con un código
            de 8 caracteres. Una persona solo puede estar en un equipo por
            evento.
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
        <TeamNotice />
        <h1 className="page-title">{overview.team.name}</h1>
        <p
          className={cx(
            "lead",
            !overview.team.description && "placeholder-text",
          )}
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
              ? `Hoy son ${count} de 6. Un equipo de 1 o 2 puede existir mientras se arma; para enviar el proyecto hacen falta entre 3 y 6 integrantes.`
              : count === 3
                ? "Son 3 de 6 integrantes, el mínimo de participantes."
                : `Son ${count} de 6 integrantes.`}
          </Alert>
        ) : null}
        <p className="meter">Integrantes: {count} de 6</p>
        <div className="slots" aria-hidden="true">
          {deliverySlots(count).map((slot, index) => (
            <span
              key={index}
              className={cx(
                "slot",
                slot === "filled" && "is-filled",
                slot === "needed" && "is-needed",
              )}
            />
          ))}
        </div>
        {closed ? (
          <p className="hint">
            El código de invitación ya no se puede usar ni regenerar.
          </p>
        ) : (
          <InviteCode
            code={overview.team.inviteCode}
            canRegenerate={!closed && overview.isLead}
          />
        )}
        <div className="list">
          {overview.members.map((member) => (
            <div className="member" key={member.userId}>
              <Avatar photo={member.photoUrl} />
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
                  <ConfirmSubmit
                    action={removeMemberAction}
                    confirmText="¿Seguro que querés sacar a esta persona del equipo?"
                    notice="remove"
                  >
                    <input
                      type="hidden"
                      name="targetUserId"
                      value={member.userId}
                    />
                    <button className="btn btn-danger btn-sm" type="submit">
                      Sacar del equipo
                    </button>
                  </ConfirmSubmit>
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
            <ConfirmSubmit
              action={leaveTeamAction}
              confirmText="¿Seguro que querés salir del equipo? Vas a dejar de ver el proyecto del equipo."
              notice="leave"
            >
              <button className="btn btn-danger" type="submit">
                Salí del equipo
              </button>
            </ConfirmSubmit>
          )}
        </div>
      </div>
    </div>
  );
}
