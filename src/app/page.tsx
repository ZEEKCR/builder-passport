import Link from "next/link";
import { connection } from "next/server";

import { eventIsOpen, getCurrentEvent } from "@/lib/events/service";

export const instant = false;

export default async function HomePage() {
  // La página lee el evento de la base y la sesión del header: se renderiza
  // en cada request, no en el build.
  await connection();

  const event = await getCurrentEvent();
  const open = event ? eventIsOpen(event) : false;

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-4">
        <p className="text-muted font-mono text-xs tracking-[0.2em] uppercase">
          ZEEK · Innovation &amp; Impact Day
        </p>
        <h1 className="max-w-3xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          Tu <span className="text-zeek-violet">Builder Passport</span> para el
          Builder Challenge
        </h1>
        <p className="text-muted max-w-2xl text-lg">
          Creá tu perfil, formá un equipo de 3 a 6 personas y entregá el
          proyecto que querés presentar.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/registro"
            className="rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-700"
          >
            Crear mi cuenta
          </Link>
          <Link
            href="/login"
            className="border-border bg-surface hover:border-zeek-violet rounded-lg border px-5 py-3 text-sm font-semibold"
          >
            Ya tengo cuenta
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <InfoCard
          title="Perfil"
          body="Contá quién sos, qué sabés hacer y si buscás equipo."
        />
        <InfoCard
          title="Equipos"
          body="Creá un equipo, compartí el código y sumen hasta 6 personas."
        />
        <InfoCard
          title="Proyecto"
          body="Uno por equipo. Se edita y se envía antes del cierre."
        />
      </section>

      <section className="border-border bg-surface rounded-xl border p-5">
        <h2 className="text-sm font-semibold">Fechas</h2>
        {event ? (
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted">Evento</dt>
              <dd>{event.name}</dd>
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
              <dt className="text-muted">Estado</dt>
              <dd>{open ? "Recibiendo entregas" : "Cerrado"}</dd>
            </div>
            {event.liveUrl ? (
              <div>
                <dt className="text-muted">Transmisión</dt>
                <dd>
                  <a className="underline" href={event.liveUrl}>
                    Ver en vivo
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        ) : (
          <p className="text-muted mt-2 text-sm">
            Todavía no hay un evento cargado.
          </p>
        )}
      </section>
    </div>
  );
}

function InfoCard({ title, body }: { title: string; body: string }) {
  return (
    <article className="border-border bg-surface rounded-xl border p-5">
      <h2 className="font-semibold">{title}</h2>
      <p className="text-muted mt-1 text-sm">{body}</p>
    </article>
  );
}
