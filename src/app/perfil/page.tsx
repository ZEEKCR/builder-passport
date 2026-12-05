import Link from "next/link";
import { notFound } from "next/navigation";

import { requireUser } from "@/lib/auth/guards";
import { photoUploadEnabled } from "@/lib/profiles/photo";
import { getConsent, getProfile } from "@/lib/profiles/service";
import { ProfileForms } from "./profile-forms";

export const metadata = { title: "Mi perfil" };
export const instant = false;

export default async function ProfilePage() {
  const { user } = await requireUser();
  const [profile, consent] = await Promise.all([
    getProfile(user.id),
    getConsent(user.id),
  ]);

  if (!profile) notFound();

  return (
    <div className="wrap">
      <p className="kicker">Tu cuenta</p>
      <h1 className="page-title">Mi perfil</h1>
      <p className="lead">
        Esto se ve en{" "}
        <Link href={`/u/${profile.username}`}>/u/{profile.username}</Link>,
        excepto el correo. El consentimiento se puede cambiar cuando quieras.
      </p>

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
