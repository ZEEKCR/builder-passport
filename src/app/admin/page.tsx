import Link from "next/link";

import { getAdminTotals } from "@/lib/admin/service";
import { requireRole } from "@/lib/auth/guards";
import type { Event } from "@/lib/db/schema";
import { getCurrentEvent, isPastClose } from "@/lib/events/service";
import { noindex } from "@/lib/seo/metadata";

export const metadata = { title: "Panel de admin", robots: noindex };
export const instant = false;

/** Estado en español. Si ya pasó la fecha de cierre, cuenta como cerrado. */
function eventStatus(event: Event): { label: string; className: string } {
  if (event.status === "closed" || isPastClose(event)) {
    return { label: "Cerrado", className: "badge-closed" };
  }
  if (event.status === "upcoming") {
    return { label: "Próximo", className: "badge-draft" };
  }
  return { label: "Abierto", className: "badge-open" };
}

export default async function AdminPage() {
  await requireRole("admin");
  const event = await getCurrentEvent();
  const totals = await getAdminTotals(event?.id ?? null);

  const stats = [
    { label: "Participantes", value: totals.participants },
    { label: "Equipos", value: totals.teams },
    { label: "Proyectos enviados", value: totals.submittedProjects },
    { label: "Jueces", value: totals.judges },
  ];

  return (
    <div className="wrap">
      <p className="kicker">Administración</p>
      <h1 className="page-title">Panel de admin</h1>

      <ul className="stat-grid" aria-label="Totales">
        {stats.map((stat) => (
          <li key={stat.label}>
            <strong>{stat.value ?? "—"}</strong>
            <span>{stat.label}</span>
          </li>
        ))}
      </ul>
      {totals.submittedProjects === null ? (
        <p className="hint">
          Los proyectos enviados aparecen cuando esté lista la tabla de
          proyectos (#22).
        </p>
      ) : null}

      {event ? (
        <div className="card">
          <p className="list-title">{event.name}</p>
          <div className="meta-row">
            <span>
              Estado:{" "}
              <span className={`badge ${eventStatus(event).className}`}>
                {eventStatus(event).label}
              </span>
            </span>
            <span>
              Cierre:{" "}
              {event.submissionsCloseAt
                ? event.submissionsCloseAt.toLocaleString("es-CR", {
                    dateStyle: "long",
                    timeStyle: "short",
                    timeZone: "America/Costa_Rica",
                  })
                : "Fecha por confirmar"}
            </span>
          </div>
        </div>
      ) : null}

      <div className="list">
        <Link className="list-row" href="/admin/participantes">
          <span aria-hidden="true">→</span>
          <div>
            <p className="list-title">Participantes</p>
            <p className="list-sub">
              Buscá personas, corregí sus datos y generá links para recuperar la
              contraseña.
            </p>
          </div>
        </Link>
        <Link className="list-row" href="/admin/equipos">
          <span aria-hidden="true">→</span>
          <div>
            <p className="list-title">Equipos</p>
            <p className="list-sub">
              Mirá integrantes y proyectos, mové personas entre equipos y asigná
              a quienes buscan uno.
            </p>
          </div>
        </Link>
        <Link className="list-row" href="/admin/exportar">
          <span aria-hidden="true">→</span>
          <div>
            <p className="list-title">Exportar</p>
            <p className="list-sub">
              Descargá participantes, equipos, proyectos y notas en CSV.
            </p>
          </div>
        </Link>
        <Link className="list-row" href="/admin/jueces">
          <span aria-hidden="true">→</span>
          <div>
            <p className="list-title">Jueces</p>
            <p className="list-sub">
              Invitá jueces y admins, copiá links y mirá quiénes están
              asignados.
            </p>
          </div>
        </Link>
        <Link className="list-row" href="/admin/proyectos">
          <span aria-hidden="true">→</span>
          <div>
            <p className="list-title">Proyectos</p>
            <p className="list-sub">
              Revisá proyectos enviados, promedios y cerrá la calificación.
            </p>
          </div>
        </Link>
      </div>

      <p className="hint">
        Las exportaciones de proyectos y notas también están en Exportar.
      </p>
    </div>
  );
}
