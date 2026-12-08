import Link from "next/link";
import { notFound } from "next/navigation";

import { requireRole } from "@/lib/auth/guards";
import { getScoringProject, scoringIsOpen } from "@/lib/judging/service";
import { noindex } from "@/lib/seo/metadata";
import { ScoreForm } from "./score-form";

export const metadata = { title: "Calificar proyecto", robots: noindex };
export const instant = false;

export default async function ScoreProjectPage({
  params,
}: PageProps<"/jueces/[projectId]">) {
  const { user } = await requireRole("judge");
  const { projectId } = await params;
  const data = await getScoringProject(user.id, projectId);
  if (!data) notFound();

  const open = scoringIsOpen(data.event);
  const scoreMap = new Map(
    data.scores.map((score) => [score.criterionId, score]),
  );

  return (
    <div className="wrap">
      <p className="kicker">
        {data.teamName} · {data.event.name}
      </p>
      <h1 className="page-title">{data.project.name}</h1>
      <p className="lead">{data.project.problem}</p>

      <div className="split split-main">
        <div className="card">
          <h2>Solución</h2>
          <p>{data.project.solution}</p>
          <div className="stack">
            {data.project.repoUrl ? (
              <a href={data.project.repoUrl} rel="noreferrer noopener">
                Repositorio
              </a>
            ) : null}
            {data.project.demoUrl ? (
              <a href={data.project.demoUrl} rel="noreferrer noopener">
                Demo
              </a>
            ) : null}
          </div>
        </div>

        <div>
          {open ? (
            <ScoreForm
              projectId={data.project.id}
              criteria={data.criteria.map((criterion) => ({
                id: criterion.id,
                name: criterion.name,
                description: criterion.description ?? "",
                value: scoreMap.get(criterion.id)?.value ?? null,
                comment: scoreMap.get(criterion.id)?.comment ?? "",
              }))}
            />
          ) : (
            <div className="alert alert-info">
              La calificación ya cerró. Tus notas quedaron guardadas.
            </div>
          )}
        </div>
      </div>

      <p className="hint" style={{ marginTop: "1.5rem" }}>
        <Link href="/jueces">Volver a la lista</Link>
      </p>
    </div>
  );
}
