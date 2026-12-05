"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useDemo } from "@/components/demo-provider";
import { Avatar } from "@/components/ui";
import { seekers } from "@/mocks/fixtures";

export function BuscarEquipoScreen() {
  const demo = useDemo();
  const [query, setQuery] = useState("");

  const people = useMemo(() => {
    const list = seekers.map((person) => ({
      username: person.username,
      name: person.name,
      city: person.city,
      skills: person.skills,
    }));
    if (
      demo.profile &&
      demo.profile.role === "participant" &&
      demo.profile.looking_for_team &&
      !demo.team
    ) {
      list.unshift({
        username: demo.profile.username,
        name: demo.profile.name || "Nombre del participante",
        city: demo.profile.city || "Ciudad",
        skills: demo.profile.skills.length > 0 ? demo.profile.skills : ["Habilidad"],
      });
    }
    const needle = query.trim().toLocaleLowerCase("es");
    if (!needle) return list;
    return list.filter((person) =>
      person.skills.some((skill) => skill.toLocaleLowerCase("es").includes(needle)),
    );
  }, [demo.profile, demo.team, query]);

  if (!demo.ready) {
    return (
      <div className="page">
        <p className="wrap">Cargando…</p>
      </div>
    );
  }
  if (!demo.profile) {
    return (
      <div className="page">
        <div className="page-narrow">
          <h1 className="page-title">Personas que buscan equipo</h1>
          <p className="lead">Iniciá sesión para ver la lista.</p>
          <Link className="btn btn-primary" href="/login?next=/buscar-equipo">
            Iniciá sesión
          </Link>
        </div>
      </div>
    );
  }
  if (demo.profile.role === "judge") {
    return (
      <div className="page">
        <div className="wrap">
          <h1 className="page-title">Personas que buscan equipo</h1>
          <p className="lead">
            Esta lista es para participantes y admins. Un juez no arma equipos.
          </p>
        </div>
      </div>
    );
  }

  const countLabel = people.length === 1 ? "1 persona" : `${people.length} personas`;

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">Builder Challenge IID 2026</p>
        <h1 className="page-title">Personas que buscan equipo</h1>
        <p className="lead">
          Acá se listan quienes activaron «busco equipo» en su perfil. Se puede filtrar por
          habilidad. Los perfiles no muestran correo. Las filas de abajo son placeholders para
          mostrar la estructura de la lista.
        </p>
        <div className="filter-bar">
          <div className="field">
            <label htmlFor="filtro-habilidad">Filtrar por habilidad</label>
            <input
              id="filtro-habilidad"
              type="search"
              placeholder="Habilidad"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <p className="kicker">{countLabel}</p>
        </div>
        <div className="list">
          {people.length === 0 ? (
            <p className="placeholder-text">Nadie coincide con ese filtro.</p>
          ) : (
            people.map((person) => (
              <article className="list-row" key={person.username}>
                <Avatar />
                <div>
                  <h2 className="list-title">
                    <Link href={`/u/${person.username}`}>{person.name}</Link>
                  </h2>
                  <p className="list-sub">
                    @{person.username} · {person.city} · Busca equipo
                  </p>
                  <div className="chips">
                    {person.skills.map((skill) => (
                      <span className="chip" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
