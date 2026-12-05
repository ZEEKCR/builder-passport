export type Role = "participant" | "judge" | "admin";

export type Profile = {
  name: string;
  email: string;
  username: string;
  role: Role;
  bio: string;
  city: string;
  organization: string;
  skills: string[];
  github_url: string;
  linkedin_url: string;
  portfolio_url: string;
  looking_for_team: boolean;
  consent: boolean;
};

export type Member = {
  name: string;
  username: string;
  role: "lead" | "member";
  self: boolean;
};

export type Team = {
  id: string;
  name: string;
  description: string;
  invite_code: string;
  members: Member[];
};

export type ProjectStatus = "draft" | "submitted";

export type Project = {
  id: string;
  team_id: string;
  name: string;
  problem: string;
  solution: string;
  repo_url: string;
  demo_url: string;
  video_url: string;
  slides_url: string;
  status: ProjectStatus;
  submitted_at: string | null;
};

export type FieldErrors = Record<string, string>;
