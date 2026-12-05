"use client";

import Link from "next/link";
import { useState } from "react";

import { Avatar } from "@/components/avatar";
import type { LookingForTeamPerson } from "@/lib/teams/service";

export function PeopleList({ people }: { people: LookingForTeamPerson[] }) {
  const [filter, setFilter] = useState("");

  const query = filter.trim().toLowerCase();
  const visible = people.filter((person) => {
    if (!query) return true;
    return [person.name, person.username, person.city ?? "", ...person.skills]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });

  return (
    <>
      <div className="filter-bar">
        <div className="field">
          <label htmlFor="filtro-habilidad">Filtrar por habilidad</label>
          <input
            id="filtro-habilidad"
            type="search"
            placeholder="Habilidad"
            autoComplete="off"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          />
        </div>
        <p className="kicker">
          {visible.length === 1 ? "1 persona" : `${visible.length} personas`}
        </p>
      </div>

      {visible.length === 0 ? (
        <p className="card">No hay personas que coincidan con el filtro.</p>
      ) : (
        <div className="list">
          {visible.map((person) => (
            <article key={person.userId} className="list-row">
              <Avatar src={person.photoUrl} name={person.name} />
              <div>
                <h2 className="list-title">
                  <Link href={`/u/${person.username}`}>{person.name}</Link>
                </h2>
                <p className="list-sub">
                  @{person.username}
                  {person.city ? ` · ${person.city}` : ""}
                  {person.organization ? ` · ${person.organization}` : ""}
                  {" · Busca equipo"}
                </p>
                {person.skills.length > 0 ? (
                  <div className="chips">
                    {person.skills.map((skill) => (
                      <span key={skill} className="chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
