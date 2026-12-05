import Link from "next/link";
import { connection } from "next/server";

import { JsonLd } from "@/components/json-ld";
import { eventIsOpen, getCurrentEvent } from "@/lib/events/service";
import { buildFaq } from "@/lib/seo/faq";
import { zeek } from "@/lib/seo/site";
import { buildHomeJsonLd } from "@/lib/seo/structured-data";
import { CriteriaScroll } from "./criteria-scroll";

export const instant = false;

export const metadata = {
  title: {
    absolute: "Builder Passport · Builder Challenge IID 2026 · ZEEK",
  },
  description:
    "Creá tu perfil, formá un equipo de 3 a 6 personas y entregá tu proyecto en el Builder Challenge IID 2026 de ZEEK, Costa Rica.",
  alternates: { canonical: "/" },
};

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

/** Convierte las menciones de ZEEK y su URL en enlaces al sitio oficial. */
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

  const event = await getCurrentEvent();
  const open = event ? eventIsOpen(event) : false;
  const closeAt = event?.submissionsCloseAt ?? null;
  const closeLabel = closeAt
    ? `${formatDate(closeAt)} a las ${formatTime(closeAt)} (hora de Costa Rica)`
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
            <span className={`badge ${open ? "badge-open" : "badge-closed"}`}>
              {open ? "Abierto" : "Cerrado"}
            </span>
          </p>
          <h1>
            <span className="visually-hidden">Builder Passport · </span>
            The future is built together.
          </h1>
          <p className="lead">
            El Builder Passport es la plataforma de ZEEK para el Builder
            Challenge del Innovation &amp; Impact Day: creá tu perfil, formá un
            equipo de 3 a 6 personas y entregá el proyecto antes del cierre.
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

      <section className="section section-glass">
        <div className="wrap">
          <h2>¿Cómo participar?</h2>
          <div className="glass-steps">
            <div
              className="glass-card"
              style={{
                backdropFilter: "blur(18px) saturate(130%)",
                WebkitBackdropFilter: "blur(18px) saturate(130%)",
              }}
            >
              <p className="num">1</p>
              <h3>Creá tu perfil</h3>
              <p>
                Registrate con correo y contraseña. En tu perfil contás quién
                sos y si buscás equipo.
              </p>
            </div>
            <div
              className="glass-card"
              style={{
                backdropFilter: "blur(18px) saturate(130%)",
                WebkitBackdropFilter: "blur(18px) saturate(130%)",
              }}
            >
              <p className="num">2</p>
              <h3>Formá un equipo de 3 a 6</h3>
              <p>
                Creá uno y compartí el código, o unite con un link. Para
                entregar hacen falta entre 3 y 6 personas.
              </p>
            </div>
            <div
              className="glass-card"
              style={{
                backdropFilter: "blur(18px) saturate(130%)",
                WebkitBackdropFilter: "blur(18px) saturate(130%)",
              }}
            >
              <p className="num">3</p>
              <h3>Entregá el proyecto</h3>
              <p>
                Nombre, problema, solución y repo válido. Los jueces califican
                por criterios después del cierre.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="entrega" style={{ borderBottom: 0 }}>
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
                <tr>
                  <th scope="row">Nombre</th>
                  <td data-label="Qué se ocupa">El nombre del proyecto.</td>
                  <td data-label="Formato">Texto</td>
                  <td data-label="Estado">
                    <span className="badge badge-open">Obligatorio</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Problema</th>
                  <td data-label="Qué se ocupa">
                    Qué problema resuelve y para quién.
                  </td>
                  <td data-label="Formato">Texto</td>
                  <td data-label="Estado">
                    <span className="badge badge-open">Obligatorio</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Solución</th>
                  <td data-label="Qué se ocupa">
                    Cómo el equipo resuelve ese problema.
                  </td>
                  <td data-label="Formato">Texto</td>
                  <td data-label="Estado">
                    <span className="badge badge-open">Obligatorio</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Repositorio</th>
                  <td data-label="Qué se ocupa">
                    URL pública del código del proyecto.
                  </td>
                  <td data-label="Formato">Link http(s)</td>
                  <td data-label="Estado">
                    <span className="badge badge-open">Obligatorio</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Video</th>
                  <td data-label="Qué se ocupa">
                    Pitch o demo grabada del proyecto.
                  </td>
                  <td data-label="Formato">YouTube, Loom o Drive</td>
                  <td data-label="Estado">
                    <span className="badge">Opcional</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Demo</th>
                  <td data-label="Qué se ocupa">
                    Demo funcional o prototipo navegable.
                  </td>
                  <td data-label="Formato">Link</td>
                  <td data-label="Estado">
                    <span className="badge">Opcional</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Diapositivas</th>
                  <td data-label="Qué se ocupa">Presentación del proyecto.</td>
                  <td data-label="Formato">Link</td>
                  <td data-label="Estado">
                    <span className="badge">Opcional</span>
                  </td>
                </tr>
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
