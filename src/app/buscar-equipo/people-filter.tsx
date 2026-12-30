"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { Avatar } from "@/components/ui";

type Person = {
  userId: string;
  name: string;
  username: string;
  city: string | null;
  skills: string[];
};

export function PeopleFilter({ people }: { people: Person[] }) {
  const [query, setQuery] = useState("");
  const visible = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("es");
    if (!needle) return people;
    return people.filter((person) =>
      person.skills.some((skill) =>
        skill.toLocaleLowerCase("es").includes(needle),
      ),
    );
  }, [people, query]);
  const countLabel =
    visible.length === 1 ? "1 persona" : `${visible.length} personas`;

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
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <p className="kicker" aria-live="polite">
          {countLabel}
        </p>
      </div>
      <div className="list">
        {visible.length === 0 ? (
          <p className="placeholder-text">Nadie coincide con ese filtro.</p>
        ) : (
          visible.map((person) => (
            <article className="list-row" key={person.userId}>
              <Avatar />
              <div>
                <h2 className="list-title">
                  <Link href={`/u/${person.username}`}>{person.name}</Link>
                </h2>
                <p className="list-sub">
                  @{person.username}
                  {person.city ? ` · ${person.city}` : ""} · Busca equipo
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
    </>
  );
}
