"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { assignToTeam } from "@/lib/admin/teams";
import { requireRole } from "@/lib/auth/guards";
import { formField, type ActionState } from "@/lib/forms";
import { TeamError } from "@/lib/teams/service";

const inputSchema = z.object({
  userId: z.string().min(1),
  teamId: z.uuid(),
});

export async function assignToTeamAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireRole("admin");

  const parsed = inputSchema.safeParse({
    userId: formField(formData, "userId"),
    teamId: formField(formData, "teamId"),
  });
  if (!parsed.success) {
    return { status: "error", message: "Elegí un equipo." };
  }

  try {
    await assignToTeam(parsed.data.userId, parsed.data.teamId);
  } catch (error) {
    if (error instanceof TeamError) {
      return { status: "error", message: error.message };
    }
    console.error("No se pudo asignar al equipo:", error);
    return {
      status: "error",
      message: "No se pudo hacer el cambio. Intentá de nuevo.",
    };
  }

  revalidatePath("/admin/equipos");
  revalidatePath("/admin");
  return { status: "success", message: "Listo." };
}
