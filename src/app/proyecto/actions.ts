"use server";

import { revalidatePath } from "next/cache";

import { requireRole } from "@/lib/auth/guards";
import { getCurrentEvent } from "@/lib/events/service";
import type { ActionState } from "@/lib/forms";
import { formField } from "@/lib/forms";
import {
  ProjectError,
  saveProject,
  submitProject,
} from "@/lib/projects/service";

function projectError(error: unknown): ActionState {
  if (error instanceof ProjectError) {
    return {
      status: "error",
      message: error.message,
      fieldErrors: error.fieldErrors,
    };
  }
  console.error("Error de proyecto:", error);
  return {
    status: "error",
    message: "No pudimos guardar el proyecto. Intentá de nuevo.",
  };
}

export async function projectAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { user } = await requireRole("participant");
  const event = await getCurrentEvent();
  if (!event) {
    return { status: "error", message: "No hay un evento activo." };
  }

  const intent = formField(formData, "intent") || "save";
  const input = {
    name: formField(formData, "name"),
    problem: formField(formData, "problem"),
    solution: formField(formData, "solution"),
    repoUrl: formField(formData, "repoUrl"),
    demoUrl: formField(formData, "demoUrl"),
    videoUrl: formField(formData, "videoUrl"),
    slidesUrl: formField(formData, "slidesUrl"),
  };

  let message: string;
  try {
    // El envío guarda y envía en un solo paso: si falla, no se escribe nada.
    if (intent === "submit") {
      await submitProject(user.id, event.id, input);
      message = "Proyecto enviado. Podés seguir editándolo hasta el cierre.";
    } else {
      const saved = await saveProject(user.id, event.id, input);
      message =
        saved.status === "submitted"
          ? "Cambios guardados."
          : "Borrador guardado.";
    }
  } catch (error) {
    return projectError(error);
  }

  revalidatePath("/proyecto");
  revalidatePath("/proyectos");
  revalidatePath("/admin/proyectos");

  return { status: "success", message };
}
