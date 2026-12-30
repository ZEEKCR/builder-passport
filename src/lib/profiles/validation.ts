export const USERNAME_MIN = 3;
export const USERNAME_MAX = 30;
export const BIO_MAX = 280;
export const SKILLS_MAX = 15;
export const SKILL_MAX_LENGTH = 40;

const USERNAME_PATTERN = /^[a-z0-9][a-z0-9_]{1,28}[a-z0-9]$/;

/** Normaliza un username: minúsculas, sin @, sin espacios. */
export function normalizeUsername(value: string): string {
  return value.trim().replace(/^@+/, "").toLowerCase();
}

export function isValidUsername(value: string): boolean {
  return USERNAME_PATTERN.test(value);
}

export function usernameError(value: string): string | null {
  const username = normalizeUsername(value);
  if (username.length === 0) return "Elegí un nombre de usuario.";
  if (username.length < USERNAME_MIN)
    return `El nombre de usuario debe tener al menos ${USERNAME_MIN} caracteres.`;
  if (username.length > USERNAME_MAX)
    return `El nombre de usuario no puede pasar de ${USERNAME_MAX} caracteres.`;
  if (!isValidUsername(username))
    return "Usá solo letras minúsculas, números y guiones bajos, empezando y terminando con letra o número.";
  return null;
}

/** Propone un username a partir del nombre o el correo. */
export function suggestUsername(name: string, email: string): string {
  const base =
    name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ".")
      .split(".")
      .filter(Boolean)
      .slice(0, 2)
      .join("") ||
    email
      .split("@")[0]
      ?.toLowerCase()
      .replace(/[^a-z0-9]/g, "") ||
    "builder";

  const compact = base.slice(0, USERNAME_MAX - 4);
  return compact.length >= USERNAME_MIN ? compact : `user${compact}`;
}

/** Convierte "React, Node,  Diseño " en una lista sin repetidos. */
export function parseSkills(value: string | string[]): string[] {
  const parts = Array.isArray(value) ? value : value.split(",");
  const seen = new Set<string>();
  const skills: string[] = [];

  for (const part of parts) {
    const skill = part.trim().replace(/\s+/g, " ");
    if (!skill) continue;
    const key = skill.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    skills.push(skill.slice(0, SKILL_MAX_LENGTH));
    if (skills.length === SKILLS_MAX) break;
  }

  return skills;
}

/** Solo http(s). Se usa para GitHub, LinkedIn y portafolio. */
export function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function urlError(value: string, label: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.length > 500) return `${label} es demasiado largo.`;
  if (!isValidUrl(trimmed))
    return `${label} debe ser un link que empiece con http:// o https://.`;
  return null;
}

export function bioError(value: string): string | null {
  if (value.length > BIO_MAX)
    return `La bio no puede pasar de ${BIO_MAX} caracteres.`;
  return null;
}

export const PHOTO_MAX_BYTES = 2 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;
export const PHOTO_ACCEPT = PHOTO_TYPES.join(",");

export function photoError(file: {
  size: number;
  type: string;
}): string | null {
  if (file.size === 0) return "Elegí una imagen.";
  if (file.size > PHOTO_MAX_BYTES) return "La foto no puede pesar más de 2 MB.";
  if (!PHOTO_TYPES.includes(file.type as (typeof PHOTO_TYPES)[number]))
    return "La foto tiene que ser JPG, PNG o WebP.";
  return null;
}

/** Foto opcional del registro: vacía está bien; si hay archivo, se valida. */
export function optionalPhotoError(
  value: FormDataEntryValue | null,
): string | null {
  if (!(value instanceof File) || value.size === 0) return null;
  return photoError(value);
}
