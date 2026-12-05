"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { mockEvent } from "@/mocks/event";
import { SAMPLE_INVITE_CODE, emptyProfile, emptyProject, sampleJoinTeam } from "@/mocks/fixtures";
import { isSubmissionsClosed } from "@/lib/event";
import {
  canAcceptMember,
  generateInviteCode,
  leaveTeam,
  removeMember,
  selfMember,
  shouldRevertProject,
} from "@/lib/team";
import {
  optionalProjectUrls,
  parseSkills,
  projectGaps,
  suggestUsername,
  validateInviteCode,
  validateLogin,
  validateProfile,
  validateRegister,
  validateTeamCreate,
  type ProjectFields,
} from "@/lib/validation";
import type { Profile, Project, Role, Team } from "@/types/domain";

const STORAGE_KEY = "zeek-demo-state";

type DemoBlob = {
  profile: Profile | null;
  team: Team | null;
  project: Project | null;
};

type DemoContextValue = DemoBlob & {
  ready: boolean;
  notice: string | null;
  clearNotice: () => void;
  register: (input: {
    name: string;
    email: string;
    password: string;
    consent: boolean;
  }) => Record<string, string>;
  login: (input: { email: string; password: string }) => Record<string, string>;
  logout: () => void;
  updateProfile: (input: {
    name: string;
    username: string;
    bio: string;
    city: string;
    organization: string;
    skills: string;
    github_url: string;
    linkedin_url: string;
    portfolio_url: string;
    looking_for_team: boolean;
    consent: boolean;
  }) => Record<string, string>;
  setRole: (role: Role) => void;
  createTeam: (input: { name: string; description: string }) => Record<string, string>;
  joinWithCode: (code: string) => string | null;
  leave: () => void;
  remove: (username: string) => void;
  regenerate: () => void;
  saveProject: (fields: ProjectFields) => Record<string, string>;
  submitProject: (fields: ProjectFields) => { errors: Record<string, string>; gaps: string[] };
};

const DemoContext = createContext<DemoContextValue | null>(null);

const emptyBlob = (): DemoBlob => ({ profile: null, team: null, project: null });

function readBlob(): DemoBlob {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyBlob();
    const parsed = JSON.parse(raw) as Partial<DemoBlob>;
    return {
      profile: parsed.profile ?? null,
      team: parsed.team ?? null,
      project: parsed.project ?? null,
    };
  } catch {
    return emptyBlob();
  }
}

let snapshot: DemoBlob = emptyBlob();
let loaded = false;
let hydrated = false;
const listeners = new Set<() => void>();

function commit(next: DemoBlob) {
  snapshot = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* el ejemplo sigue en memoria */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const timer = window.setTimeout(() => {
    if (!hydrated) {
      hydrated = true;
      listeners.forEach((notify) => notify());
    }
  }, 0);
  return () => {
    window.clearTimeout(timer);
    listeners.delete(listener);
  };
}

function getSnapshot(): DemoBlob {
  if (!hydrated) return serverSnapshot;
  if (!loaded && typeof window !== "undefined") {
    loaded = true;
    snapshot = readBlob();
  }
  return snapshot;
}

const serverSnapshot: DemoBlob = emptyBlob();

function getServerSnapshot(): DemoBlob {
  return serverSnapshot;
}

function useClientReady(): boolean {
  return useSyncExternalStore(subscribe, () => hydrated, () => false);
}

function closedNow(): boolean {
  return isSubmissionsClosed(new Date());
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const blob = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ready = useClientReady();
  const [notice, setNotice] = useState<string | null>(null);

  const register = useCallback<DemoContextValue["register"]>((input) => {
    const errors = validateRegister(input);
    if (Object.keys(errors).length > 0) return errors;
    // TODO(backend): Better Auth crea users, profiles y consents. Acá solo queda en el navegador.
    commit({
      profile: emptyProfile({
        name: input.name,
        email: input.email,
        username: suggestUsername(input.email),
        consent: input.consent,
      }),
      team: null,
      project: null,
    });
    setNotice("La cuenta de ejemplo quedó en este navegador. Completá tu perfil.");
    return {};
  }, []);

  const login = useCallback<DemoContextValue["login"]>((input) => {
    const errors = validateLogin(input);
    if (Object.keys(errors).length > 0) return errors;
    // TODO(backend): Better Auth valida la contraseña. El mock no guarda contraseñas.
    const current = getSnapshot();
    const email = input.email.trim().toLowerCase();
    if (current.profile?.email !== email) {
      commit({
        profile: emptyProfile({
          name: "Nombre del participante",
          email,
          username: suggestUsername(email),
          consent: true,
        }),
        team: null,
        project: null,
      });
    }
    return {};
  }, []);

  const logout = useCallback(() => {
    commit(emptyBlob());
    setNotice(null);
  }, []);

  const updateProfile = useCallback<DemoContextValue["updateProfile"]>((input) => {
    const errors = validateProfile(input);
    if (Object.keys(errors).length > 0) return errors;
    const current = getSnapshot();
    if (!current.profile) return { form: "Iniciá sesión para guardar el perfil." };
    const username = input.username.trim().toLowerCase();
    const team = current.team
      ? {
          ...current.team,
          members: current.team.members.map((member) =>
            member.self ? { ...member, name: input.name.trim(), username } : member,
          ),
        }
      : null;
    commit({
      ...current,
      team,
      profile: {
        ...current.profile,
        name: input.name.trim(),
        username,
        bio: input.bio.trim(),
        city: input.city.trim(),
        organization: input.organization.trim(),
        skills: parseSkills(input.skills),
        github_url: input.github_url.trim(),
        linkedin_url: input.linkedin_url.trim(),
        portfolio_url: input.portfolio_url.trim(),
        looking_for_team: input.looking_for_team,
        consent: input.consent,
      },
    });
    setNotice("Guardamos los cambios en este navegador.");
    return {};
  }, []);

  const setRole = useCallback((role: Role) => {
    const current = getSnapshot();
    if (!current.profile) return;
    commit({ ...current, profile: { ...current.profile, role } });
  }, []);

  const createTeam = useCallback<DemoContextValue["createTeam"]>((input) => {
    const errors = validateTeamCreate(input);
    if (Object.keys(errors).length > 0) return errors;
    if (closedNow()) return { form: "Las entregas ya cerraron. No se pueden crear equipos." };
    const current = getSnapshot();
    if (!current.profile || current.profile.role !== "participant") {
      return { form: "Solo una persona participante puede crear un equipo." };
    }
    if (current.team) return { form: "Ya estás en un equipo en este evento." };
    const team: Team = {
      id: "equipo-propio",
      name: input.name.trim(),
      description: input.description.trim(),
      invite_code: generateInviteCode(),
      members: [selfMember(current.profile, "lead")],
    };
    commit({
      ...current,
      team,
      project: emptyProject(team.id),
      profile: { ...current.profile, looking_for_team: false },
    });
    setNotice("Creaste el equipo. Compartí el código para que se sumen más personas.");
    return {};
  }, []);

  const joinWithCode = useCallback((code: string) => {
    const format = validateInviteCode(code);
    if (format) return format;
    if (closedNow()) return "Las entregas ya cerraron. Nadie puede entrar a un equipo.";
    const normalized = code.trim().toUpperCase();
    if (normalized !== SAMPLE_INVITE_CODE) {
      return "No encontramos un equipo con ese código.";
    }
    const current = getSnapshot();
    if (!current.profile || current.profile.role !== "participant") {
      return "Tenés que iniciar sesión como participante.";
    }
    if (current.team) return "Ya estás en un equipo en este evento.";
    const sample = sampleJoinTeam();
    const blocked = canAcceptMember(sample.members.length, closedNow());
    if (blocked) return blocked;
    const team: Team = {
      ...sample,
      members: [...sample.members, selfMember(current.profile, "member")],
    };
    commit({
      ...current,
      team,
      project: current.project ?? emptyProject(team.id),
      profile: { ...current.profile, looking_for_team: false },
    });
    setNotice("Te uniste al equipo de ejemplo.");
    return null;
  }, []);

  const applyMembers = useCallback((nextTeam: Team | null, previous: DemoBlob) => {
    const nextCount = nextTeam?.members.length ?? 0;
    let project = previous.project;
    let reverted = false;
    if (
      project &&
      project.team_id === (previous.team?.id ?? "") &&
      shouldRevertProject(nextCount, project)
    ) {
      project = { ...project, status: "draft", submitted_at: null };
      reverted = true;
    }
    if (!nextTeam) project = null;
    if (reverted) {
      setNotice("El proyecto volvió a borrador porque el equipo quedó con menos de 3 personas.");
    }
    commit({ ...previous, team: nextTeam, project });
  }, []);

  const leave = useCallback(() => {
    if (closedNow()) {
      setNotice("Las entregas ya cerraron. Nadie entra ni sale del equipo.");
      return;
    }
    const current = getSnapshot();
    if (!current.profile || !current.team) return;
    const self = current.team.members.find((member) => member.self);
    if (!self) return;
    applyMembers(leaveTeam(current.team, self.username), current);
  }, [applyMembers]);

  const remove = useCallback(
    (username: string) => {
      if (closedNow()) {
        setNotice("Las entregas ya cerraron. Nadie entra ni sale del equipo.");
        return;
      }
      const current = getSnapshot();
      if (!current.team) return;
      const self = current.team.members.find((member) => member.self);
      if (!self || self.role !== "lead" || self.username === username) return;
      applyMembers(removeMember(current.team, username), current);
    },
    [applyMembers],
  );

  const regenerate = useCallback(() => {
    if (closedNow()) {
      setNotice("Las entregas ya cerraron. El código ya no se puede regenerar.");
      return;
    }
    const current = getSnapshot();
    if (!current.team) return;
    const self = current.team.members.find((member) => member.self);
    if (!self || self.role !== "lead") return;
    commit({ ...current, team: { ...current.team, invite_code: generateInviteCode() } });
    setNotice("Generamos un código nuevo de ejemplo.");
  }, []);

  const writeProject = useCallback((fields: ProjectFields, status: Project["status"]) => {
    const current = getSnapshot();
    if (!current.team) return;
    const base = current.project ?? emptyProject(current.team.id);
    commit({
      ...current,
      project: {
        ...base,
        name: fields.name.trim(),
        problem: fields.problem.trim(),
        solution: fields.solution.trim(),
        repo_url: fields.repo_url.trim(),
        demo_url: fields.demo_url.trim(),
        video_url: fields.video_url.trim(),
        slides_url: fields.slides_url.trim(),
        status: status === "submitted" ? "submitted" : base.status,
        submitted_at: status === "submitted" ? new Date().toISOString() : base.submitted_at,
      },
    });
  }, []);

  const saveProject = useCallback<DemoContextValue["saveProject"]>(
    (fields) => {
      if (closedNow()) return { form: "Las entregas ya cerraron. El proyecto no se puede editar." };
      if (!getSnapshot().team) return { form: "Primero tenés que estar en un equipo." };
      const errors = optionalProjectUrls(fields);
      if (Object.keys(errors).length > 0) return errors;
      writeProject(fields, "draft");
      setNotice("Guardamos el borrador en este navegador.");
      return {};
    },
    [writeProject],
  );

  const submitProject = useCallback<DemoContextValue["submitProject"]>(
    (fields) => {
      if (closedNow()) {
        return { errors: { form: "Las entregas ya cerraron. Ya no se puede enviar." }, gaps: [] };
      }
      const errors = optionalProjectUrls(fields);
      const gaps = projectGaps(fields, getSnapshot().team?.members.length ?? 0);
      if (!getSnapshot().team || Object.keys(errors).length > 0 || gaps.length > 0) {
        return { errors, gaps };
      }
      writeProject(fields, "submitted");
      setNotice(
        "El proyecto quedó enviado en este ejemplo. Se puede volver a enviar hasta el cierre.",
      );
      return { errors, gaps };
    },
    [writeProject],
  );

  const value = useMemo<DemoContextValue>(
    () => ({
      ...blob,
      ready,
      notice,
      clearNotice: () => setNotice(null),
      register,
      login,
      logout,
      updateProfile,
      setRole,
      createTeam,
      joinWithCode,
      leave,
      remove,
      regenerate,
      saveProject,
      submitProject,
    }),
    [
      blob,
      ready,
      notice,
      register,
      login,
      logout,
      updateProfile,
      setRole,
      createTeam,
      joinWithCode,
      leave,
      remove,
      regenerate,
      saveProject,
      submitProject,
    ],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoContextValue {
  const value = useContext(DemoContext);
  if (!value) throw new Error("useDemo tiene que usarse dentro de DemoProvider");
  return value;
}

export const eventName = mockEvent.name;
