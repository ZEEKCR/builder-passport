import Image from "next/image";
import { notFound } from "next/navigation";

import { requireUser } from "@/lib/auth/guards";
import { getPublicProfile } from "@/lib/profiles/service";

export const metadata = { title: "Perfil público" };
export const instant = false;

export default async function PublicProfilePage({
  params,
}: PageProps<"/u/[username]">) {
  // El perfil público solo lo ven personas con sesión (docs/PLAN.md).
  await requireUser();

  const { username } = await params;
  const profile = await getPublicProfile(username);
  if (!profile) notFound();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <header className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        {profile.photoUrl ? (
          <Image
            src={profile.photoUrl}
            alt={`Foto de ${profile.name}`}
            width={96}
            height={96}
            className="size-24 rounded-full object-cover"
            unoptimized
          />
        ) : (
          <div className="border-border text-muted flex size-24 items-center justify-center rounded-full border border-dashed font-mono text-xs">
            Sin foto
          </div>
        )}

        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            {profile.name}
          </h1>
          <p className="text-muted font-mono text-sm">@{profile.username}</p>
          {profile.city || profile.organization ? (
            <p className="text-muted mt-1 text-sm">
              {[profile.city, profile.organization].filter(Boolean).join(" · ")}
            </p>
          ) : null}
        </div>
      </header>

      {profile.bio ? (
        <p className="text-base leading-relaxed">{profile.bio}</p>
      ) : null}

      {profile.skills.length > 0 ? (
        <section>
          <h2 className="text-muted font-mono text-xs tracking-[0.2em] uppercase">
            Habilidades
          </h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <li
                key={skill}
                className="border-border bg-surface rounded-full border px-3 py-1 text-sm"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {(profile.githubUrl || profile.linkedinUrl || profile.portfolioUrl) && (
        <section className="flex flex-wrap gap-4 text-sm">
          {profile.githubUrl ? (
            <a
              className="underline"
              href={profile.githubUrl}
              rel="noreferrer noopener"
            >
              GitHub
            </a>
          ) : null}
          {profile.linkedinUrl ? (
            <a
              className="underline"
              href={profile.linkedinUrl}
              rel="noreferrer noopener"
            >
              LinkedIn
            </a>
          ) : null}
          {profile.portfolioUrl ? (
            <a
              className="underline"
              href={profile.portfolioUrl}
              rel="noreferrer noopener"
            >
              Portafolio
            </a>
          ) : null}
        </section>
      )}

      {profile.lookingForTeam ? (
        <p className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900">
          Busca equipo para el Builder Challenge.
        </p>
      ) : null}
    </div>
  );
}
