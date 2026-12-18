import Link from "next/link";
import { notFound } from "next/navigation";

import { requireUser } from "@/lib/auth/guards";
import { getVisibleProject } from "@/lib/projects/service";

export const metadata = { title: "Detalle del proyecto" };
export const instant = false;

export default async function ProjectDetailPage({
  params,
}: PageProps<"/proyectos/[id]">) {
  const session = await requireUser();
  const { id } = await params;
  const project = await getVisibleProject(
    { userId: session.user.id, role: session.user.role },
    id,
  );
  if (!project) notFound();

  return (
    <div className="wrap">
      <p className="kicker">
        {project.teamName} ·{" "}
        <span
          className={`badge ${project.status === "submitted" ? "badge-sent" : "badge-pending"}`}
        >
          {project.status === "submitted" ? "Enviado" : "Borrador"}
        </span>
      </p>
      <h1 className="page-title">{project.name || "Proyecto sin nombre"}</h1>
      <p className="lead">
        {project.memberCount}{" "}
        {project.memberCount === 1 ? "integrante" : "integrantes"}
        {project.submittedAt
          ? ` · Enviado el ${project.submittedAt.toLocaleDateString("es-CR", {
              timeZone: "America/Costa_Rica",
            })}`
          : ""}
      </p>

      <div className="split split-main">
        <div className="stack">
          <section className="card">
            <h2>Problema</h2>
            <p>{project.problem || "Sin descripción."}</p>
          </section>
          <section className="card">
            <h2>Solución</h2>
            <p>{project.solution || "Sin descripción."}</p>
          </section>
        </div>

        <aside className="card">
          <p className="kicker">Links</p>
          <div className="stack">
            {project.repoUrl ? (
              <a href={project.repoUrl} rel="noreferrer noopener">
                Repositorio
              </a>
            ) : null}
            {project.demoUrl ? (
              <a href={project.demoUrl} rel="noreferrer noopener">
                Demo
              </a>
            ) : null}
            {project.videoUrl ? (
              <a href={project.videoUrl} rel="noreferrer noopener">
                Video
              </a>
            ) : null}
            {project.slidesUrl ? (
              <a href={project.slidesUrl} rel="noreferrer noopener">
                Diapositivas
              </a>
            ) : null}
          </div>

          {session.user.role === "judge" && project.status === "submitted" ? (
            <>
              <hr />
              <Link className="btn btn-primary" href={`/jueces/${project.id}`}>
                Calificar este proyecto
              </Link>
            </>
          ) : null}
        </aside>
      </div>

      <p className="hint" style={{ marginTop: "1.5rem" }}>
        <Link href="/proyectos">Volver a la galería</Link>
      </p>
    </div>
  );
}
