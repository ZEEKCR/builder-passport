import { z } from "zod";

import { isValidUrl } from "@/lib/profiles/validation";

export const PROJECT_NAME_MAX = 100;
export const PROJECT_TEXT_MAX = 3000;

function optionalUrl(value: string, label: string): string | null {
  const text = value.trim();
  if (!text) return null;
  if (!isValidUrl(text)) {
    throw new Error(`${label} tiene que ser un link http(s).`);
  }
  return text;
}

const projectSchema = z.object({
  name: z
    .string()
    .trim()
    .max(
      PROJECT_NAME_MAX,
      `El nombre no puede pasar de ${PROJECT_NAME_MAX} caracteres.`,
    ),
  problem: z
    .string()
    .trim()
    .max(
      PROJECT_TEXT_MAX,
      `El problema no puede pasar de ${PROJECT_TEXT_MAX} caracteres.`,
    ),
  solution: z
    .string()
    .trim()
    .max(
      PROJECT_TEXT_MAX,
      `La solución no puede pasar de ${PROJECT_TEXT_MAX} caracteres.`,
    ),
  repoUrl: z.string().trim().max(500),
  demoUrl: z.string().trim().max(500),
  videoUrl: z.string().trim().max(500),
  slidesUrl: z.string().trim().max(500),
});

export type ProjectInput = z.infer<typeof projectSchema>;

export type ProjectValidation =
  | { ok: true; data: ProjectInput }
  | { ok: false; fieldErrors: Record<string, string> };

export function validateProjectInput(input: ProjectInput): ProjectValidation {
  const parsed = projectSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      fieldErrors[field] ??= issue.message;
    }
    return { ok: false, fieldErrors };
  }

  const fieldErrors: Record<string, string> = {};
  const urls: Array<[keyof ProjectInput, string]> = [
    ["repoUrl", "Repositorio"],
    ["demoUrl", "Demo"],
    ["videoUrl", "Video"],
    ["slidesUrl", "Diapositivas"],
  ];

  for (const [field, label] of urls) {
    try {
      optionalUrl(String(parsed.data[field] ?? ""), label);
    } catch (error) {
      fieldErrors[field] = (error as Error).message;
    }
  }

  return Object.keys(fieldErrors).length > 0
    ? { ok: false, fieldErrors }
    : { ok: true, data: parsed.data };
}

export function submitErrors(input: {
  name: string;
  problem: string;
  solution: string;
  repoUrl: string;
  memberCount: number;
}): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!input.name.trim()) errors.name = "Poné el nombre del proyecto.";
  if (!input.problem.trim()) errors.problem = "Contanos cuál es el problema.";
  if (!input.solution.trim())
    errors.solution = "Contanos cómo lo resuelve el equipo.";
  if (!input.repoUrl.trim()) {
    errors.repoUrl = "Agregá la URL del repositorio.";
  } else if (!isValidUrl(input.repoUrl)) {
    errors.repoUrl = "El repositorio tiene que ser un link http(s).";
  }
  if (input.memberCount < 3) {
    errors.team =
      "Para enviar el proyecto el equipo necesita al menos 3 personas.";
  } else if (input.memberCount > 6) {
    errors.team = "El equipo no puede tener más de 6 personas.";
  }

  return errors;
}
