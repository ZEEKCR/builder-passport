import Link from "next/link";

import { requireUser } from "@/lib/auth/guards";
import { isPastClose, getCurrentEvent } from "@/lib/events/service";
import { getVisibleProjects } from "@/lib/gallery";
import { getTeamOverview } from "@/lib/teams/service";
import { galleryExamples, galleryTeamNames } from "@/mocks/fixtures";

export const metadata = { title: "Proyectos" };
export const instant = false;

async function viewer() {
  const session = await requireUser();
  const event = await getCurrentEvent();
  const closed = event ? isPastClose(event) : false;
  const overview =
    session.user.role === "participant"
      ? await getTeamOverview(session.user.id)
      : null;
  const visible = getVisibleProjects(galleryExamples, {
    role: session.user.role,
    teamId: overview?.team.id ?? null,
    closed,
  });
  return { closed, visible, role: session.user.role };
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ ejemplo?: string }>;
}) {
  const params = await searchParams;
  const preview = params.ejemplo === "despues-del-cierre";
  const exampleQuery = params.ejemplo
    ? `?ejemplo=${encodeURIComponent(params.ejemplo)}`
    : "";
  const base = await viewer();
  const visible = preview
    ? getVisibleProjects(galleryExamples, {
        role: base.role,
        teamId: null,
        closed: true,
      })
    : base.visible;

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">
          {preview || base.closed ? "Después del cierre" : "Antes del cierre"} ·{" "}
          <span
            className={`badge ${preview || base.closed ? "badge-closed" : "badge-open"}`}
          >
            {preview || base.closed ? "Cerrado" : "Abierto"}
          </span>
        </p>
        <h1 className="page-title">Proyectos enviados</h1>
        <p className="lead">
          A partir del 11 de diciembre a las 23:59, hora de Costa Rica, todas
          las personas con sesión ven los proyectos enviados. Antes del cierre,
          cada participante solo ve el de su equipo; jueces y admins ven todos
          los enviados. Las filas de abajo son placeholders para mostrar la
          estructura de la galería.
        </p>
        <div className="list gallery">
          {visible.length === 0 ? (
            <p>
              Todavía no hay un proyecto enviado visible para tu cuenta.{" "}
              <Link href="/proyecto">Ir a mi proyecto</Link>
            </p>
          ) : (
            visible.map((project) => (
              <Link
                className="list-row"
                key={project.id}
                href={`/proyectos/${project.id}${exampleQuery}`}
              >
                <p className="kicker" style={{ margin: 0 }}>
                  Proyecto
                </p>
                <div>
                  <h2 className="list-title">
                    {project.name || "Nombre del proyecto"}
                  </h2>
                  <p className="list-sub">
                    {galleryTeamNames[project.team_id] ?? "Nombre del equipo"}
                  </p>
                  <p className="placeholder-text" style={{ margin: 0 }}>
                    {project.problem}
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
