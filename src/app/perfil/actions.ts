"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { requireUser } from "@/lib/auth/guards";
import type { ActionState } from "@/lib/forms";
import { formBoolean, formField } from "@/lib/forms";
import { uploadProfilePhoto } from "@/lib/profiles/photo";
import {
  ProfileError,
  setConsent,
  updateProfile,
} from "@/lib/profiles/service";
import {
  bioError,
  parseSkills,
  urlError,
  usernameError,
} from "@/lib/profiles/validation";

const optionalText = (max: number) =>
  z.string().trim().max(max, `Máximo ${max} caracteres.`);

const profileSchema = z.object({
  username: z.string().trim().min(1, "Elegí un nombre de usuario."),
  bio: optionalText(280),
  city: optionalText(100),
  organization: optionalText(120),
  githubUrl: z.string().trim().max(500),
  linkedinUrl: z.string().trim().max(500),
  portfolioUrl: z.string().trim().max(500),
});

export async function updateProfileAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { user } = await requireUser();

  const parsed = profileSchema.safeParse({
    username: formField(formData, "username"),
    bio: formField(formData, "bio"),
    city: formField(formData, "city"),
    organization: formField(formData, "organization"),
    githubUrl: formField(formData, "githubUrl"),
    linkedinUrl: formField(formData, "linkedinUrl"),
    portfolioUrl: formField(formData, "portfolioUrl"),
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      fieldErrors[field] ??= issue.message;
    }
    return {
      status: "error",
      message: "Revisá los campos marcados.",
      fieldErrors,
    };
  }

  const fieldErrors: Record<string, string> = {};
  const usernameProblem = usernameError(parsed.data.username);
  if (usernameProblem) fieldErrors.username = usernameProblem;

  const problems: Array<[string, string | null]> = [
    ["bio", bioError(parsed.data.bio)],
    ["githubUrl", urlError(parsed.data.githubUrl, "GitHub")],
    ["linkedinUrl", urlError(parsed.data.linkedinUrl, "LinkedIn")],
    ["portfolioUrl", urlError(parsed.data.portfolioUrl, "Portafolio")],
  ];
  for (const [field, problem] of problems) {
    if (problem) fieldErrors[field] = problem;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Revisá los campos marcados.",
      fieldErrors,
    };
  }

  try {
    await updateProfile(user.id, {
      username: parsed.data.username,
      bio: parsed.data.bio,
      city: parsed.data.city,
      organization: parsed.data.organization,
      skills: parseSkills(formField(formData, "skills")),
      githubUrl: parsed.data.githubUrl,
      linkedinUrl: parsed.data.linkedinUrl,
      portfolioUrl: parsed.data.portfolioUrl,
      lookingForTeam: formBoolean(formData, "lookingForTeam"),
    });
  } catch (error) {
    if (error instanceof ProfileError) {
      return {
        status: "error",
        message: error.message,
        fieldErrors:
          error.code === "username_taken" ? { username: error.message } : {},
      };
    }
    throw error;
  }

  revalidatePath("/perfil");
  return { status: "success", message: "Perfil guardado." };
}

export async function uploadPhotoAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { user } = await requireUser();
  const file = formData.get("photo");

  if (!(file instanceof File)) {
    return { status: "error", message: "Elegí una imagen." };
  }

  const result = await uploadProfilePhoto(user.id, file);
  if (result.error) {
    return { status: "error", message: result.error };
  }

  revalidatePath("/perfil");
  return { status: "success", message: "Foto actualizada." };
}

export async function updateConsentAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { user } = await requireUser();
  const accepted = formBoolean(formData, "consent");

  await setConsent(user.id, accepted);
  revalidatePath("/perfil");

  return {
    status: "success",
    message: accepted
      ? "Guardado: aceptás compartir tus datos con los patrocinadores."
      : "Guardado: no compartimos tus datos con los patrocinadores.",
  };
}
