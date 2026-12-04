import { requireRole } from "@/lib/auth/guards";
import { getCurrentEvent, isPastClose } from "@/lib/events/service";

export const metadata = { title: "Panel de admin" };
export const instant = false;

export default async function AdminPage() {
  await requireRole("admin");
  const event = await getCurrentEvent();

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <header>
        <p className="text-muted font-mono text-xs tracking-[0.2em] uppercase">
          Administración
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          Panel de admin
        </h1>
      </header>

      {event ? (
        <section className="border-border bg-surface rounded-xl border p-5">
          <h2 className="text-lg font-semibold">{event.name}</h2>
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">Estado</dt>
              <dd>{event.status}</dd>
            </div>
            <div>
              <dt className="text-muted">Cierre de entregas</dt>
              <dd>
                {event.submissionsCloseAt.toLocaleString("es-CR", {
                  dateStyle: "long",
                  timeStyle: "short",
                  timeZone: "America/Costa_Rica",
                })}
              </dd>
            </div>
            <div>
              <dt className="text-muted">¿Ya cerró?</dt>
              <dd>{isPastClose(event) ? "Sí" : "No"}</dd>
            </div>
          </dl>
        </section>
      ) : null}

      <p className="text-muted text-sm">
        Las pantallas de participantes, equipos, proyectos, jueces y
        exportaciones se agregan en las tareas #30 a #34.
      </p>
    </div>
  );
}
