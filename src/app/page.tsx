import Link from "next/link";
import { connection } from "next/server";

import { eventIsOpen, getCurrentEvent } from "@/lib/events/service";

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

  const event = await getCurrentEvent();
  const open = event ? eventIsOpen(event) : false;

  return (
    <>
      <section className="hero">
        <div className="hero-rail" aria-hidden="true" />
        <div className="wrap hero-inner">
          <p className="kicker">
            {event?.name ?? "Builder Challenge IID 2026"}{" "}
            <span className={`badge ${open ? "badge-open" : "badge-closed"}`}>
              {open ? "Abierto" : "Cerrado"}
            </span>
          </p>
          <h1>The future is built together.</h1>
          <p className="lead">
            El Builder Passport es la plataforma del Builder Challenge del
            Innovation &amp; Impact Day: creá tu perfil, formá un equipo de 3 a
            6 personas y entregá el proyecto antes del cierre.
          </p>
          <div className="btn-row">
            <Link className="btn btn-primary" href="/registro">
              Creá tu perfil
            </Link>
            <Link className="btn btn-secondary" href="/login">
              Iniciá sesión
            </Link>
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
                {event
                  ? `${formatDate(event.submissionsCloseAt)}, ${formatTime(event.submissionsCloseAt)}`
                  : "Por confirmar"}
              </strong>
              <p className="hint" style={{ margin: "0.25rem 0 0" }}>
                Hora de Costa Rica
              </p>
            </div>
            <div>
              <p className="label">Demo Day</p>
              <strong>Por confirmar</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Cómo participa tu equipo</h2>
          <div className="steps">
            <div className="step">
              <p className="num">1</p>
              <h3>Creá tu perfil</h3>
              <p>
                Registro con correo y contraseña. En el perfil se editan los
                datos y, si aplica, se activa “busco equipo”.
              </p>
            </div>
            <div className="step">
              <p className="num">2</p>
              <h3>Formá un equipo de 3 a 6</h3>
              <p>
                Creá uno y compartí el código, o unite con un link. Un equipo de
                1 o 2 puede existir mientras se arma; para entregar hacen falta
                al menos tres personas.
              </p>
            </div>
            <div className="step">
              <p className="num">3</p>
              <h3>Entregá el proyecto</h3>
              <p>
                Nombre, problema, solución y una URL válida del repositorio. Los
                jueces califican por criterios después del cierre.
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
            video, la demo y las diapositivas van como links (YouTube, Loom o
            Drive); no se suben videos a la plataforma. Los criterios de
            calificación son: Problema, Solución, Ejecución técnica, Impacto y
            Presentación.
          </p>
        </div>
      </section>
    </>
  );
}
