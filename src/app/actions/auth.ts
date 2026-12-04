"use server";

import { APIError } from "better-auth/api";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { env } from "@/lib/env";
import type { ActionState } from "@/lib/forms";
import { formBoolean, formField } from "@/lib/forms";
import {
  createProfileForUser,
  ProfileError,
  usernameIsAvailable,
} from "@/lib/profiles/service";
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
});

function authErrorMessage(error: unknown): string {
  if (error instanceof APIError) {
    const code = error.body?.code;

    switch (code) {
      case "USER_ALREADY_EXISTS":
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
    return { status: "error", message: authErrorMessage(error) };
  }

  try {
    await createProfileForUser({
      userId,
      name: parsed.data.name,
      email: parsed.data.email,
      username: requestedUsername,
      shareWithSponsors,
    });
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

  // Solo se aceptan rutas internas para evitar redirecciones abiertas.
  const destination =
    nextValue.startsWith("/") && !nextValue.startsWith("//")
      ? nextValue
      : "/perfil";
  redirect(destination);
}

export async function logoutAction(): Promise<void> {
  await auth.api.signOut({ headers: await headers() }).catch(() => undefined);
  redirect("/");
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
