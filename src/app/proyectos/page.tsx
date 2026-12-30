import Link from "next/link";

import { requireUser } from "@/lib/auth/guards";
import { getVisibleProjects } from "@/lib/projects/service";

export const metadata = { title: "Proyectos" };
export const instant = false;

export default async function ProjectsPage() {
  const session = await requireUser();
  const projects = await getVisibleProjects({
    userId: session.user.id,
    role: session.user.role,
  });

  return (
    <div className="wrap">
      <p className="kicker">Galería</p>
      <h1 className="page-title">Proyectos enviados</h1>
      <p className="lead">
        Antes del cierre, cada participante ve el proyecto de su equipo; jueces
        y admins ven todos los enviados. Después del cierre, todas las personas
        con sesión ven la galería.
      </p>

      {projects.length === 0 ? (
        <div className="card">
          <p className="list-title">Todavía no hay proyectos para mostrar.</p>
          <p className="list-sub">
            Cuando un equipo envíe el suyo, va a aparecer acá.
          </p>
        </div>
      ) : (
        <div className="list">
          {projects.map((project) => (
            <article className="list-row" key={project.id}>
              <span
                className={`badge ${project.status === "submitted" ? "badge-sent" : "badge-pending"}`}
              >
                {project.status === "submitted" ? "Enviado" : "Borrador"}
              </span>
              <div>
                <h2 className="list-title">
                  <Link href={`/proyectos/${project.id}`}>
                    {project.name.trim() || "Proyecto sin nombre"}
                  </Link>
                </h2>
                <p className="list-sub">
                  {project.teamName} · {project.memberCount}{" "}
                  {project.memberCount === 1 ? "integrante" : "integrantes"}
                </p>
                {project.problem.trim() ? (
                  <p className="list-sub">{project.problem}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
