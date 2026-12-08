import Link from "next/link";

import { noindex } from "@/lib/seo/metadata";
import { PassportCard } from "@/components/passport-card";
import { ProfileForm } from "@/components/forms/profile-form";
import { requireUser } from "@/lib/auth/guards";
import { photoUploadEnabled } from "@/lib/profiles/photo";
import { getConsent, getProfile } from "@/lib/profiles/service";

export const metadata = { title: "Mi perfil", robots: noindex };
export const instant = false;

export default async function Page() {
  const { user } = await requireUser();
  const [profile, consent] = await Promise.all([
    getProfile(user.id),
    getConsent(user.id),
  ]);
  if (!profile) {
    return (
      <div className="page">
        <div className="page-narrow">
          <h1 className="page-title">Mi perfil</h1>
          <p className="lead">Todavía no hay un perfil para esta cuenta.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">Tu cuenta</p>
        <h1 className="page-title">Mi perfil</h1>
        <p className="lead">
          Esto se ve en{" "}
          <Link href={`/u/${profile.username}`}>/u/{profile.username}</Link>,
          excepto el correo. El consentimiento se puede cambiar cuando quieras.
        </p>
        <div style={{ marginBottom: "1.5rem" }}>
          <PassportCard
            name={user.name}
            username={profile.username}
            photoUrl={profile.photoUrl}
            bio={profile.bio}
            skills={profile.skills}
            experienceLevel={profile.experienceLevel}
            devBadge={profile.devBadge}
          />
        </div>
        <ProfileForm
          photoEnabled={photoUploadEnabled}
          values={{
            name: user.name,
            username: profile.username,
            bio: profile.bio ?? "",
            city: profile.city ?? "",
            organization: profile.organization ?? "",
            skills: profile.skills.join(", "),
            githubUrl: profile.githubUrl ?? "",
            linkedinUrl: profile.linkedinUrl ?? "",
            portfolioUrl: profile.portfolioUrl ?? "",
            lookingForTeam: profile.lookingForTeam,
            consent,
            photoUrl: profile.photoUrl,
          }}
        />
      </div>
    </div>
  );
}
