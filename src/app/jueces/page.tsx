import Link from "next/link";

import { requireRole } from "@/lib/auth/guards";
import { getJudgeProjects } from "@/lib/judging/service";
import { noindex } from "@/lib/seo/metadata";

export const metadata = { title: "Jueces", robots: noindex };
export const instant = false;

export default async function JudgePage() {
  const { user } = await requireRole("judge");
  const projects = await getJudgeProjects(user.id);

  return (
    <div className="wrap">
      <p className="kicker">Jueces</p>
      <h1 className="page-title">Proyectos para calificar</h1>
      <p className="lead">
        Solo ves proyectos enviados del evento que tenés asignado. Podés cambiar
        tus notas hasta que un admin cierre la calificación.
      </p>

      {projects.length === 0 ? (
        <div className="card">
          <p className="list-title">Todavía no hay proyectos para calificar.</p>
          <p className="list-sub">
            Cuando los equipos empiecen a enviar, aparecerán acá.
          </p>
        </div>
      ) : (
        <div className="list">
          {projects.map(({ project, teamName, criteriaCount, scoredCount }) => {
            const done = criteriaCount > 0 && scoredCount >= criteriaCount;
            return (
              <article className="list-row" key={project.id}>
                <span className={`badge ${done ? "badge-ok" : "badge-draft"}`}>
                  {done
                    ? "Calificado"
                    : criteriaCount === 0
                      ? "Sin criterios"
                      : `${scoredCount}/${criteriaCount}`}
                </span>
                <div>
                  <h2 className="list-title">
                    <Link href={`/jueces/${project.id}`}>
                      {project.name || "Proyecto sin nombre"}
                    </Link>
                  </h2>
                  <p className="list-sub">{teamName}</p>
                  <p className="list-sub">{project.problem}</p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
