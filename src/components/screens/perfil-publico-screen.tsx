"use client";

import Link from "next/link";
import { useDemo } from "@/components/demo-provider";
import { Avatar } from "@/components/ui";
import { seekers } from "@/mocks/fixtures";
import type { Profile } from "@/types/domain";

type PublicView = {
  name: string;
  username: string;
  city: string;
  organization: string;
  bio: string;
  skills: string[];
  github_url: string;
  linkedin_url: string;
  portfolio_url: string;
  teamName: string | null;
  placeholderLinks: boolean;
};

function fromProfile(profile: Profile, teamName: string | null): PublicView {
  return {
    name: profile.name || "Nombre del participante",
    username: profile.username,
    city: profile.city,
    organization: profile.organization,
    bio: profile.bio,
    skills: profile.skills,
    github_url: profile.github_url,
    linkedin_url: profile.linkedin_url,
    portfolio_url: profile.portfolio_url,
    teamName,
    placeholderLinks: false,
  };
}

const placeholderView = (username: string, teamName: string | null): PublicView => ({
  name: "Nombre del participante",
  username,
  city: "Ciudad",
  organization: "Organización",
  bio: "La bio del participante aparece aquí (máximo 280 caracteres).",
  skills: ["Habilidad"],
  github_url: "",
  linkedin_url: "",
  portfolio_url: "",
  teamName,
  placeholderLinks: true,
});

export function PublicProfileScreen({ username }: { username: string }) {
  const demo = useDemo();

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
          <h1 className="page-title">Perfil público</h1>
          <p className="lead">Iniciá sesión para ver perfiles.</p>
          <Link className="btn btn-primary" href={`/login?next=/u/${username}`}>
            Iniciá sesión
          </Link>
        </div>
      </div>
    );
  }

  const seeker = seekers.find((person) => person.username === username);
  const self = demo.profile.username === username;
  const knownPlaceholder = ["usuario", "usuario-b", "usuario-c", "usuario-lead"].includes(username);
  const view: PublicView | null = self
    ? fromProfile(demo.profile, demo.team?.name ?? null)
    : seeker
      ? {
          name: seeker.name,
          username: seeker.username,
          city: seeker.city,
          organization: seeker.organization,
          bio: seeker.bio,
          skills: seeker.skills,
          github_url: "",
          linkedin_url: "",
          portfolio_url: "",
          teamName: null,
          placeholderLinks: true,
        }
      : knownPlaceholder
        ? placeholderView(username, "Nombre del equipo")
        : null;

  if (!view) {
    return (
      <div className="page">
        <div className="page-narrow">
          <h1 className="page-title">No encontramos ese perfil</h1>
          <p className="lead">Revisá el usuario o volvé a la lista de quienes buscan equipo.</p>
          <Link className="btn btn-secondary" href="/buscar-equipo">
            Buscar equipo
          </Link>
        </div>
      </div>
    );
  }

  const meta = [view.username ? `@${view.username}` : "", view.city, view.organization]
    .filter(Boolean)
    .join(" · ");
  const links = [
    ["GitHub", view.github_url],
    ["LinkedIn", view.linkedin_url],
    ["Portafolio", view.portfolio_url],
  ] as const;

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">Perfil público · /u/{view.username}</p>
        <p className="hint">
          Datos de ejemplo. Sin datos de participantes reales; lo que se ve es un placeholder.
        </p>
        <div className="split split-main">
          <div>
            <div className="person-meta" style={{ marginBottom: "1rem" }}>
              <Avatar large />
              <div>
                <h1 className="page-title" style={{ margin: 0 }}>
                  {view.name}
                </h1>
                <p className="kicker" style={{ margin: "0.35rem 0 0" }}>
                  {meta}
                </p>
              </div>
            </div>
            <p className={`lead${view.bio ? "" : " placeholder-text"}`}>
              {view.bio || "La bio del participante aparece aquí (máximo 280 caracteres)."}
            </p>
            <div className="chips" style={{ marginBottom: "1.5rem" }}>
              {(view.skills.length > 0 ? view.skills : ["Habilidad"]).map((skill) => (
                <span className="chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
            <p>
              {links.map(([label, href], index) => (
                <span key={label}>
                  {index > 0 ? " · " : null}
                  {href ? (
                    <a href={href}>{label}</a>
                  ) : (
                    <span className="placeholder-text">{label}</span>
                  )}
                </span>
              ))}
            </p>
          </div>
          <aside className="card">
            <p className="kicker">Equipo en este evento</p>
            {view.teamName ? (
              <>
                <p className="list-title">
                  {self ? <Link href="/equipo">{view.teamName}</Link> : view.teamName}
                </p>
                <p className="list-sub">
                  Integrantes del equipo · el lead se indica en la vista del equipo.
                </p>
              </>
            ) : (
              <p className="list-sub">Todavía no está en un equipo.</p>
            )}
            <p className="hint">El correo no se muestra en el perfil público.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
