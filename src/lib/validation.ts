import type { FieldErrors } from "@/types/domain";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME = /^[a-z0-9](?:[a-z0-9-]{1,18}[a-z0-9])$/;

export function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function optionalHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length === 0 || isValidHttpUrl(trimmed);
}

export function parseSkills(value: string): string[] {
  const seen = new Set<string>();
  const skills: string[] = [];
  for (const part of value.split(",")) {
    const skill = part.trim();
    const key = skill.toLocaleLowerCase("es");
    if (!skill || seen.has(key)) continue;
    seen.add(key);
    skills.push(skill);
  }
  return skills;
}

export function suggestUsername(email: string): string {
  const local = email.split("@")[0] ?? "";
  const slug = local
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 20);
  if (USERNAME.test(slug)) return slug;
  return "usuario";
}

export function validateRegister(input: {
  name: string;
  email: string;
  password: string;
  consent: boolean;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (input.name.trim().length < 2) {
    errors.name = "Escribí tu nombre.";
  }
  if (!EMAIL.test(input.email.trim())) {
    errors.email = "Ese correo no parece válido.";
  }
  if (input.password.length < 8) {
    errors.password = "La contraseña tiene que tener al menos 8 caracteres.";
  }
  if (!input.consent) {
    errors.consent = "Aceptá el consentimiento para crear la cuenta.";
  }
  return errors;
}

export function validateLogin(input: {
  email: string;
  password: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (!EMAIL.test(input.email.trim())) {
    errors.email = "Ese correo no parece válido.";
  }
  if (input.password.length < 8) {
    errors.password = "La contraseña tiene que tener al menos 8 caracteres.";
  }
  return errors;
}

export function validateRecover(email: string): FieldErrors {
  if (!EMAIL.test(email.trim())) {
    return { email: "Ese correo no parece válido." };
  }
  return {};
}

export function validateReset(input: {
  password: string;
  confirm: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (input.password.length < 8) {
    errors.password =
      "La contraseña nueva tiene que tener al menos 8 caracteres.";
  }
  if (input.password !== input.confirm) {
    errors.confirm = "Las contraseñas no coinciden.";
  }
  return errors;
}

export function validateProfile(input: {
  name: string;
  username: string;
  bio: string;
  github_url: string;
  linkedin_url: string;
  portfolio_url: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (input.name.trim().length < 2) errors.name = "Escribí tu nombre.";
  if (!USERNAME.test(input.username.trim().toLowerCase())) {
    errors.username = "Usá de 3 a 20 letras minúsculas, números o guiones.";
  }
  if (input.bio.trim().length > 280) {
    errors.bio = "La bio puede tener hasta 280 caracteres.";
  }
  if (!optionalHttpUrl(input.github_url))
    errors.github_url = "Esa URL no es válida.";
  if (!optionalHttpUrl(input.linkedin_url))
    errors.linkedin_url = "Esa URL no es válida.";
  if (!optionalHttpUrl(input.portfolio_url))
    errors.portfolio_url = "Esa URL no es válida.";
  return errors;
}

const PHOTO_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const PHOTO_MAX = 2 * 1024 * 1024;

export function validatePhoto(file: {
  type: string;
  size: number;
}): string | null {
  if (!PHOTO_TYPES.has(file.type)) {
    return "La foto tiene que ser JPG, PNG o WebP.";
  }
  if (file.size > PHOTO_MAX) {
    return "La foto puede pesar hasta 2 MB.";
  }
  return null;
}

export function validateTeamCreate(input: { name: string }): FieldErrors {
  if (input.name.trim().length < 2) {
    return { name: "Poné un nombre para el equipo." };
  }
  return {};
}

export function validateInviteCode(code: string): string | null {
  const trimmed = code.trim();
  if (!/^[A-Za-z0-9]{8}$/.test(trimmed)) {
    return "El código tiene 8 caracteres.";
  }
  return null;
}

export type ProjectFields = {
  name: string;
  problem: string;
  solution: string;
  repo_url: string;
  demo_url: string;
  video_url: string;
  slides_url: string;
};

export function projectGaps(
  input: ProjectFields,
  memberCount: number,
): string[] {
  const gaps: string[] = [];
  if (input.name.trim().length === 0) gaps.push("Nombre");
  if (input.problem.trim().length === 0) gaps.push("Problema");
  if (input.solution.trim().length === 0) gaps.push("Solución");
  if (!isValidHttpUrl(input.repo_url.trim()))
    gaps.push("Repositorio con URL válida");
  if (memberCount < 3 || memberCount > 6) gaps.push("Equipo de 3 a 6");
  return gaps;
}

export function optionalProjectUrls(input: ProjectFields): FieldErrors {
  const errors: FieldErrors = {};
  if (input.repo_url.trim() && !isValidHttpUrl(input.repo_url.trim())) {
    errors.repo_url =
      "Falta una URL válida del repositorio. Sin esto no se puede enviar.";
  }
  if (!optionalHttpUrl(input.demo_url))
    errors.demo_url = "Esa URL de la demo no es válida.";
  if (!optionalHttpUrl(input.video_url))
    errors.video_url = "Esa URL del video no es válida.";
  if (!optionalHttpUrl(input.slides_url))
    errors.slides_url = "Esa URL de las diapositivas no es válida.";
  return errors;
}

const INTERNAL_ORIGIN = "http://interno.local";

function decodeRepeated(value: string): string | null {
  let current = value;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    if (!current.includes("%")) return current;
    try {
      const next = decodeURIComponent(current);
      if (next === current) return current;
      current = next;
    } catch {
      return null;
    }
  }
  return current;
}

/** Segmento de ruta. `null` si la codificación está rota. */
export function safeDecodeSegment(value: string): string | null {
  return decodeRepeated(value);
}

/**
 * Solo rutas internas. Rechaza esquemas, `//`, `/\` y backslashes,
 * también si vienen codificados (`%2F`, `%5C`, doble codificación).
 */
export function safeNextPath(value: string | null): string {
  if (value == null) return "/";
  const decoded = decodeRepeated(value.trim());
  if (decoded == null || decoded.length === 0) return "/";
  if (!decoded.startsWith("/") || decoded.startsWith("//")) return "/";
  if (decoded.includes("\\") || decoded.includes("＼")) return "/";
  if (decoded.includes("//")) return "/";
  if (/[\u0000-\u001F\u007F]/.test(decoded)) return "/";
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(decoded)) return "/";

  let url: URL;
  try {
    url = new URL(decoded, INTERNAL_ORIGIN);
  } catch {
    return "/";
  }
  if (url.origin !== INTERNAL_ORIGIN || url.username || url.password)
    return "/";
  if (isAuthEntry(url.pathname)) return "/";
  const path = `${url.pathname}${url.search}${url.hash}`;
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\"))
    return "/";
  return path;
}

/** Evita volver a login o registro y armar un bucle. */
function isAuthEntry(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const lower = normalized.toLowerCase();
  return (
    lower === "/login" ||
    lower === "/registro" ||
    lower.startsWith("/login/") ||
    lower.startsWith("/registro/")
  );
}
