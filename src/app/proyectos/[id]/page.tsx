import Link from "next/link";
import { notFound } from "next/navigation";

import { requireUser } from "@/lib/auth/guards";
import { noindex } from "@/lib/seo/metadata";
import { getCurrentEvent, isPastClose } from "@/lib/events/service";
import { getVisibleProjects } from "@/lib/gallery";
import { getTeamOverview } from "@/lib/teams/service";
import { galleryExamples, galleryTeamNames } from "@/mocks/fixtures";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const exists = galleryExamples.some((item) => item.id === id);
  return {
    title: exists ? "Detalle de proyecto" : "No encontrado",
    robots: exists ? undefined : noindex,
  };
}
export const instant = false;

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ ejemplo?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const preview = query.ejemplo === "despues-del-cierre";
  const session = await requireUser();
  const event = await getCurrentEvent();
  const closed = preview || (event ? isPastClose(event) : false);
  const overview =
    session.user.role === "participant"
      ? await getTeamOverview(session.user.id)
      : null;
  const visible = getVisibleProjects(galleryExamples, {
    role: session.user.role,
    teamId: overview?.team.id ?? null,
    closed,
  });
  const project = visible.find((item) => item.id === id);
  const exists = galleryExamples.some((item) => item.id === id);
  if (!exists) notFound();
  if (!project) {
    return (
      <div className="page">
        <div className="wrap">
          <h1 className="page-title">Este proyecto no está visible</h1>
          <p className="lead">
            Antes del cierre, un participante solo ve el proyecto enviado de su
            equipo.
          </p>
          <Link
            className="btn btn-secondary"
            href={preview ? "/proyectos?ejemplo=despues-del-cierre" : "/proyectos"}
          >
            Volver a proyectos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">
          <Link
            href={preview ? "/proyectos?ejemplo=despues-del-cierre" : "/proyectos"}
          >
            Proyectos
          </Link>{" "}
          · Enviado
        </p>
        <p className="hint">
          Datos de ejemplo. Sin datos de participantes reales; lo que se ve es
          un placeholder.
        </p>
        <h1 className="page-title">{project.name}</h1>
        <div className="meta-row">
          <span>
            {galleryTeamNames[project.team_id] ?? "Nombre del equipo"}
          </span>
          <span>Fecha de envío</span>
        </div>
        <div className="split split-main">
          <div>
            <h2>Problema</h2>
            <p>{project.problem}</p>
            <h2>Solución</h2>
            <p>{project.solution}</p>
            <h2>Links</h2>
            <p>
              {project.repo_url ? (
                <a href={project.repo_url}>Repositorio</a>
              ) : null}
              <br />
              {project.demo_url ? <a href={project.demo_url}>Demo</a> : null}
            </p>
          </div>
          <aside className="card">
            <p className="kicker">Equipo</p>
            <p className="list-title">
              {galleryTeamNames[project.team_id] ?? "Nombre del equipo"}
            </p>
            <p className="hint">
              Las notas de los jueces no se muestran a las personas
              participantes.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
