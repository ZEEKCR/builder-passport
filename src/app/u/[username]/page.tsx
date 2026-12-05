import Link from "next/link";
import { notFound } from "next/navigation";

import { Avatar } from "@/components/avatar";
import { DevBadge } from "@/components/dev-badge";
import { requireUser } from "@/lib/auth/guards";
import { experienceLevelLabel } from "@/lib/profiles/experience";
import { getPublicProfile } from "@/lib/profiles/service";
import { noindex } from "@/lib/seo/metadata";

export const metadata = { title: "Perfil público", robots: noindex };
export const instant = false;

export default async function PublicProfilePage({
  params,
}: PageProps<"/u/[username]">) {
  await requireUser();

  const { username } = await params;
  const profile = await getPublicProfile(username);
  if (!profile) notFound();

  return (
    <div className="wrap">
      <p className="kicker">Perfil público · /u/{profile.username}</p>

      <div className="split split-main">
        <div>
          <div
            className="person-meta"
            style={{ marginBottom: "1rem", alignItems: "center" }}
          >
            <Avatar src={profile.photoUrl} name={profile.name} size="lg" />
            <div>
              <h1 className="page-title" style={{ margin: 0 }}>
                {profile.name}
              </h1>
              <p className="kicker" style={{ margin: "0.35rem 0 0" }}>
                @{profile.username}
                {profile.city ? ` · ${profile.city}` : ""}
                {profile.organization ? ` · ${profile.organization}` : ""}
              </p>
              {profile.experienceLevel || profile.devBadge ? (
                <div
                  className="passport-badges"
                  style={{ marginTop: "0.75rem" }}
                >
                  {profile.experienceLevel && !profile.devBadge ? (
                    <span className="badge badge-sent">
                      {experienceLevelLabel(profile.experienceLevel)}
                    </span>
                  ) : null}
                  {profile.devBadge ? <DevBadge /> : null}
                </div>
              ) : null}
            </div>
          </div>

          {profile.bio ? (
            <p className="lead">{profile.bio}</p>
          ) : (
            <p className="lead placeholder-text">
              Este perfil todavía no tiene bio.
            </p>
          )}

          {profile.skills.length > 0 ? (
            <div className="chips" style={{ marginBottom: "1.5rem" }}>
              {profile.skills.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          ) : null}

          {profile.githubUrl || profile.linkedinUrl || profile.portfolioUrl ? (
            <p>
              {profile.githubUrl ? (
                <a href={profile.githubUrl} rel="noreferrer noopener">
                  GitHub
                </a>
              ) : null}
              {profile.githubUrl &&
              (profile.linkedinUrl || profile.portfolioUrl)
                ? " · "
                : null}
              {profile.linkedinUrl ? (
                <a href={profile.linkedinUrl} rel="noreferrer noopener">
                  LinkedIn
                </a>
              ) : null}
              {profile.linkedinUrl && profile.portfolioUrl ? " · " : null}
              {profile.portfolioUrl ? (
                <a href={profile.portfolioUrl} rel="noreferrer noopener">
                  Portafolio
                </a>
              ) : null}
            </p>
          ) : null}
        </div>

        <aside className="card">
          <p className="kicker">Estado</p>
          <p className="list-title">
            {profile.lookingForTeam ? (
              <span className="badge badge-open">Busca equipo</span>
            ) : (
              <span className="badge badge-draft">No busca equipo</span>
            )}
          </p>
          <p className="list-sub">
            El correo y los datos privados no se muestran en el perfil público.
          </p>
          <p className="hint">
            <Link href="/buscar-equipo">
              Ver más personas que buscan equipo
            </Link>
          </p>
        </aside>
      </div>
    </div>
  );
}
