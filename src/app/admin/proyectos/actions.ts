"use server";

import { revalidatePath } from "next/cache";

import { requireRole } from "@/lib/auth/guards";
import { getCurrentEvent } from "@/lib/events/service";
import { closeScoring } from "@/lib/judging/service";

export async function closeScoringAction(): Promise<void> {
  const { user } = await requireRole("admin");
  const event = await getCurrentEvent();
  if (!event) return;

  await closeScoring(event.id, user.id);
  revalidatePath("/admin/proyectos");
  revalidatePath("/jueces");
}
