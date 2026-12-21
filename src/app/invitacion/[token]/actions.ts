"use server";

import { redirect } from "next/navigation";

import type { ActionState } from "@/lib/forms";
import { formField } from "@/lib/forms";
import { acceptInvitation, InvitationError } from "@/lib/invitations/service";

/**
 * Devuelve el nombre escrito para no borrarlo si hay un error. Las
 * contraseñas no se devuelven: se vuelven a escribir.
 */
export type AcceptInvitationState = ActionState & {
  values?: { name: string };
};

export async function acceptInvitationAction(
  _previous: AcceptInvitationState,
  formData: FormData,
): Promise<AcceptInvitationState> {
  const token = formField(formData, "token");
  const name = formField(formData, "name");
  const password = String(formData.get("password") ?? "");
  const confirmation = String(formData.get("confirmation") ?? "");
  const values = { name };

  if (password && password !== confirmation) {
    return {
      status: "error",
      message: "Las contraseñas no coinciden.",
      values,
    };
  }

  try {
    await acceptInvitation(token, { name, password });
  } catch (error) {
    if (error instanceof InvitationError) {
      return {
        status: "error",
        message: error.message,
        fieldErrors: error.fieldErrors,
        values,
      };
    }
    console.error("No se pudo aceptar la invitación:", error);
    return {
      status: "error",
      message: "No pudimos aceptar la invitación. Intentá de nuevo.",
      values,
    };
  }

  redirect("/login?invitacion=1");
}
