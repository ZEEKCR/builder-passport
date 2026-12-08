"use server";

import { revalidatePath } from "next/cache";

import { requireRole } from "@/lib/auth/guards";
import type { ActionState } from "@/lib/forms";
import { formField } from "@/lib/forms";
import {
  getScoringProject,
  saveScores,
  JudgingError,
} from "@/lib/judging/service";

export async function saveScoresAction(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { user } = await requireRole("judge");
  const projectId = formField(formData, "projectId");
  const data = await getScoringProject(user.id, projectId);
  if (!data) {
    return { status: "error", message: "No podés calificar ese proyecto." };
  }

  const entries = data.criteria.map((criterion) => ({
    criterionId: criterion.id,
    value: Number(formData.get(`score_${criterion.id}`) ?? 0),
    comment: formField(formData, `comment_${criterion.id}`),
  }));

  try {
    await saveScores(user.id, projectId, entries);
  } catch (error) {
    if (error instanceof JudgingError) {
      return { status: "error", message: error.message };
    }
    console.error("No se pudieron guardar las notas:", error);
    return {
      status: "error",
      message: "No pudimos guardar las notas. Intentá de nuevo.",
    };
  }

  revalidatePath(`/jueces/${projectId}`);
  revalidatePath("/admin/proyectos");
  return { status: "success", message: "Notas guardadas." };
}
