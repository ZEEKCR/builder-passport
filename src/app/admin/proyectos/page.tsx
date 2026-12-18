import Link from "next/link";

import { requireRole } from "@/lib/auth/guards";
import { getCurrentEvent } from "@/lib/events/service";
import {
  getProjectAverages,
  getProjectCriteriaAverages,
  scoringIsOpen,
} from "@/lib/judging/service";
import { listAdminProjects } from "@/lib/projects/service";
import { noindex } from "@/lib/seo/metadata";
import { closeScoringAction } from "./actions";

export const metadata = { title: "Proyectos · Admin", robots: noindex };
export const instant = false;

export default async function AdminProjectsPage() {
  await requireRole("admin");
  const event = await getCurrentEvent();

  if (!event) {
    return (
      <div className="wrap">
        <h1 className="page-title">Proyectos</h1>
        <p className="hint">No hay un evento activo.</p>
      </div>
    );
  }

  const [projects, averages, criteriaAverages] = await Promise.all([
    listAdminProjects(event.id),
    getProjectAverages(event.id),
    getProjectCriteriaAverages(event.id),
  ]);
  const averageByProject = new Map(averages.map((row) => [row.projectId, row]));

  return (
    <div className="wrap">
      <p className="kicker">
        <Link href="/admin">Panel de admin</Link>
      </p>
      <h1 className="page-title">Proyectos y promedios</h1>
      <p className="lead">
        Proyectos del evento con su estado, integrantes y promedio de jueces.
      </p>

      <div className="meta-row">
        <span>{event.name}</span>
        <span>
          Calificación: {scoringIsOpen(event) ? "abierta" : "cerrada"}
        </span>
      </div>

      {scoringIsOpen(event) ? (
        <form action={closeScoringAction} style={{ marginBottom: "1.5rem" }}>
          <button className="btn btn-secondary" type="submit">
            Cerrar calificación
          </button>
        </form>
      ) : null}

      {projects.length === 0 ? (
        <p className="card">Todavía no hay proyectos.</p>
      ) : (
        <>
          <div className="table-wrap">
            <table className="deliverable-table">
              <thead>
                <tr>
                  <th>Proyecto</th>
                  <th>Equipo</th>
                  <th>Integrantes</th>
                  <th>Estado</th>
                  <th>Promedio</th>
                  <th>Jueces</th>
                </tr>
              </thead>
              <tbody>
                {projects.map(({ project, teamName, memberCount }) => {
                  const average = averageByProject.get(project.id);
                  return (
                    <tr key={project.id}>
                      <td>
                        <Link href={`/proyectos/${project.id}`}>
                          {project.name || "Sin nombre"}
                        </Link>
                      </td>
                      <td>{teamName}</td>
                      <td>{memberCount}</td>
                      <td>
                        <span
                          className={`badge ${project.status === "submitted" ? "badge-sent" : "badge-pending"}`}
                        >
                          {project.status === "submitted"
                            ? "Enviado"
                            : "Borrador"}
                        </span>
                      </td>
                      <td>
                        {average?.average !== null &&
                        average?.average !== undefined
                          ? average.average.toFixed(2)
                          : "-"}
                      </td>
                      <td>{average?.judges ?? 0}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {criteriaAverages.length > 0 ? (
            <>
              <h2 style={{ marginTop: "2.5rem" }}>Promedio por criterio</h2>
              <div className="table-wrap">
                <table className="deliverable-table">
                  <thead>
                    <tr>
                      <th>Proyecto</th>
                      <th>Criterio</th>
                      <th>Promedio</th>
                      <th>Jueces</th>
                    </tr>
                  </thead>
                  <tbody>
                    {criteriaAverages.map((row) => (
                      <tr key={`${row.projectId}-${row.criterionId}`}>
                        <td>{row.projectName || "Sin nombre"}</td>
                        <td>{row.criterionName}</td>
                        <td>
                          {row.average === null ? "-" : row.average.toFixed(2)}
                        </td>
                        <td>{row.judges}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : null}
        </>
      )}

      <p className="hint" style={{ marginTop: "1.5rem" }}>
        Las notas se exportan desde <Link href="/admin/exportar">Exportar</Link>
        .
      </p>
    </div>
  );
}
