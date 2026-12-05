import type { Member, Project, Team } from "@/types/domain";

export const MIN_TO_SUBMIT = 3;
export const MAX_MEMBERS = 6;

export type SlotState = "filled" | "needed" | "empty";

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function memberCount(team: Team | null): number {
  return team?.members.length ?? 0;
}

export function deliverySlots(count: number): SlotState[] {
  return Array.from({ length: MAX_MEMBERS }, (_, index) => {
    if (index < count) return "filled";
    if (count < MIN_TO_SUBMIT && index === count) return "needed";
    return "empty";
  });
}

export function deliveryMessage(count: number): { tone: "info" | "ok"; title: string } | null {
  if (count <= 0) return null;
  if (count < MIN_TO_SUBMIT) {
    const missing = MIN_TO_SUBMIT - count;
    const verb = missing === 1 ? "Falta" : "Faltan";
    const people = missing === 1 ? "1 persona" : `${missing} personas`;
    return {
      tone: "info",
      title: `${verb} ${people} para poder entregar.`,
    };
  }
  if (count > MAX_MEMBERS) {
    return { tone: "info", title: "Este equipo supera el máximo de 6 personas." };
  }
  return {
    tone: "ok",
    title: "Este equipo ya puede entregar.",
  };
}

export function canAcceptMember(count: number, closed: boolean): string | null {
  if (closed) {
    return "Las entregas ya cerraron. Nadie puede entrar ni salir del equipo.";
  }
  if (count >= MAX_MEMBERS) {
    return "Este equipo ya tiene 6 personas.";
  }
  return null;
}

export function generateInviteCode(random: () => number = Math.random): string {
  let code = "";
  for (let index = 0; index < 8; index += 1) {
    const pick = Math.floor(random() * CODE_ALPHABET.length) % CODE_ALPHABET.length;
    code += CODE_ALPHABET[pick];
  }
  return code;
}

export function removeMember(team: Team, username: string): Team | null {
  const members = team.members.filter((member) => member.username !== username);
  if (members.length === team.members.length) return team;
  if (members.length === 0) return null;
  const hadLead = team.members.some(
    (member) => member.username === username && member.role === "lead",
  );
  if (!hadLead) return { ...team, members };
  const [nextLead, ...rest] = members;
  if (!nextLead) return null;
  return {
    ...team,
    members: [{ ...nextLead, role: "lead" }, ...rest],
  };
}

export function leaveTeam(team: Team, username: string): Team | null {
  return removeMember(team, username);
}

export function shouldRevertProject(memberCountAfter: number, project: Project | null): boolean {
  return memberCountAfter < MIN_TO_SUBMIT && project?.status === "submitted";
}

export function selfMember(
  profile: { name: string; username: string },
  role: Member["role"],
): Member {
  return {
    name: profile.name.trim() || "Nombre del participante",
    username: profile.username || "usuario",
    role,
    self: true,
  };
}
