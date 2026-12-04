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
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <p className="text-muted font-mono text-xs tracking-[0.2em] uppercase">
          Mi perfil
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">{user.name}</h1>
        <p className="text-muted text-sm">{user.email}</p>
        <Link
          href={`/u/${profile.username}`}
          className="text-zeek-violet text-sm font-semibold underline"
        >
          Ver mi perfil público
        </Link>
      </header>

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
