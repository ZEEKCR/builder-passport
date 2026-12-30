"use server";

import { APIError } from "better-auth/api";
import { eq } from "drizzle-orm";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { getSession } from "@/lib/auth/guards";
import {
  getSetCookieHeaders,
  isAuthRequestError,
  parseSetCookie,
  postAuthEndpoint,
  type AuthRequestError,
} from "@/lib/auth/http";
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

const TOO_MANY_REQUESTS_MESSAGE =
  "Demasiados intentos. Esperá un minuto y volvé a intentar.";

function authErrorMessage(error: unknown): string {
  if (isAuthRequestError(error)) {
    if (error.status === 429 || error.code === "TOO_MANY_REQUESTS") {
      return TOO_MANY_REQUESTS_MESSAGE;
    }
    return authCodeMessage(
      error.code,
      error.message || "No pudimos completar la operación.",
    );
  }
  if (error instanceof APIError) {
    if (error.status === "TOO_MANY_REQUESTS") {
      return TOO_MANY_REQUESTS_MESSAGE;
    }
    return authCodeMessage(
      error.body?.code,
      error.message || "No pudimos completar la operación.",
    );
  }

  return "No pudimos completar la operación. Intentá de nuevo.";
}

function authCodeMessage(code: string | undefined, fallback: string): string {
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
      return TOO_MANY_REQUESTS_MESSAGE;
    case "INVALID_TOKEN":
      return "El link venció o ya se usó. Pedí uno nuevo.";
    default:
      return fallback;
  }
}

function isDuplicateEmailError(error: AuthRequestError): boolean {
  return [
    "USER_ALREADY_EXISTS",
    "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL",
    "EMAIL_ALREADY_EXISTS",
  ].includes(error.code ?? "");
}

async function forwardAuthCookies(responseHeaders: Headers) {
  const setCookies = getSetCookieHeaders(responseHeaders);
  if (setCookies.length === 0) return;
  const store = await cookies();
  for (const header of setCookies) {
    const cookie = parseSetCookie(header);
    if (!cookie) continue;
    // `cookies().set` vuelve a codificar el valor; Better Auth ya lo manda
    // codificado en Set-Cookie, así que se decodifica una vez antes de pasarlo.
    let value = cookie.value;
    try {
      value = decodeURIComponent(cookie.value);
    } catch {
      // Si no venía codificado, se usa tal cual.
    }
    store.set(cookie.name, value, cookie.options);
  }
}

function authRequest(path: string, body: Record<string, unknown>) {
  return headers().then((incoming) =>
    postAuthEndpoint(
      auth,
      env.APP_URL,
      path,
      body,
      incoming,
      forwardAuthCookies,
    ),
  );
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

  const result = await authRequest("/sign-up/email", {
    name: parsed.data.name,
    email: parsed.data.email,
    password: parsed.data.password,
  });
  if (!result.ok) {
    const message = authErrorMessage(result.error);
    return isDuplicateEmailError(result.error)
      ? {
          status: "error",
          message: "Revisá los campos marcados.",
          fieldErrors: { email: message },
        }
      : { status: "error", message };
  }
  const createdUser = result.data?.user as { id?: unknown } | undefined;
  if (typeof createdUser?.id !== "string") {
    return {
      status: "error",
      message: "No pudimos crear la cuenta. Intentá de nuevo.",
    };
  }
  const userId = createdUser.id;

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

  const result = await authRequest("/sign-in/email", {
    email: parsed.data.email,
    password: parsed.data.password,
  });
  if (!result.ok) {
    return { status: "error", message: authErrorMessage(result.error) };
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

  const result = await authRequest("/request-password-reset", {
    email: parsed.data,
    redirectTo: `${env.APP_URL}/restablecer`,
  });
  if (!result.ok && result.error.status === 429) {
    return {
      status: "error",
      message: TOO_MANY_REQUESTS_MESSAGE,
    };
  }

  // No revelamos si el correo existe o no.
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

  const result = await authRequest("/reset-password", {
    token,
    newPassword: password,
  });
  if (!result.ok) {
    return { status: "error", message: authErrorMessage(result.error) };
  }

  redirect("/login?restablecida=1");
}
