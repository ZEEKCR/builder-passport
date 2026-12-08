import { z } from "zod";

import { usernameError } from "@/lib/profiles/validation";

/** Datos básicos que un admin puede corregir de un participante. */
export const participantBasicsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Escribí el nombre.")
    .max(100, "Máximo 100 caracteres."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Ese correo no parece válido.")),
  username: z
    .string()
    .trim()
    .superRefine((value, ctx) => {
      const message = usernameError(value);
      if (message) ctx.addIssue({ code: "custom", message });
    }),
  city: z.string().trim().max(100, "Máximo 100 caracteres."),
  organization: z.string().trim().max(120, "Máximo 120 caracteres."),
});

export type ParticipantBasics = z.infer<typeof participantBasicsSchema>;

export type ParticipantFieldErrors = Partial<
  Record<keyof ParticipantBasics, string>
>;

export function validateParticipantBasics(
  input: Record<keyof ParticipantBasics, string>,
):
  | { ok: true; data: ParticipantBasics }
  | { ok: false; fieldErrors: ParticipantFieldErrors } {
  const parsed = participantBasicsSchema.safeParse(input);
  if (parsed.success) return { ok: true, data: parsed.data };

  const fieldErrors: ParticipantFieldErrors = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as keyof ParticipantBasics;
    fieldErrors[field] ??= issue.message;
  }
  return { ok: false, fieldErrors };
}

/** El filtro de consentimiento solo acepta estos valores; lo demás es "todos". */
export function parseConsentFilter(
  value: string | undefined,
): "todos" | "si" | "no" {
  return value === "si" || value === "no" ? value : "todos";
}
