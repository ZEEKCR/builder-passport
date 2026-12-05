import { and, eq, sql } from "drizzle-orm";

import { db } from "@/lib/db";
import { isUniqueViolation } from "@/lib/db/errors";
import { consents, profiles, users, type Profile } from "@/lib/db/schema";
import type { ExperienceLevel } from "./experience";
import { normalizeUsername, parseSkills, suggestUsername } from "./validation";

export class ProfileError extends Error {
  constructor(
    public code: "username_taken" | "not_found" | "invalid_username",
    message: string,
  ) {
    super(message);
    this.name = "ProfileError";
  }
}

export type ProfileInput = {
  username: string;
  bio: string;
  city: string;
  organization: string;
  skills: string[];
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  lookingForTeam: boolean;
};

export type PublicProfile = {
  username: string;
  name: string;
  photoUrl: string | null;
  bio: string | null;
  city: string | null;
  organization: string | null;
  skills: string[];
  experienceLevel: ExperienceLevel | null;
  devBadge: boolean;
  githubUrl: string | null;
  linkedinUrl: string | null;
  portfolioUrl: string | null;
  lookingForTeam: boolean;
};

export async function usernameIsAvailable(
  username: string,
  excludeUserId?: string,
): Promise<boolean> {
  const rows = await db
    .select({ userId: profiles.userId })
    .from(profiles)
    .where(sql`lower(${profiles.username}) = ${normalizeUsername(username)}`)
    .limit(1);

  const found = rows[0];
  if (!found) return true;
  return found.userId === excludeUserId;
}

/** Genera un username único agregando un sufijo corto si hace falta. */
export async function uniqueUsername(
  preferred: string | undefined,
  name: string,
  email: string,
): Promise<string> {
  const base =
    normalizeUsername(preferred ?? "") || suggestUsername(name, email);

  if (await usernameIsAvailable(base)) return base;

  for (let attempt = 0; attempt < 20; attempt += 1) {
    const suffix = Math.floor(Math.random() * 9000 + 1000).toString();
    const candidate = `${base.slice(0, 30 - suffix.length - 1)}_${suffix}`;
    if (await usernameIsAvailable(candidate)) return candidate;
  }

  throw new ProfileError(
    "username_taken",
    "No pudimos generar un nombre de usuario. Probá con otro.",
  );
}

export async function createProfileForUser(input: {
  userId: string;
  name: string;
  email: string;
  username?: string;
  shareWithSponsors: boolean;
  bio?: string;
  skills?: string[];
  experienceLevel?: ExperienceLevel | null;
  devBadge?: boolean;
}): Promise<Profile> {
  const username = await uniqueUsername(
    input.username,
    input.name,
    input.email,
  );

  try {
    return await db.transaction(async (tx) => {
      const [profile] = await tx
        .insert(profiles)
        .values({
          userId: input.userId,
          username,
          bio: input.bio?.trim() || null,
          skills: parseSkills(input.skills ?? []),
          experienceLevel: input.experienceLevel ?? null,
          devBadge: input.devBadge ?? false,
        })
        .returning();

      await tx
        .insert(consents)
        .values({
          userId: input.userId,
          type: "share_with_sponsors",
          accepted: input.shareWithSponsors,
          acceptedAt: input.shareWithSponsors ? new Date() : null,
        })
        .onConflictDoUpdate({
          target: [consents.userId, consents.type],
          set: {
            accepted: input.shareWithSponsors,
            acceptedAt: input.shareWithSponsors ? new Date() : null,
          },
        });

      return profile;
    });
  } catch (error) {
    if (isUniqueViolation(error, "profiles_username_unique")) {
      throw new ProfileError(
        "username_taken",
        "Ese nombre de usuario ya está en uso. Probá con otro.",
      );
    }
    throw error;
  }
}

export async function getProfile(userId: string): Promise<Profile | null> {
  const rows = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, userId))
    .limit(1);
  return rows[0] ?? null;
}

/** Perfil público: nunca incluye correo ni datos privados. */
export async function getPublicProfile(
  username: string,
): Promise<PublicProfile | null> {
  const rows = await db
    .select({
      username: profiles.username,
      name: users.name,
      photoUrl: profiles.photoUrl,
      bio: profiles.bio,
      city: profiles.city,
      organization: profiles.organization,
      skills: profiles.skills,
      experienceLevel: profiles.experienceLevel,
      devBadge: profiles.devBadge,
      githubUrl: profiles.githubUrl,
      linkedinUrl: profiles.linkedinUrl,
      portfolioUrl: profiles.portfolioUrl,
      lookingForTeam: profiles.lookingForTeam,
    })
    .from(profiles)
    .innerJoin(users, eq(users.id, profiles.userId))
    .where(sql`lower(${profiles.username}) = ${normalizeUsername(username)}`)
    .limit(1);

  return rows[0] ?? null;
}

export async function updateProfile(
  userId: string,
  input: ProfileInput,
): Promise<Profile> {
  const username = normalizeUsername(input.username);

  if (!(await usernameIsAvailable(username, userId))) {
    throw new ProfileError(
      "username_taken",
      "Ese nombre de usuario ya está en uso. Probá con otro.",
    );
  }

  try {
    const [profile] = await db
      .update(profiles)
      .set({
        username,
        bio: input.bio.trim() || null,
        city: input.city.trim() || null,
        organization: input.organization.trim() || null,
        skills: parseSkills(input.skills),
        githubUrl: input.githubUrl.trim() || null,
        linkedinUrl: input.linkedinUrl.trim() || null,
        portfolioUrl: input.portfolioUrl.trim() || null,
        lookingForTeam: input.lookingForTeam,
      })
      .where(eq(profiles.userId, userId))
      .returning();

    if (!profile) {
      throw new ProfileError("not_found", "No encontramos tu perfil.");
    }
    return profile;
  } catch (error) {
    if (isUniqueViolation(error, "profiles_username_unique")) {
      throw new ProfileError(
        "username_taken",
        "Ese nombre de usuario ya está en uso. Probá con otro.",
      );
    }
    throw error;
  }
}

export async function updatePhotoUrl(
  userId: string,
  photoUrl: string,
): Promise<void> {
  await db
    .update(profiles)
    .set({ photoUrl })
    .where(eq(profiles.userId, userId));
}

export async function getConsent(userId: string): Promise<boolean> {
  const rows = await db
    .select({ accepted: consents.accepted })
    .from(consents)
    .where(
      and(
        eq(consents.userId, userId),
        eq(consents.type, "share_with_sponsors"),
      ),
    )
    .limit(1);
  return rows[0]?.accepted ?? false;
}

export async function setConsent(
  userId: string,
  accepted: boolean,
): Promise<void> {
  await db
    .insert(consents)
    .values({
      userId,
      type: "share_with_sponsors",
      accepted,
      acceptedAt: accepted ? new Date() : null,
    })
    .onConflictDoUpdate({
      target: [consents.userId, consents.type],
      set: { accepted, acceptedAt: accepted ? new Date() : null },
    });
}
