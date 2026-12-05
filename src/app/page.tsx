import Link from "next/link";
import { connection } from "next/server";

import { CriteriaScroll } from "@/app/criteria-scroll";
import { Countdown } from "@/components/countdown";
import { JsonLd } from "@/components/json-ld";
import { getSession } from "@/lib/auth/guards";
import {
  eventIsOpen,
  getCurrentEvent,
  isPastClose,
} from "@/lib/events/service";
import { buildFaq } from "@/lib/seo/faq";
import { zeek } from "@/lib/seo/site";
import { buildHomeJsonLd } from "@/lib/seo/structured-data";

export const instant = false;

const TBC = "Fecha por confirmar";

function formatDate(date: Date, withYear = true): string {
  return date.toLocaleDateString("es-CR", {
    day: "numeric",
    month: "long",
    ...(withYear ? { year: "numeric" as const } : {}),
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

function FaqAnswer({ text }: { text: string }) {
  const parts = text.split(/(ZEEK|https:\/\/www\.zeek\.es\/)/g);
  return (
    <p>
      {parts.map((part, index) =>
        part === "ZEEK" || part === "https://www.zeek.es/" ? (
          <a
            key={index}
            href={zeek.url}
            target="_blank"
            rel="noreferrer noopener"
          >
            {part === "ZEEK" ? "ZEEK" : "zeek.es"}
          </a>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </p>
  );
}

export default async function HomePage() {
  await connection();
  const [session, event] = await Promise.all([getSession(), getCurrentEvent()]);
  const open = event ? eventIsOpen(event) : false;
  const closed = event
    ? isPastClose(event) || event.status === "closed"
    : false;
  const upcoming = event?.status === "upcoming" && !closed;
  const start = event?.startsAt ?? null;
  const close = event?.submissionsCloseAt ?? null;
  const signedIn = Boolean(session);
  const closeLabel = close
    ? `${formatDate(close)} a las ${formatTime(close)} (hora de Costa Rica)`
    : null;
  const faq = buildFaq(closeLabel);

  return (
    <>
      <JsonLd data={buildHomeJsonLd({ event, faq })} />
      <section className="hero">
        <div className="hero-rail" aria-hidden="true" />
        <div className="wrap hero-inner">
          <p className="kicker">
            {event?.name ?? "Builder Challenge IID 2026"}{" "}
            {event ? (
              <span
                className={`badge ${
                  open && !closed
                    ? "badge-open"
                    : upcoming
                      ? "badge-draft"
                      : "badge-closed"
                }`}
              >
                {open && !closed ? "Abierto" : upcoming ? "Próximo" : "Cerrado"}
              </span>
            ) : null}
          </p>
          <h1>
            {signedIn
              ? "Seguí con tu equipo y el proyecto."
              : "The future is built together."}
          </h1>
          <p className="lead">
            {signedIn
              ? close
                ? `El cierre de entregas es el ${formatDate(close, false)} a las ${formatTime(close)}, hora de Costa Rica. Desde acá podés ir al perfil, al equipo o al proyecto.`
                : "La fecha de cierre de entregas está por confirmar. Desde acá podés ir al perfil, al equipo o al proyecto."
              : close
                ? `El Builder Passport es la plataforma del Builder Challenge del Innovation & Impact Day: creá tu perfil, formá un equipo de 3 a 6 personas y entregá el proyecto antes del ${formatDate(close, false)}.`
                : "El Builder Passport es la plataforma del Builder Challenge del Innovation & Impact Day: creá tu perfil, formá un equipo de 3 a 6 personas y entregá el proyecto. La fecha de cierre está por confirmar."}
          </p>
          {signedIn && close ? (
            <Countdown
              closeAt={close.toISOString()}
              status={`Cierre de entregas: ${formatDate(close)}, ${formatTime(close)}, hora de Costa Rica.`}
            />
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
              <strong>{start ? formatDate(start) : TBC}</strong>
            </div>
            <div>
              <p className="label">Cierre de entregas</p>
              <strong>
                {close
                  ? `${formatDate(close, false)}, ${formatTime(close)}`
                  : TBC}
              </strong>
              {close ? (
                <p className="hint" style={{ margin: "0.25rem 0 0" }}>
                  Hora de Costa Rica
                </p>
              ) : null}
            </div>
            <div>
              <p className="label">Demo Day</p>
              <strong>{TBC}</strong>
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
                    Creá uno y compartí el código, o unite con un link. Un
                    equipo de 1 o 2 puede existir mientras se arma; para
                    entregar hacen falta al menos tres personas.
                  </p>
                </div>
                <div className="step">
                  <p className="num">3</p>
                  <h3>Entregá el proyecto</h3>
                  <p>
                    Nombre, problema, solución y una URL válida del repositorio.
                    Los jueces califican por criterios después del cierre.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="section">
            <div className="wrap">
              <h2>Qué pide la entrega</h2>
              <p className="lead">
                Nombre, problema, solución y una URL válida del repositorio. El
                video, la demo y las diapositivas van como links (YouTube, Loom
                o Drive); no se suben videos a la plataforma. Los criterios de
                calificación son: Problema, Solución, Ejecución técnica, Impacto
                y Presentación.
              </p>
            </div>
          </section>
        </>
      )}
      <section className="section" id="entrega">
        <div className="wrap">
          <h2>Requisitos de entrega</h2>
          <p className="lead">
            Estos son los requisitos que debés cumplir para entregar tu
            proyecto. Asegurate de incluir toda la información necesaria para
            que el jurado pueda comprender, evaluar y probar tu solución.
          </p>
          <div className="table-wrap">
            <table className="deliverable-table">
              <caption className="visually-hidden">
                Campos del proyecto, formato y si son obligatorios
              </caption>
              <thead>
                <tr>
                  <th scope="col">Campo</th>
                  <th scope="col">Qué se ocupa</th>
                  <th scope="col">Formato</th>
                  <th scope="col">Estado</th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ["Nombre", "El nombre del proyecto.", "Texto", true],
                    [
                      "Problema",
                      "Qué problema resuelve y para quién.",
                      "Texto",
                      true,
                    ],
                    [
                      "Solución",
                      "Cómo el equipo resuelve ese problema.",
                      "Texto",
                      true,
                    ],
                    [
                      "Repositorio",
                      "URL pública del código del proyecto.",
                      "Link http(s)",
                      true,
                    ],
                    [
                      "Video",
                      "Pitch o demo grabada del proyecto.",
                      "YouTube, Loom o Drive",
                      false,
                    ],
                    [
                      "Demo",
                      "Demo funcional o prototipo navegable.",
                      "Link",
                      false,
                    ],
                    [
                      "Diapositivas",
                      "Presentación del proyecto.",
                      "Link",
                      false,
                    ],
                  ] as const
                ).map(([campo, ocupa, formato, required]) => (
                  <tr key={campo}>
                    <th scope="row">{campo}</th>
                    <td data-label="Qué se ocupa">{ocupa}</td>
                    <td data-label="Formato">{formato}</td>
                    <td data-label="Estado">
                      <span className={required ? "badge badge-open" : "badge"}>
                        {required ? "Obligatorio" : "Opcional"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="hint">
            Los videos no se suben a la plataforma: se guarda solo el link.
          </p>
          <CriteriaScroll />
        </div>
      </section>
      <section className="section section-faq" id="preguntas-frecuentes">
        <div className="wrap">
          <h2>Preguntas frecuentes</h2>
          <p className="lead">
            El Builder Challenge IID 2026 lo organiza{" "}
            <a href={zeek.url} target="_blank" rel="noreferrer noopener">
              ZEEK
            </a>
            , una comunidad sin fines de lucro de Costa Rica que impulsa a
            builders con educación, comunidad y oportunidades.
          </p>
          <div className="faq-list">
            {faq.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>{item.question}</summary>
                <FaqAnswer text={item.answer} />
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
