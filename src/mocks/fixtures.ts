import type { Member, Profile, Project, Team } from "@/types/domain";

/** Marcador de 8 caracteres del prototipo. No es un código real. */
export const SAMPLE_INVITE_CODE = "XXXXXXXX";

export const PLACEHOLDER_NAME = "Nombre del participante";

export function placeholderMember(role: Member["role"], username: string, self = false): Member {
  return {
    name: PLACEHOLDER_NAME,
    username,
    role,
    self,
  };
}

export function exampleTeam(kind: "incompleto" | "completo" | "cierre"): Team {
  const members = [
    placeholderMember("lead", "usuario", true),
    placeholderMember("member", "usuario-b"),
  ];
  if (kind !== "incompleto") {
    members.push(placeholderMember("member", "usuario-c"));
  }
  return {
    id: "equipo-ejemplo",
    name: "Nombre del equipo",
    description: "La descripción del equipo aparece aquí.",
    invite_code: SAMPLE_INVITE_CODE,
    members,
  };
}

/** Equipo de ejemplo al que se puede unir con el código XXXXXXXX. */
export function sampleJoinTeam(): Team {
  return {
    id: "equipo-ejemplo",
    name: "Nombre del equipo",
    description: "La descripción del equipo aparece aquí.",
    invite_code: SAMPLE_INVITE_CODE,
    members: [placeholderMember("lead", "usuario-lead"), placeholderMember("member", "usuario-b")],
  };
}

export type Seeker = {
  username: string;
  name: string;
  city: string;
  organization: string;
  skills: string[];
  bio: string;
};

export const seekers: Seeker[] = [
  {
    username: "usuario-1",
    name: PLACEHOLDER_NAME,
    city: "Ciudad",
    organization: "Organización",
    skills: ["Habilidad"],
    bio: "La bio del participante aparece aquí (máximo 280 caracteres).",
  },
  {
    username: "usuario-2",
    name: PLACEHOLDER_NAME,
    city: "Ciudad",
    organization: "Organización",
    skills: ["Otra habilidad"],
    bio: "La bio del participante aparece aquí (máximo 280 caracteres).",
  },
  {
    username: "usuario-3",
    name: PLACEHOLDER_NAME,
    city: "Ciudad",
    organization: "Organización",
    skills: ["Habilidad", "Otra habilidad"],
    bio: "La bio del participante aparece aquí (máximo 280 caracteres).",
  },
];

const EXAMPLE_URL = "https://example.com/builder-passport";

export const galleryExamples: Project[] = [
  {
    id: "ejemplo-1",
    team_id: "equipo-galeria-1",
    name: "Nombre del proyecto",
    problem: "El problema que ataca el proyecto se muestra aquí.",
    solution: "La solución propuesta se muestra aquí.",
    repo_url: EXAMPLE_URL,
    demo_url: EXAMPLE_URL,
    video_url: EXAMPLE_URL,
    slides_url: EXAMPLE_URL,
    status: "submitted",
    submitted_at: null,
  },
  {
    id: "ejemplo-2",
    team_id: "equipo-galeria-2",
    name: "Nombre del proyecto",
    problem: "El problema que ataca el proyecto se muestra aquí.",
    solution: "La solución propuesta se muestra aquí.",
    repo_url: EXAMPLE_URL,
    demo_url: "",
    video_url: "",
    slides_url: "",
    status: "submitted",
    submitted_at: null,
  },
  {
    id: "ejemplo-3",
    team_id: "equipo-galeria-3",
    name: "Nombre del proyecto",
    problem: "El problema que ataca el proyecto se muestra aquí.",
    solution: "La solución propuesta se muestra aquí.",
    repo_url: EXAMPLE_URL,
    demo_url: "",
    video_url: "",
    slides_url: "",
    status: "submitted",
    submitted_at: null,
  },
];

export const galleryTeamNames: Record<string, string> = {
  "equipo-galeria-1": "Nombre del equipo",
  "equipo-galeria-2": "Nombre del equipo",
  "equipo-galeria-3": "Nombre del equipo",
  "equipo-ejemplo": "Nombre del equipo",
};

export function emptyProfile(input: {
  name: string;
  email: string;
  username: string;
  consent: boolean;
}): Profile {
  return {
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    username: input.username,
    role: "participant",
    bio: "",
    city: "",
    organization: "",
    skills: [],
    github_url: "",
    linkedin_url: "",
    portfolio_url: "",
    looking_for_team: false,
    consent: input.consent,
  };
}

export function emptyProject(teamId: string): Project {
  return {
    id: "mi-proyecto",
    team_id: teamId,
    name: "",
    problem: "",
    solution: "",
    repo_url: "",
    demo_url: "",
    video_url: "",
    slides_url: "",
    status: "draft",
    submitted_at: null,
  };
}
