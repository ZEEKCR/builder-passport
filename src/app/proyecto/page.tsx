import Link from "next/link";

import { Countdown } from "@/components/countdown";
import { Alert } from "@/components/ui";
import { requireRole } from "@/lib/auth/guards";
import { eventIsOpen } from "@/lib/events/service";
import { getProjectForUser, getTeamMemberCount } from "@/lib/projects/service";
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

  const { project, teamName, event } = data;
  const memberCount = await getTeamMemberCount(data.teamId);
  const closed = !eventIsOpen(event);
  const status = project?.status ?? "draft";

  const checks = [
    { label: "Nombre del proyecto", ok: Boolean(project?.name.trim()) },
    { label: "Problema", ok: Boolean(project?.problem.trim()) },
    { label: "Solución", ok: Boolean(project?.solution.trim()) },
    {
      label: "Repositorio con URL válida",
      ok: Boolean(project?.repoUrl.trim()),
    },
    {
      label: "Equipo de 3 a 6 personas",
      ok: memberCount >= 3 && memberCount <= 6,
    },
  ];

  return (
    <div className="wrap">
      <p className="kicker">
        {teamName} ·{" "}
        <span
          className={`badge ${status === "submitted" ? "badge-sent" : "badge-draft"}`}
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

      <ul className="check-list">
        {checks.map((check) => (
          <li key={check.label}>
            <span className={`mark ${check.ok ? "mark-yes" : "mark-no"}`}>
              {check.ok ? "✓" : "×"}
            </span>
            {check.label}
          </li>
        ))}
      </ul>

      {memberCount < 3 ? (
        <div className="alert alert-info">
          El equipo tiene {memberCount} de 6 integrantes. Para enviar el
          proyecto hacen falta al menos 3.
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
        canSubmit={memberCount >= 3}
        closed={closed}
      />

      <p className="hint" style={{ marginTop: "1.5rem" }}>
        <Link href="/equipo">Ver mi equipo</Link> ·{" "}
        <Link href="/proyectos">Ver galería</Link>
      </p>
    </div>
  );
}
