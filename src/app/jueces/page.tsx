import { EmptyState } from "@/components/empty-state";
import { ProjectListItem } from "@/components/project-list-item";
import { ScoringStatusBadge } from "@/components/scoring-status-badge";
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
        <EmptyState title="Todavía no hay proyectos para calificar.">
          Cuando los equipos empiecen a enviar, aparecerán acá.
        </EmptyState>
      ) : (
        <div className="list">
          {projects.map(({ project, teamName, criteriaCount, scoredCount }) => (
            <ProjectListItem
              key={project.id}
              href={`/jueces/${project.id}`}
              name={project.name}
              teamName={teamName}
              summary={project.problem}
              badge={
                <ScoringStatusBadge
                  criteriaCount={criteriaCount}
                  scoredCount={scoredCount}
                />
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
