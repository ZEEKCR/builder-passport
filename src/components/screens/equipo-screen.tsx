"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useDemo } from "@/components/demo-provider";
import { Alert, Avatar, ErrorText, ExampleNav, fieldErrorProps } from "@/components/ui";
import { isSubmissionsClosed } from "@/lib/event";
import { deliveryMessage, deliverySlots, leaveTeam, removeMember } from "@/lib/team";
import { exampleTeam } from "@/mocks/fixtures";
import type { Team } from "@/types/domain";

function CopyLink({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="btn btn-secondary btn-sm"
      type="button"
      onClick={() => {
        const path = `/equipo/unirse/${code}`;
        const value = `${window.location.origin}${path}`;
        void navigator.clipboard.writeText(value).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        });
      }}
    >
      {copied ? "Copiado" : "Copiá el link"}
    </button>
  );
}

function TeamView({
  team,
  closed,
  example,
  onLeave,
  onRemove,
  onRegenerate,
}: {
  team: Team;
  closed: boolean;
  example: boolean;
  onLeave: () => void;
  onRemove: (username: string) => void;
  onRegenerate: () => void;
}) {
  const count = team.members.length;
  const message = deliveryMessage(count);
  const self = team.members.find((member) => member.self);
  const isLead = self?.role === "lead";

  return (
    <div className="wrap">
      <p className="kicker">{closed ? "Mi equipo · solo lectura" : "Mi equipo"}</p>
      <h1 className="page-title">{team.name}</h1>
      <p className={`lead${team.description ? "" : " placeholder-text"}`}>
        {team.description || "La descripción del equipo aparece aquí."}
      </p>
      {example ? (
        <p className="hint">
          Vista de ejemplo. No cambia el equipo que tengas guardado en este navegador.
        </p>
      ) : null}
      {closed ? (
        <Alert tone="info" title="Las entregas ya cerraron.">
          Después del 11 de diciembre a las 23:59, hora de Costa Rica, nadie entra ni sale del
          equipo y el proyecto no se puede editar.
        </Alert>
      ) : message ? (
        <Alert tone={message.tone} title={message.title}>
          {count < 3
            ? `Hoy son ${count} de 6. Un equipo de 1 o 2 puede existir mientras se arma; para enviar el proyecto hacen falta entre 3 y 6 integrantes.`
            : `Son ${count} de 6 integrantes, dentro del rango que pide el plan.`}
        </Alert>
      ) : null}
      <p className="meter">Integrantes: {count} de 6</p>
      <div className="slots" aria-hidden="true">
        {deliverySlots(count).map((slot, index) => (
          <span
            key={index}
            className={`slot${slot === "filled" ? " is-filled" : ""}${slot === "needed" ? " is-needed" : ""}`}
          />
        ))}
      </div>
      {closed ? (
        <p className="hint">El código de invitación ya no se puede usar ni regenerar.</p>
      ) : (
        <div className="code-box">
          <div>
            <p className="kicker" style={{ margin: "0 0 0.25rem" }}>
              Código de invitación
            </p>
            <code>{team.invite_code}</code>
          </div>
          <CopyLink code={team.invite_code} />
          {isLead ? (
            <button className="btn btn-ghost btn-sm" type="button" onClick={onRegenerate}>
              Regenerar código
            </button>
          ) : null}
        </div>
      )}
      <div className="list">
        {team.members.map((member) => (
          <div className="member" key={member.username}>
            <Avatar />
            <div className="who">
              <strong>
                <Link href={`/u/${member.username}`}>{member.name}</Link>
              </strong>
              <span>
                @{member.username} · {member.role === "lead" ? "Lead" : "Integrante"}
              </span>
            </div>
            <div className="actions">
              {member.role === "lead" ? <span className="badge">Lead</span> : null}
              {!closed && isLead && !member.self ? (
                <button
                  className="btn btn-danger btn-sm"
                  type="button"
                  onClick={() => onRemove(member.username)}
                >
                  Sacar del equipo
                </button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      <div className="btn-row" style={{ marginTop: "1.5rem" }}>
        {closed ? (
          <Link className="btn btn-secondary" href="/proyecto?ejemplo=enviado">
            Ver el proyecto enviado
          </Link>
        ) : count >= 3 && count <= 6 ? (
          <>
            <Link
              className="btn btn-primary"
              href={example ? "/proyecto?ejemplo=borrador" : "/proyecto"}
            >
              Ir al proyecto
            </Link>
            <button className="btn btn-danger" type="button" onClick={onLeave}>
              Salí del equipo
            </button>
          </>
        ) : (
          <>
            <Link className="btn btn-secondary" href="/buscar-equipo">
              Buscar personas
            </Link>
            <button className="btn btn-danger" type="button" onClick={onLeave}>
              Salí del equipo
            </button>
          </>
        )}
      </div>
      <ExampleNav
        links={[
          { href: "/equipo", label: "Tu equipo" },
          { href: "/equipo?ejemplo=incompleto", label: "2 de 6" },
          { href: "/equipo?ejemplo=completo", label: "3 de 6" },
          { href: "/equipo?ejemplo=cierre", label: "Después del cierre" },
        ]}
      />
    </div>
  );
}

export function EquipoScreen() {
  const params = useSearchParams();
  const ejemplo = params.get("ejemplo");
  const demo = useDemo();
  const exampleKind =
    ejemplo === "incompleto" || ejemplo === "completo" || ejemplo === "cierre" ? ejemplo : null;
  const [override, setOverride] = useState<{ kind: string; team: Team | null } | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);
  const [codeError, setCodeError] = useState<string | null>(null);
  const closedByDate = isSubmissionsClosed(new Date());
  const closed = exampleKind === "cierre" || (!exampleKind && closedByDate);
  const team = exampleKind
    ? override?.kind === exampleKind
      ? override.team
      : exampleTeam(exampleKind)
    : demo.team;

  function setExampleTeam(next: Team | null) {
    if (!exampleKind) return;
    setOverride({ kind: exampleKind, team: next });
  }

  if (!demo.ready) {
    return (
      <div className="page">
        <p className="wrap">Cargando…</p>
      </div>
    );
  }
  if (!demo.profile) {
    return (
      <div className="page">
        <div className="page-narrow">
          <h1 className="page-title">Mi equipo</h1>
          <p className="lead">Iniciá sesión para crear un equipo o unirte a uno.</p>
          <Link className="btn btn-primary" href="/login?next=/equipo">
            Iniciá sesión
          </Link>
        </div>
      </div>
    );
  }
  if (demo.profile.role !== "participant") {
    return (
      <div className="page">
        <div className="wrap">
          <h1 className="page-title">Mi equipo</h1>
          <Alert tone="info" title="Jueces y admins no pueden estar en un equipo.">
            El rol de ejemplo se cambia al pie de la página.
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      {team ? (
        <TeamView
          team={team}
          closed={closed}
          example={!!exampleKind}
          onLeave={() => {
            if (exampleKind) {
              const self = team.members.find((member) => member.self);
              setExampleTeam(self ? leaveTeam(team, self.username) : null);
              return;
            }
            demo.leave();
          }}
          onRemove={(username) => {
            if (exampleKind) {
              setExampleTeam(removeMember(team, username));
              return;
            }
            demo.remove(username);
          }}
          onRegenerate={() => {
            if (exampleKind) {
              setExampleTeam({ ...team, invite_code: "YYYYYYYY" });
              return;
            }
            demo.regenerate();
          }}
        />
      ) : (
        <div className="wrap">
          <p className="kicker">Builder Challenge IID 2026</p>
          <h1 className="page-title">Todavía no estás en un equipo</h1>
          <p className="lead">
            Para entregar un proyecto tenés que estar en un equipo de 3 a 6 personas. Podés crear
            uno (quedás como lead) o unirte con un código de 8 caracteres. Una persona solo puede
            estar en un equipo por evento.
          </p>
          {demo.notice ? <Alert tone="ok" title={demo.notice} /> : null}
          <div className="split split-2">
            <form
              className="card"
              method="post"
              action="#"
              onSubmit={(event) => {
                event.preventDefault();
                if (exampleKind) return;
                const data = new FormData(event.currentTarget);
                const errors = demo.createTeam({
                  name: String(data.get("name") ?? ""),
                  description: String(data.get("description") ?? ""),
                });
                setNameError(errors.form ?? errors.name ?? null);
                setCodeError(null);
              }}
            >
              <h2>Creá un equipo</h2>
              <div className="field">
                <label htmlFor="t-nombre">Nombre del equipo</label>
                <input
                  id="t-nombre"
                  name="name"
                  type="text"
                  required
                  placeholder="Nombre del equipo"
                  {...fieldErrorProps("t-nombre-error", nameError ?? undefined)}
                />
                <ErrorText id="t-nombre-error">{nameError}</ErrorText>
              </div>
              <div className="field">
                <label htmlFor="t-desc">Descripción</label>
                <textarea id="t-desc" name="description" placeholder="Descripción del equipo" />
              </div>
              <button className="btn btn-primary" type="submit">
                Crear equipo
              </button>
            </form>
            <form
              className="card"
              method="post"
              action="#"
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                const error = demo.joinWithCode(String(data.get("code") ?? ""));
                setCodeError(error);
                setNameError(null);
              }}
            >
              <h2>Unite con un código</h2>
              <div className="field">
                <label htmlFor="t-code">Código de invitación</label>
                <input
                  id="t-code"
                  name="code"
                  type="text"
                  maxLength={8}
                  required
                  placeholder="8 caracteres"
                  autoComplete="off"
                  {...fieldErrorProps("t-code-error", codeError ?? undefined)}
                />
              </div>
              <button className="btn btn-secondary" type="submit">
                Unirme
              </button>
              <p className="hint">
                El código de ejemplo es XXXXXXXX. También podés entrar con un link como{" "}
                <Link href="/equipo/unirse/XXXXXXXX">/equipo/unirse/XXXXXXXX</Link>.
              </p>
              <ErrorText id="t-code-error">{codeError}</ErrorText>
            </form>
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/buscar-equipo">Ver personas que buscan equipo</Link>
          </p>
          <ExampleNav
            links={[
              { href: "/equipo", label: "Sin equipo" },
              { href: "/equipo?ejemplo=incompleto", label: "2 de 6" },
              { href: "/equipo?ejemplo=completo", label: "3 de 6" },
              { href: "/equipo?ejemplo=cierre", label: "Después del cierre" },
            ]}
          />
        </div>
      )}
    </div>
  );
}
