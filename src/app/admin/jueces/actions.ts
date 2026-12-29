"use server";

import { revalidatePath } from "next/cache";

import { requireRole } from "@/lib/auth/guards";
import type { ActionState } from "@/lib/forms";
import { formField } from "@/lib/forms";
import {
  createInvitation,
  InvitationError,
  type InvitationView,
} from "@/lib/invitations/service";
import { sendMail } from "@/lib/mail";

export type InvitationActionState = ActionState & {
  invitation?: InvitationView;
};

export async function createInvitationAction(
  _previous: InvitationActionState,
  formData: FormData,
): Promise<InvitationActionState> {
  const { user } = await requireRole("admin");

  try {
    const invitation = await createInvitation(user.id, {
      email: formField(formData, "email"),
      role: formField(formData, "role"),
    });

    await sendMail({
      to: invitation.email,
      subject: "Invitación a Builder Passport",
      text: [
        "Te invitaron a Builder Passport.",
        `Rol: ${invitation.role === "judge" ? "juez" : "admin"}.`,
        "",
        "Abrí este link para crear tu contraseña y aceptar:",
        invitation.url,
        "",
        "El link vence en 7 días.",
      ].join("\n"),
    }).catch((error) => {
      console.error("No se pudo enviar la invitación por correo:", error);
    });

    revalidatePath("/admin/jueces");
    return {
      status: "success",
      message: "Invitación creada. Copiá el link para mandarlo.",
      invitation,
    };
  } catch (error) {
    if (error instanceof InvitationError) {
      return { status: "error", message: error.message };
    }
    console.error("No se pudo crear la invitación:", error);
    return {
      status: "error",
      message: "No pudimos crear la invitación. Intentá de nuevo.",
    };
  }
}
