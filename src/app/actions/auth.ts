"use server";

import { APIError } from "better-auth/api";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { getSession } from "@/lib/auth/guards";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { env } from "@/lib/env";
import { safeNextPath } from "@/lib/validation";
import type { ActionState } from "@/lib/forms";
import { formBoolean, formField } from "@/lib/forms";
import {
  createProfileForUser,
  getProfile,
  ProfileError,
  usernameIsAvailable,
} from "@/lib/profiles/service";
import { uploadProfilePhoto } from "@/lib/profiles/photo";
import {
  isDevQuizCorrect,
  type ExperienceLevel,
} from "@/lib/profiles/experience";
import { optionalPhotoError, parseSkills } from "@/lib/profiles/validation";
import { normalizeUsername, usernameError } from "@/lib/profiles/validation";

const emailSchema = z.email("Escribí un correo válido.");
const passwordSchema = z
  .string()
  .min(8, "La contraseña debe tener al menos 8 caracteres.")
  .max(128, "La contraseña no puede pasar de 128 caracteres.");
const nameSchema = z
  .string()
  .min(2, "Escribí tu nombre.")
  .max(80, "El nombre no puede pasar de 80 caracteres.");

const registerSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  username: z.string().trim().max(30).optional(),
  bio: z
    .string()
    .trim()
    .max(280, "La bio no puede pasar de 280 caracteres.")
    .optional(),
  experience: z.enum(
    ["first_hack", "some_hackathon", "agentic_builder", "expert"],
    { error: "Elegí tu nivel de experiencia." },
  ),
  skills: z.string().optional(),
  devBoolean: z.string().optional(),
  devLoop: z.string().optional(),
  devHello: z.string().optional(),
});

function authErrorMessage(error: unknown): string {
  if (error instanceof APIError) {
    const code = error.body?.code;

    switch (code) {
      case "USER_ALREADY_EXISTS":
      case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      case "EMAIL_ALREADY_EXISTS":
        return "Ya existe una cuenta con ese correo. Probá iniciar sesión.";
      case "INVALID_EMAIL_OR_PASSWORD":
      case "INVALID_CREDENTIALS":
        return "Correo o contraseña incorrectos.";
      case "PASSWORD_TOO_SHORT":
        return "La contraseña debe tener al menos 8 caracteres.";
      case "TOO_MANY_REQUESTS":
        return "Demasiados intentos. Esperá un minuto y volvé a intentar.";
      case "INVALID_TOKEN":
        return "El link venció o ya se usó. Pedí uno nuevo.";
      default:
        return error.message || "No pudimos completar la operación.";
    }
  }

  return "No pudimos completar la operación. Intentá de nuevo.";
}

export async function registerAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = registerSchema.safeParse({
    name: formField(formData, "name"),
    email: formField(formData, "email").toLowerCase(),
    password: String(formData.get("password") ?? ""),
    username: formField(formData, "username") || undefined,
    bio: formField(formData, "bio"),
    experience: formField(formData, "experience"),
    skills: formField(formData, "skills"),
    devBoolean: formField(formData, "dev_boolean"),
    devLoop: formField(formData, "dev_loop"),
    devHello: formField(formData, "dev_hello"),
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

  const requestedUsername = parsed.data.username
    ? normalizeUsername(parsed.data.username)
    : undefined;

  if (requestedUsername) {
    const error = usernameError(requestedUsername);
    if (error) {
      return {
        status: "error",
        message: "Revisá los campos marcados.",
        fieldErrors: { username: error },
      };
    }
    if (!(await usernameIsAvailable(requestedUsername))) {
      return {
        status: "error",
        message: "Revisá los campos marcados.",
        fieldErrors: { username: "Ese nombre de usuario ya está en uso." },
      };
    }
  }

  const shareWithSponsors = formBoolean(formData, "consent");
  const experience = parsed.data.experience as ExperienceLevel;
  const devBadge =
    experience === "expert" &&
    isDevQuizCorrect({
      boolean: parsed.data.devBoolean,
      loop: parsed.data.devLoop,
      hello: parsed.data.devHello,
    });
  const skills = parseSkills(parsed.data.skills ?? "");

  const photoProblem = optionalPhotoError(formData.get("photo"));
  if (photoProblem) {
    return {
      status: "error",
      message: photoProblem,
      fieldErrors: { photo: photoProblem },
    };
  }

  let userId: string;
  try {
    const result = await auth.api.signUpEmail({
      body: {
        name: parsed.data.name,
        email: parsed.data.email,
        password: parsed.data.password,
      },
      headers: await headers(),
    });
    userId = result.user.id;
  } catch (error) {
    const message = authErrorMessage(error);
    if (
      error instanceof APIError &&
      [
        "USER_ALREADY_EXISTS",
        "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL",
        "EMAIL_ALREADY_EXISTS",
      ].includes(error.body?.code ?? "")
    ) {
      return { status: "error", message, fieldErrors: { email: message } };
    }
    return { status: "error", message };
  }

  try {
    await createProfileForUser({
      userId,
      name: parsed.data.name,
      email: parsed.data.email,
      username: requestedUsername,
      shareWithSponsors,
      bio: parsed.data.bio,
      skills,
      experienceLevel: experience,
      devBadge,
    });

    const photo = formData.get("photo");
    if (photo instanceof File && photo.size > 0) {
      // Si falla la foto (por ejemplo, sin Blob token), el perfil sigue vivo.
      await uploadProfilePhoto(userId, photo).catch(() => undefined);
    }
  } catch (error) {
    // Si el perfil no se pudo crear, no dejamos una cuenta a medias.
    await db
      .delete(users)
      .where(eq(users.id, userId))
      .catch(() => undefined);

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

  redirect("/perfil");
}

export async function loginAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const email = formField(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const nextValue = formField(formData, "next");

  const parsed = z
    .object({ email: emailSchema, password: passwordSchema })
    .safeParse({
      email,
      password,
    });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Revisá los datos.",
    };
  }

  try {
    await auth.api.signInEmail({
      body: { email: parsed.data.email, password: parsed.data.password },
      headers: await headers(),
    });
  } catch (error) {
    return { status: "error", message: authErrorMessage(error) };
  }

  const destination = nextValue ? safeNextPath(nextValue) : "/perfil";
  redirect(destination);
}

export async function logoutAction(): Promise<void> {
  await auth.api.signOut({ headers: await headers() }).catch(() => undefined);
  redirect("/");
}

/** Google Auth queda listo para activarse cuando existan las credenciales. */
export async function googleSignInAction(): Promise<void> {
  let url: string | undefined;

  try {
    const result = await auth.api.signInSocial({
      body: {
        provider: "google",
        callbackURL: `${env.APP_URL}/perfil`,
      },
      headers: await headers(),
    });
    url = result?.url ?? undefined;
  } catch {
    url = undefined;
  }

  if (url) redirect(url);
  redirect("/login?error=google");
}

/** Google desde el onboarding: vuelve al registro para completar el perfil. */
export async function googleOnboardingAction(): Promise<void> {
  let url: string | undefined;

  try {
    const result = await auth.api.signInSocial({
      body: {
        provider: "google",
        callbackURL: `${env.APP_URL}/registro?google=1`,
      },
      headers: await headers(),
    });
    url = result?.url ?? undefined;
  } catch {
    url = undefined;
  }

  if (url) redirect(url);
  redirect("/registro?error=google");
}

const completeOnboardingSchema = registerSchema.omit({
  email: true,
  password: true,
});

/**
 * Completa el perfil de una cuenta creada con Google (o cualquier sesión que
 * todavía no tenga perfil) sin volver a crear la cuenta.
 */
export async function completeOnboardingAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await getSession();
  if (!session) {
    return { status: "error", message: "Tu sesión venció. Iniciá de nuevo." };
  }

  const existing = await getProfile(session.user.id);
  if (existing) redirect("/perfil");

  const parsed = completeOnboardingSchema.safeParse({
    name: formField(formData, "name"),
    username: formField(formData, "username") || undefined,
    bio: formField(formData, "bio"),
    experience: formField(formData, "experience"),
    skills: formField(formData, "skills"),
    devBoolean: formField(formData, "dev_boolean"),
    devLoop: formField(formData, "dev_loop"),
    devHello: formField(formData, "dev_hello"),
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

  const requestedUsername = parsed.data.username
    ? normalizeUsername(parsed.data.username)
    : undefined;

  if (requestedUsername) {
    const error = usernameError(requestedUsername);
    if (error) {
      return {
        status: "error",
        message: "Revisá los campos marcados.",
        fieldErrors: { username: error },
      };
    }
    if (!(await usernameIsAvailable(requestedUsername))) {
      return {
        status: "error",
        message: "Revisá los campos marcados.",
        fieldErrors: { username: "Ese nombre de usuario ya está en uso." },
      };
    }
  }

  const experience = parsed.data.experience as ExperienceLevel;
  const devBadge =
    experience === "expert" &&
    isDevQuizCorrect({
      boolean: parsed.data.devBoolean,
      loop: parsed.data.devLoop,
      hello: parsed.data.devHello,
    });
  const skills = parseSkills(parsed.data.skills ?? "");

  const photoProblem = optionalPhotoError(formData.get("photo"));
  if (photoProblem) {
    return {
      status: "error",
      message: photoProblem,
      fieldErrors: { photo: photoProblem },
    };
  }

  try {
    await createProfileForUser({
      userId: session.user.id,
      name: parsed.data.name,
      email: session.user.email,
      username: requestedUsername,
      shareWithSponsors: formBoolean(formData, "consent"),
      bio: parsed.data.bio,
      skills,
      experienceLevel: experience,
      devBadge,
    });

    if (parsed.data.name !== session.user.name) {
      await db
        .update(users)
        .set({ name: parsed.data.name, updatedAt: new Date() })
        .where(eq(users.id, session.user.id));
    }

    const photo = formData.get("photo");
    if (photo instanceof File && photo.size > 0) {
      await uploadProfilePhoto(session.user.id, photo).catch(() => undefined);
    }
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

  redirect("/perfil");
}

export async function requestPasswordResetAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = emailSchema.safeParse(
    formField(formData, "email").toLowerCase(),
  );

  if (!parsed.success) {
    return { status: "error", message: "Escribí un correo válido." };
  }

  try {
    await auth.api.requestPasswordReset({
      body: {
        email: parsed.data,
        redirectTo: `${env.APP_URL}/restablecer`,
      },
      headers: await headers(),
    });
  } catch {
    // No revelamos si el correo existe o no.
  }

  return {
    status: "success",
    message:
      "Si ese correo tiene una cuenta, te enviamos un link para restablecer la contraseña. Revisá también el spam.",
  };
}

export async function resetPasswordAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const token = formField(formData, "token");
  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("confirmation") ?? "");

  if (password.length < 8) {
    return {
      status: "error",
      message: "La contraseña debe tener al menos 8 caracteres.",
    };
  }
  if (password !== confirmation) {
    return { status: "error", message: "Las contraseñas no coinciden." };
  }
  if (!token) {
    return {
      status: "error",
      message: "El link no es válido. Pedí uno nuevo.",
    };
  }

  try {
    await auth.api.resetPassword({
      body: { token, newPassword: password },
      headers: await headers(),
    });
  } catch (error) {
    return { status: "error", message: authErrorMessage(error) };
  }

  redirect("/login?restablecida=1");
}
