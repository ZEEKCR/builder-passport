import Link from "next/link";
import { connection } from "next/server";

import { Countdown } from "@/components/countdown";
import { getSession } from "@/lib/auth/guards";
import {
  eventIsOpen,
  getCurrentEvent,
  isPastClose,
} from "@/lib/events/service";

export const instant = false;

function formatDate(date: Date): string {
  return date.toLocaleDateString("es-CR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Costa_Rica",
  });
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("es-CR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "America/Costa_Rica",
  });
}

export default async function HomePage() {
  await connection();
  const [session, event] = await Promise.all([getSession(), getCurrentEvent()]);
  const open = event ? eventIsOpen(event) : false;
  const closed = event ? isPastClose(event) : false;
  const closeAt = event?.submissionsCloseAt ?? null;
  const signedIn = Boolean(session);

  return (
    <>
      <section className="hero">
        <div className="hero-rail" aria-hidden="true" />
        <div className="wrap hero-inner">
          <p className="kicker">
            {event?.name ?? "Builder Challenge IID 2026"}{" "}
            <span className={`badge ${open ? "badge-open" : "badge-closed"}`}>
              {open ? "Abierto" : closed ? "Cerrado" : "Por confirmar"}
            </span>
          </p>
          <h1>
            {signedIn
              ? "Seguí con tu equipo y el proyecto."
              : "The future is built together."}
          </h1>
          <p className="lead">
            {signedIn
              ? "Desde acá podés ir al perfil, al equipo o al proyecto. Las fechas salen del evento cargado en la base."
              : "El Builder Passport es la plataforma del Builder Challenge del Innovation & Impact Day: creá tu perfil, formá un equipo de 3 a 6 personas y entregá el proyecto antes del cierre."}
          </p>
          {closeAt && signedIn ? (
            <Countdown closeAt={closeAt.toISOString()} />
          ) : null}
          {event?.liveUrl ? (
            <p className="lead">
              <a href={event.liveUrl}>Ver la transmisión en vivo</a>
            </p>
          ) : null}
          <div className="btn-row">
            {signedIn && session?.user.role === "participant" ? (
              <>
                <Link className="btn btn-primary" href="/proyecto">
                  Abrí mi proyecto
                </Link>
                <Link className="btn btn-secondary" href="/equipo">
                  Ver mi equipo
                </Link>
                <Link className="btn btn-ghost" href="/perfil">
                  Editar perfil
                </Link>
              </>
            ) : signedIn ? (
              <Link
                className="btn btn-primary"
                href={session?.user.role === "admin" ? "/admin" : "/jueces"}
              >
                {session?.user.role === "admin"
                  ? "Ir al panel"
                  : "Ver proyectos para calificar"}
              </Link>
            ) : (
              <>
                <Link className="btn btn-primary" href="/registro">
                  Creá tu perfil
                </Link>
                <Link className="btn btn-secondary" href="/login">
                  Iniciá sesión
                </Link>
              </>
            )}
          </div>
          <div className="dates">
            <div>
              <p className="label">Inicio del challenge</p>
              <strong>
                {event?.startsAt ? formatDate(event.startsAt) : "Por confirmar"}
              </strong>
            </div>
            <div>
              <p className="label">Cierre de entregas</p>
              <strong>
                {closeAt
                  ? `${formatDate(closeAt)}, ${formatTime(closeAt)}`
                  : "Fecha por confirmar"}
              </strong>
              {closeAt ? (
                <p className="hint" style={{ margin: "0.25rem 0 0" }}>
                  Hora de Costa Rica
                </p>
              ) : null}
            </div>
            <div>
              <p className="label">Demo Day</p>
              <strong>Por confirmar</strong>
            </div>
          </div>
        </div>
      </section>
      {signedIn ? null : (
        <>
          <section className="section">
            <div className="wrap">
              <h2>Cómo participa tu equipo</h2>
              <div className="steps">
                <div className="step">
                  <p className="num">1</p>
                  <h3>Creá tu perfil</h3>
                  <p>
                    Registro con correo y contraseña. En el perfil se editan los
                    datos y, si aplica, se activa «busco equipo».
                  </p>
                </div>
                <div className="step">
                  <p className="num">2</p>
                  <h3>Formá un equipo de 3 a 6</h3>
                  <p>
                    Creá uno y compartí el código, o unite con un link. Para
                    entregar hacen falta al menos tres personas.
                  </p>
                </div>
                <div className="step">
                  <p className="num">3</p>
                  <h3>Entregá el proyecto</h3>
                  <p>
                    Nombre, problema, solución y una URL válida del repositorio.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="section" style={{ borderBottom: 0 }}>
            <div className="wrap">
              <h2>Qué pide la entrega</h2>
              <p className="lead">
                Nombre, problema, solución y una URL válida del repositorio. El
                video, la demo y las diapositivas van como links. Esa pantalla
                sigue con datos de ejemplo hasta que exista la lógica de
                proyectos.
              </p>
            </div>
          </section>
        </>
      )}
    </>
  );
}
