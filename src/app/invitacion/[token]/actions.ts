"use server";

import { redirect } from "next/navigation";

import type { ActionState } from "@/lib/forms";
import { formField } from "@/lib/forms";
import { acceptInvitation, InvitationError } from "@/lib/invitations/service";

export async function acceptInvitationAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const token = formField(formData, "token");
  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("confirmation") ?? "");

  if (password && password !== confirmation) {
    return { status: "error", message: "Las contraseñas no coinciden." };
  }

  try {
    await acceptInvitation(token, {
      name: formField(formData, "name"),
      password,
    });
  } catch (error) {
    if (error instanceof InvitationError) {
      return {
        status: "error",
        message: error.message,
        fieldErrors: error.fieldErrors,
      };
    }
    console.error("No se pudo aceptar la invitación:", error);
    return {
      status: "error",
      message: "No pudimos aceptar la invitación. Intentá de nuevo.",
    };
  }

  redirect("/login?invitacion=1");
}
