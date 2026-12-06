"use server";

import { revalidatePath } from "next/cache";

import {
  AdminError,
  createPasswordResetLink,
  updateParticipantBasics,
} from "@/lib/admin/service";
import { validateParticipantBasics } from "@/lib/admin/validation";
import { auth } from "@/lib/auth";
import { requireRole } from "@/lib/auth/guards";
import { formField, type ActionState } from "@/lib/forms";

export async function updateParticipantAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireRole("admin");

  const userId = formField(formData, "userId");
  const parsed = validateParticipantBasics({
    name: formField(formData, "name"),
    email: formField(formData, "email"),
    username: formField(formData, "username"),
    city: formField(formData, "city"),
    organization: formField(formData, "organization"),
  });

  if (!parsed.ok) {
    return {
      status: "error",
      message: "Revisá los campos marcados.",
      fieldErrors: parsed.fieldErrors,
    };
  }

  try {
    await updateParticipantBasics(userId, parsed.data);
  } catch (error) {
    if (error instanceof AdminError) {
      return {
        status: "error",
        message: error.message,
        fieldErrors: error.field ? { [error.field]: error.message } : undefined,
      };
    }
    console.error("No se pudo editar el participante:", error);
    return {
      status: "error",
      message: "No se pudieron guardar los cambios. Intentá de nuevo.",
    };
  }

  revalidatePath("/admin/participantes");
  revalidatePath(`/admin/participantes/${userId}`);
  return { status: "success", message: "Cambios guardados." };
}

export type ResetLinkState = ActionState & {
  url?: string;
  expiresAt?: string;
};

export async function createResetLinkAction(
  _previous: ResetLinkState,
  formData: FormData,
): Promise<ResetLinkState> {
  await requireRole("admin");

  try {
    const { url, expiresAt } = await createPasswordResetLink(
      auth,
      formField(formData, "userId"),
    );
    return {
      status: "success",
      url,
      expiresAt: expiresAt.toISOString(),
    };
  } catch (error) {
    if (error instanceof AdminError) {
      return { status: "error", message: error.message };
    }
    console.error("No se pudo generar el link de recuperación:", error);
    return {
      status: "error",
      message: "No se pudo generar el link. Intentá de nuevo.",
    };
  }
}
