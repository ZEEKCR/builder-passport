import Link from "next/link";
import { redirect } from "next/navigation";

import { PassportCard } from "@/components/passport-card";
import { ScrollToTop } from "@/components/scroll-to-top";
import { requireUser } from "@/lib/auth/guards";
import { photoUploadEnabled } from "@/lib/profiles/photo";
import { getConsent, getProfile } from "@/lib/profiles/service";
import { noindex } from "@/lib/seo/metadata";
import { ProfileForms } from "./profile-forms";

export const metadata = { title: "Mi perfil", robots: noindex };
export const instant = false;

export default async function ProfilePage() {
  const { user } = await requireUser();
  const profile = await getProfile(user.id);

  // Cuentas creadas con Google (o sin perfil) completan el onboarding.
  if (!profile) redirect("/registro");

  const consent = await getConsent(user.id);

  return (
    <div className="wrap">
      <ScrollToTop />
      <p className="kicker">Tu cuenta</p>
      <h1 className="page-title">Mi perfil</h1>
      <p className="lead">
        Esto se ve en{" "}
        <Link href={`/u/${profile.username}`}>/u/{profile.username}</Link>,
        excepto el correo. El consentimiento se puede cambiar cuando quieras.
      </p>

      <PassportCard
        name={user.name}
        username={profile.username}
        photoUrl={profile.photoUrl}
        bio={profile.bio}
        skills={profile.skills}
        experienceLevel={profile.experienceLevel}
        devBadge={profile.devBadge}
      />

      <ProfileForms
        profile={{
          username: profile.username,
          photoUrl: profile.photoUrl,
          bio: profile.bio ?? "",
          city: profile.city ?? "",
          organization: profile.organization ?? "",
          skills: profile.skills.join(", "),
          githubUrl: profile.githubUrl ?? "",
          linkedinUrl: profile.linkedinUrl ?? "",
          portfolioUrl: profile.portfolioUrl ?? "",
          lookingForTeam: profile.lookingForTeam,
        }}
        consent={consent}
        photoEnabled={photoUploadEnabled}
      />
    </div>
  );
}
