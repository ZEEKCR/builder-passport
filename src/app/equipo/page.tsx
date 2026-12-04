import Link from "next/link";

import { requireRole } from "@/lib/auth/guards";
import {
  TEAM_MAX_MEMBERS,
  TEAM_MIN_TO_SUBMIT,
  getTeamOverview,
} from "@/lib/teams/service";
import { InviteCode } from "./invite-code";
import {
  CreateTeamForm,
  JoinTeamForm,
  LeaveTeamButton,
  RegenerateCodeButton,
  RemoveMemberButton,
  TeamLink,
} from "./team-forms";

export const metadata = { title: "Mi equipo" };
export const instant = false;

export default async function TeamPage() {
  const { user } = await requireRole("participant");
  const overview = await getTeamOverview(user.id);

  if (!overview) {
    return (
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <header>
          <p className="text-muted font-mono text-xs tracking-[0.2em] uppercase">
            Mi equipo
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">
            Todavía no estás en un equipo
          </h1>
          <p className="text-muted mt-2 text-sm">
            Podés crear uno o unirte con el código que te compartan. También
            podés activar “busco equipo” en tu perfil.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="border-border bg-surface rounded-xl border p-5">
            <CreateTeamForm />
          </section>
          <section className="border-border bg-surface rounded-xl border p-5">
            <JoinTeamForm />
          </section>
        </div>

        <Link
          href="/buscar-equipo"
          className="text-zeek-violet text-sm font-semibold underline"
        >
          Ver personas que buscan equipo
        </Link>
      </div>
    );
  }

  const { team, event, members, isLead, isOpen } = overview;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <header>
        <p className="text-muted font-mono text-xs tracking-[0.2em] uppercase">
          Mi equipo · {event.name}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          {team.name}
        </h1>
        {team.description ? (
          <p className="text-muted mt-2 text-sm">{team.description}</p>
        ) : null}
      </header>

      {!isOpen ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Las entregas ya cerraron: el equipo queda como está.
        </p>
      ) : null}

      <section className="border-border bg-surface rounded-xl border p-5">
        <h2 className="text-lg font-semibold">Código de invitación</h2>
        <p className="text-muted mt-1 text-sm">
          Compartilo con quien quiera sumarse. También puede entrar con el link.
        </p>
        <div className="mt-4 flex flex-col gap-3">
          <InviteCode code={team.inviteCode} />
          <p className="text-sm">
            <TeamLink code={team.inviteCode} />
          </p>
          {isLead && isOpen ? (
            <div>
              <RegenerateCodeButton />
            </div>
          ) : null}
        </div>
      </section>

      <section className="border-border bg-surface rounded-xl border p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-lg font-semibold">Integrantes</h2>
          <span className="text-muted font-mono text-xs">
            {members.length}/{TEAM_MAX_MEMBERS}
          </span>
        </div>

        <ul className="divide-border mt-4 divide-y">
          {members.map((member) => (
            <li
              key={member.userId}
              className="flex flex-wrap items-center justify-between gap-2 py-3"
            >
              <div>
                <p className="font-medium">
                  {member.name}
                  {member.userId === user.id ? " (vos)" : ""}
                </p>
                {member.username ? (
                  <Link
                    href={`/u/${member.username}`}
                    className="text-muted font-mono text-xs underline"
                  >
                    @{member.username}
                  </Link>
                ) : null}
              </div>
              <div className="flex items-center gap-3">
                <span className="border-border text-muted rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase">
                  {member.role}
                </span>
                {isLead && isOpen && member.userId !== user.id ? (
                  <RemoveMemberButton userId={member.userId} />
                ) : null}
              </div>
            </li>
          ))}
        </ul>

        {members.length < TEAM_MIN_TO_SUBMIT ? (
          <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Para entregar el proyecto necesitan al menos {TEAM_MIN_TO_SUBMIT}{" "}
            personas. Inviten a más builders.
          </p>
        ) : null}
      </section>

      {isOpen ? (
        <section className="border-border bg-surface flex flex-wrap items-center justify-between gap-3 rounded-xl border p-5">
          <p className="text-muted text-sm">
            ¿Querés salir? Si sos lead, el rol pasa al miembro más antiguo.
          </p>
          <LeaveTeamButton />
        </section>
      ) : null}

      <Link
        href="/buscar-equipo"
        className="text-zeek-violet text-sm font-semibold underline"
      >
        Buscar personas para el equipo
      </Link>
    </div>
  );
}
