import Link from "next/link";

import { Countdown } from "@/components/countdown";
import { Alert } from "@/components/ui";
import { requireRole } from "@/lib/auth/guards";
import { eventIsOpen } from "@/lib/events/service";
import {
  getProjectForUser,
  projectReturnedToDraft,
} from "@/lib/projects/service";
import { submitChecklist } from "@/lib/projects/validation";
import { TEAM_MAX_MEMBERS, TEAM_MIN_TO_SUBMIT } from "@/lib/teams/constants";
import { ProjectForm } from "./project-form";

export const metadata = { title: "Mi proyecto" };
export const instant = false;

export default async function ProjectPage() {
  const { user } = await requireRole("participant");
  const data = await getProjectForUser(user.id);

  if (!data) {
    return (
      <div className="wrap">
        <p className="kicker">Mi proyecto</p>
        <h1 className="page-title">Mi proyecto</h1>
        <Alert tone="info" title="Primero armá tu equipo.">
          <p>
            Para crear un proyecto tenés que estar en un equipo. Podés formar
            uno o unirte con un código.
          </p>
        </Alert>
        <Link className="btn btn-primary" href="/equipo">
          Ir a mi equipo
        </Link>
      </div>
    );
  }

  const { project, teamName, event, memberCount } = data;
  const closed = !eventIsOpen(event);
  const status = project?.status ?? "draft";

  const checks = submitChecklist({
    name: project?.name ?? "",
    problem: project?.problem ?? "",
    solution: project?.solution ?? "",
    repoUrl: project?.repoUrl ?? "",
    memberCount,
  });

  return (
    <div className="wrap">
      <p className="kicker">
        {teamName} ·{" "}
        <span
          className={`badge ${status === "submitted" ? "badge-sent" : "badge-pending"}`}
        >
          {status === "submitted" ? "Enviado" : "Borrador"}
        </span>
      </p>
      <h1 className="page-title">Mi proyecto</h1>
      <p className="lead">
        Un proyecto por equipo. Se puede editar y volver a enviar hasta el
        cierre.
      </p>

      {event.submissionsCloseAt ? (
        <div className="card">
          <Countdown
            closeAt={event.submissionsCloseAt.toISOString()}
            status="Tiempo restante para editar y enviar el proyecto."
          />
        </div>
      ) : null}

      {projectReturnedToDraft(project) ? (
        <Alert tone="warning" title="Tu proyecto volvió a borrador.">
          <p>
            El equipo quedó con menos de {TEAM_MIN_TO_SUBMIT} integrantes, así
            que el proyecto ya no está enviado. Para que participe, completá el
            equipo y volvé a enviarlo antes del cierre.
          </p>
        </Alert>
      ) : null}

      <ul className="check-list">
        {checks.map((check) => (
          <li key={check.key}>
            <span className={`mark ${check.ok ? "mark-yes" : "mark-no"}`}>
              {check.ok ? "✓" : "×"}
            </span>
            {check.label}
          </li>
        ))}
      </ul>

      {memberCount < TEAM_MIN_TO_SUBMIT ? (
        <div className="alert alert-info">
          El equipo tiene {memberCount} de {TEAM_MAX_MEMBERS} integrantes. Para
          enviar el proyecto hacen falta al menos {TEAM_MIN_TO_SUBMIT}.
        </div>
      ) : null}

      <ProjectForm
        project={{
          name: project?.name ?? "",
          problem: project?.problem ?? "",
          solution: project?.solution ?? "",
          repoUrl: project?.repoUrl ?? "",
          demoUrl: project?.demoUrl ?? "",
          videoUrl: project?.videoUrl ?? "",
          slidesUrl: project?.slidesUrl ?? "",
        }}
        hasTeam
        canSubmit={memberCount >= TEAM_MIN_TO_SUBMIT}
        closed={closed}
        submitted={status === "submitted"}
      />

      <p className="hint" style={{ marginTop: "1.5rem" }}>
        <Link href="/equipo">Ver mi equipo</Link> ·{" "}
        <Link href="/proyectos">Ver galería</Link>
      </p>
    </div>
  );
}
