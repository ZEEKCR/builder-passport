import Link from "next/link";
import { connection } from "next/server";

import { Avatar } from "@/components/ui";
import { listParticipants, PARTICIPANTS_LIMIT } from "@/lib/admin/service";
import { parseConsentFilter } from "@/lib/admin/validation";
import { requireRole } from "@/lib/auth/guards";
import { getCurrentEvent } from "@/lib/events/service";
import { noindex } from "@/lib/seo/metadata";

export const metadata = { title: "Participantes · Admin", robots: noindex };
export const instant = false;

function firstValue(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

export default async function ParticipantsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  await requireRole("admin");

  const params = await searchParams;
  const query = firstValue(params.q).slice(0, 100);
  const consent = parseConsentFilter(firstValue(params.consentimiento));
  const event = await getCurrentEvent();
  const people = await listParticipants(event?.id ?? null, { query, consent });
  const filtered = query !== "" || consent !== "todos";
  const countLabel =
    people.length === 1 ? "1 persona" : `${people.length} personas`;

  return (
    <div className="wrap">
      <p className="kicker">
        <Link href="/admin">Panel de admin</Link>
      </p>
      <h1 className="page-title">Participantes</h1>
      <p className="lead">
        Buscá por nombre, correo, usuario o equipo. Entrá a una persona para
        corregir sus datos o generar un link de recuperación de contraseña.
      </p>

      <form className="filter-bar" action="/admin/participantes" role="search">
        <div className="field">
          <label htmlFor="buscar-participante">Buscar</label>
          <input
            id="buscar-participante"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Nombre, correo, usuario o equipo"
            autoComplete="off"
            maxLength={100}
          />
        </div>
        <div className="field">
          <label htmlFor="filtro-consentimiento">Consentimiento</label>
          <select
            id="filtro-consentimiento"
            name="consentimiento"
            defaultValue={consent}
          >
            <option value="todos">Todos</option>
            <option value="si">Aceptó compartir datos</option>
            <option value="no">No aceptó</option>
          </select>
        </div>
        <div className="btn-row">
          <button className="btn btn-primary" type="submit">
            Buscar
          </button>
          {filtered ? (
            <Link className="btn btn-ghost" href="/admin/participantes">
              Limpiar
            </Link>
          ) : null}
        </div>
      </form>

      <p className="kicker" role="status">
        {countLabel}
        {people.length === PARTICIPANTS_LIMIT
          ? ` (se muestran las primeras ${PARTICIPANTS_LIMIT}; afiná la búsqueda)`
          : ""}
      </p>

      <div className="list">
        {people.length === 0 ? (
          <p className="placeholder-text">
            {filtered
              ? "Nadie coincide con esa búsqueda."
              : "Todavía no hay participantes registrados."}
          </p>
        ) : (
          people.map((person) => (
            <article className="list-row" key={person.id}>
              <Avatar />
              <div>
                <h2 className="list-title">
                  <Link href={`/admin/participantes/${person.id}`}>
                    {person.name}
                  </Link>
                </h2>
                <p className="list-sub">
                  {person.email}
                  {person.username ? ` · @${person.username}` : ""}
                </p>
                <div className="person-meta">
                  <span>{person.teamName ?? "Sin equipo"}</span>
                  <span
                    className={
                      person.consent ? "badge badge-ok" : "badge badge-draft"
                    }
                  >
                    {person.consent
                      ? "Con consentimiento"
                      : "Sin consentimiento"}
                  </span>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
