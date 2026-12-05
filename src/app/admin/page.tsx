import { requireRole } from "@/lib/auth/guards";
import { getCurrentEvent, isPastClose } from "@/lib/events/service";
import { noindex } from "@/lib/seo/metadata";

export const metadata = { title: "Panel de admin", robots: noindex };
export const instant = false;

export default async function AdminPage() {
  await requireRole("admin");
  const event = await getCurrentEvent();

  return (
    <div className="wrap">
      <p className="kicker">Administración</p>
      <h1 className="page-title">Panel de admin</h1>
      <p className="lead">
        Desde acá se van a gestionar participantes, equipos, proyectos, jueces y
        exportaciones.
      </p>

      {event ? (
        <div className="card">
          <p className="list-title">{event.name}</p>
          <div className="meta-row">
            <span>
              Estado: <span className="badge badge-open">{event.status}</span>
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
            <span>{isPastClose(event) ? "Ya cerró" : "Abierto"}</span>
          </div>
        </div>
      ) : null}

      <p className="hint">
        Las pantallas de participantes, equipos, proyectos, jueces y
        exportaciones se agregan en las tareas #30 a #34.
      </p>
    </div>
  );
}
