"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useDemo } from "@/components/demo-provider";
import { ExampleNav } from "@/components/ui";
import { isSubmissionsClosed } from "@/lib/event";
import { formatCostaRica } from "@/lib/format";
import { getVisibleProjects } from "@/lib/gallery";
import { galleryExamples, galleryTeamNames } from "@/mocks/fixtures";
import type { Project, Team } from "@/types/domain";

function teamName(project: Project, team: Team | null): string {
  if (team && project.team_id === team.id) return team.name;
  return galleryTeamNames[project.team_id] ?? "Nombre del equipo";
}

export function useGalleryState() {
  const params = useSearchParams();
  const demo = useDemo();
  const preview = params.get("ejemplo") === "despues-del-cierre";
  const closed = isSubmissionsClosed(new Date()) || preview;
  const catalog = [...galleryExamples, ...(demo.project ? [demo.project] : [])];
  const visible = getVisibleProjects(
    catalog,
    demo.profile ? { role: demo.profile.role, teamId: demo.team?.id ?? null, closed } : null,
  );
  return { demo, preview, closed, visible };
}

export function GaleriaScreen() {
  const { demo, preview, closed, visible } = useGalleryState();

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
          <h1 className="page-title">Proyectos enviados</h1>
          <p className="lead">Iniciá sesión para ver la galería.</p>
          <Link className="btn btn-primary" href="/login?next=/proyectos">
            Iniciá sesión
          </Link>
        </div>
      </div>
    );
  }

  const suffix = preview ? "?ejemplo=despues-del-cierre" : "";

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">
          {closed ? "Después del cierre" : "Antes del cierre"} ·{" "}
          <span className={`badge ${closed ? "badge-closed" : "badge-open"}`}>
            {closed ? "Cerrado" : "Abierto"}
          </span>
        </p>
        <h1 className="page-title">Proyectos enviados</h1>
        <p className="lead">
          A partir del 11 de diciembre a las 23:59, hora de Costa Rica, todas las personas con
          sesión ven los proyectos enviados. Antes del cierre, cada participante solo ve el de su
          equipo; jueces y admins ven todos los enviados. Las filas de ejemplo son placeholders.
        </p>
        {preview ? (
          <p className="hint">
            Estás viendo el ejemplo de después del cierre. La fecha real del evento todavía manda en
            la vista normal.
          </p>
        ) : null}
        <div className="list gallery">
          {visible.length === 0 ? (
            <p>
              {demo.profile.role === "participant"
                ? "Todavía no hay un proyecto enviado de tu equipo para mostrar. Antes del cierre no se ve el de los demás."
                : "No hay proyectos enviados."}{" "}
              <Link href="/proyecto">Ir a mi proyecto</Link>
            </p>
          ) : (
            visible.map((project) => (
              <Link
                className="list-row"
                key={project.id}
                href={`/proyectos/${project.id}${suffix}`}
              >
                <p className="kicker" style={{ margin: 0 }}>
                  Proyecto
                </p>
                <div>
                  <h2 className="list-title">{project.name || "Nombre del proyecto"}</h2>
                  <p className="list-sub">{teamName(project, demo.team)}</p>
                  <p className="placeholder-text" style={{ margin: 0 }}>
                    {project.problem || "El problema o la solución se muestran aquí."}
                  </p>
                </div>
              </Link>
            ))
          )}
        </div>
        <ExampleNav
          links={[
            { href: "/proyectos", label: "Según la fecha y tu rol" },
            { href: "/proyectos?ejemplo=despues-del-cierre", label: "Después del cierre" },
          ]}
        />
      </div>
    </div>
  );
}

export function ProyectoDetalleScreen({ id }: { id: string }) {
  const { demo, preview, visible } = useGalleryState();
  const project = visible.find((item) => item.id === id);
  const catalog = [...galleryExamples, ...(demo.project ? [demo.project] : [])];
  const exists = catalog.some((item) => item.id === id);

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
          <h1 className="page-title">Detalle de proyecto</h1>
          <p className="lead">Iniciá sesión para ver este proyecto.</p>
          <Link className="btn btn-primary" href={`/login?next=/proyectos/${id}`}>
            Iniciá sesión
          </Link>
        </div>
      </div>
    );
  }
  if (!project) {
    return (
      <div className="page">
        <div className="wrap">
          <h1 className="page-title">
            {exists ? "Este proyecto no está visible" : "No encontramos ese proyecto"}
          </h1>
          <p className="lead">
            {exists
              ? "Antes del cierre, un participante solo ve el proyecto enviado de su equipo. Jueces y admins ven todos los enviados."
              : "Revisá el enlace o volvé a la galería."}
          </p>
          <div className="btn-row">
            <Link className="btn btn-secondary" href="/proyectos">
              Volver a proyectos
            </Link>
            {exists ? (
              <Link className="btn btn-ghost" href={`/proyectos/${id}?ejemplo=despues-del-cierre`}>
                Ver el ejemplo de después del cierre
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  const own = demo.team && project.team_id === demo.team.id ? demo.team : null;
  const members = own
    ? own.members
    : [
        { name: "Nombre del participante", username: "usuario", role: "lead" as const },
        { name: "Nombre del participante", username: "usuario-b", role: "member" as const },
        { name: "Nombre del participante", username: "usuario-c", role: "member" as const },
      ];
  const links = [
    ["Repositorio", project.repo_url],
    ["Demo", project.demo_url],
    ["Video", project.video_url],
    ["Diapositivas", project.slides_url],
  ] as const;

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">
          <Link href={preview ? "/proyectos?ejemplo=despues-del-cierre" : "/proyectos"}>
            Proyectos
          </Link>{" "}
          · Enviado
        </p>
        <p className="hint">
          Datos de ejemplo. Sin datos de participantes reales; lo que se ve es un placeholder.
        </p>
        <h1 className="page-title">{project.name || "Nombre del proyecto"}</h1>
        <div className="meta-row">
          <span>{teamName(project, demo.team)}</span>
          <span>
            {project.submitted_at ? formatCostaRica(project.submitted_at) : "Fecha de envío"}
          </span>
          <span>{members.length === 1 ? "1 integrante" : `${members.length} integrantes`}</span>
        </div>
        <div className="split split-main">
          <div>
            <h2>Problema</h2>
            <p className={project.problem ? undefined : "placeholder-text"}>
              {project.problem || "El problema que ataca el proyecto se muestra aquí."}
            </p>
            <h2>Solución</h2>
            <p className={project.solution ? undefined : "placeholder-text"}>
              {project.solution || "La solución propuesta se muestra aquí."}
            </p>
            <h2>Links</h2>
            <p>
              {links.map(([label, href]) =>
                href ? (
                  <span key={label}>
                    <a href={href}>{label}</a>
                    <br />
                  </span>
                ) : null,
              )}
            </p>
          </div>
          <aside className="card">
            <p className="kicker">Equipo</p>
            <p className="list-title">{teamName(project, demo.team)}</p>
            <ul style={{ paddingLeft: "1.1rem", margin: "0.5rem 0 0" }}>
              {members.map((member) => (
                <li key={member.username}>
                  <Link href={`/u/${member.username}`}>{member.name}</Link>
                  {member.role === "lead" ? " (lead)" : ""}
                </li>
              ))}
            </ul>
            <p className="hint" style={{ marginTop: "1rem" }}>
              Las notas de los jueces no se muestran a las personas participantes.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
