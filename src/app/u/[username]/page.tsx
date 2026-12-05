import { notFound } from "next/navigation";

import { requireUser } from "@/lib/auth/guards";
import { getPublicProfile } from "@/lib/profiles/service";
import { safeDecodeSegment } from "@/lib/validation";

export const metadata = { title: "Perfil público" };
export const instant = false;

export default async function Page({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const decoded = safeDecodeSegment(username);
  if (!decoded) notFound();
  await requireUser();
  const profile = await getPublicProfile(decoded);
  if (!profile) notFound();

  const meta = [
    profile.username ? `@${profile.username}` : "",
    profile.city,
    profile.organization,
  ]
    .filter(Boolean)
    .join(" · ");
  const links = [
    ["GitHub", profile.githubUrl],
    ["LinkedIn", profile.linkedinUrl],
    ["Portafolio", profile.portfolioUrl],
  ] as const;

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">Perfil público · /u/{profile.username}</p>
        <div className="split split-main">
          <div>
            <div className="person-meta" style={{ marginBottom: "1rem" }}>
              {profile.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="avatar avatar-lg"
                  src={profile.photoUrl}
                  alt=""
                />
              ) : (
                <span
                  className="avatar avatar-lg avatar-empty"
                  aria-hidden="true"
                />
              )}
              <div>
                <h1 className="page-title" style={{ margin: 0 }}>
                  {profile.name}
                </h1>
                <p className="kicker" style={{ margin: "0.35rem 0 0" }}>
                  {meta}
                </p>
              </div>
            </div>
            <p className={`lead${profile.bio ? "" : "placeholder-text"}`}>
              {profile.bio ||
                "La bio del participante aparece aquí (máximo 280 caracteres)."}
            </p>
            <div className="chips" style={{ marginBottom: "1.5rem" }}>
              {(profile.skills.length > 0
                ? profile.skills
                : ["Sin habilidades"]
              ).map((skill) => (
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
            <p className="kicker">Busca equipo</p>
            <p className="list-sub">
              {profile.lookingForTeam
                ? "Esta persona activó «busco equipo»."
                : "Esta persona no está buscando equipo."}
            </p>
            <p className="hint">
              El correo no se muestra en el perfil público.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
