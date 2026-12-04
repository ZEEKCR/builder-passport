"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireRole } from "@/lib/auth/guards";
import type { ActionState } from "@/lib/forms";
import { formField } from "@/lib/forms";
import {
  createTeam,
  joinTeam,
  leaveTeam,
  regenerateInviteCode,
  removeMember,
  TeamError,
} from "@/lib/teams/service";

function teamErrorMessage(error: unknown): string {
  if (error instanceof TeamError) return error.message;
  console.error("Error de equipos:", error);
  return "No pudimos completar la operación. Intentá de nuevo.";
}

export async function createTeamAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { user } = await requireRole("participant");

  try {
    await createTeam(user.id, {
      name: formField(formData, "name"),
      description: formField(formData, "description"),
    });
  } catch (error) {
    return { status: "error", message: teamErrorMessage(error) };
  }

  revalidatePath("/equipo");
  return {
    status: "success",
    message: "Equipo creado. Compartí el código para sumar gente.",
  };
}

export async function joinTeamAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { user } = await requireRole("participant");
  const code = formField(formData, "code");

  try {
    await joinTeam(user.id, code);
  } catch (error) {
    return { status: "error", message: teamErrorMessage(error) };
  }

  revalidatePath("/equipo");
  redirect("/equipo");
}

export async function joinTeamFromLinkAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  return joinTeamAction(_previous, formData);
}

export async function leaveTeamAction(): Promise<void> {
  const { user } = await requireRole("participant");
  await leaveTeam(user.id);
  revalidatePath("/equipo");
  redirect("/equipo");
}

export async function removeMemberAction(formData: FormData): Promise<void> {
  const { user } = await requireRole("participant");
  const targetUserId = formField(formData, "targetUserId");
  if (!targetUserId) return;

  await removeMember(user.id, targetUserId);
  revalidatePath("/equipo");
}

export async function regenerateCodeAction(): Promise<void> {
  const { user } = await requireRole("participant");
  await regenerateInviteCode(user.id);
  revalidatePath("/equipo");
}
