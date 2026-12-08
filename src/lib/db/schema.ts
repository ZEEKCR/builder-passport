import { sql } from "drizzle-orm";
import {
  boolean,
  index,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

/**
 * Modelo de datos de docs/PLAN.md.
 *
 * Las tablas de sesión, cuentas y verificación las necesita Better Auth; el
 * resto sigue exactamente los nombres y campos del plan.
 */

export const userRoleEnum = pgEnum("user_role", [
  "participant",
  "judge",
  "admin",
]);

export const eventStatusEnum = pgEnum("event_status", [
  "upcoming",
  "open",
  "closed",
]);

export const teamMemberRoleEnum = pgEnum("team_member_role", [
  "lead",
  "member",
]);

export const consentTypeEnum = pgEnum("consent_type", ["share_with_sponsors"]);

/** Roles que se pueden dar por invitación. Los participantes se registran solos. */
export const invitationRoleEnum = pgEnum("invitation_role", ["judge", "admin"]);

export const experienceLevelEnum = pgEnum("experience_level", [
  "first_hack",
  "some_hackathon",
  "agentic_builder",
  "expert",
]);

const timestamptz = (name: string) =>
  timestamp(name, { withTimezone: true, mode: "date" });

/** Tabla principal de Better Auth. El rol vive aquí. */
export const users = pgTable(
  "users",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    emailVerified: boolean("email_verified").notNull().default(false),
    image: text("image"),
    role: userRoleEnum("role").notNull().default("participant"),
    createdAt: timestamptz("created_at").notNull().defaultNow(),
    updatedAt: timestamptz("updated_at").notNull().defaultNow(),
  },
  (table) => [uniqueIndex("users_email_unique").on(sql`lower(${table.email})`)],
);

export const sessions = pgTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    token: text("token").notNull(),
    expiresAt: timestamptz("expires_at").notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    createdAt: timestamptz("created_at").notNull().defaultNow(),
    updatedAt: timestamptz("updated_at").notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("sessions_token_unique").on(table.token),
    index("sessions_user_id_idx").on(table.userId),
  ],
);

export const accounts = pgTable(
  "accounts",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamptz("access_token_expires_at"),
    refreshTokenExpiresAt: timestamptz("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamptz("created_at").notNull().defaultNow(),
    updatedAt: timestamptz("updated_at").notNull().defaultNow(),
  },
  (table) => [
    index("accounts_user_id_idx").on(table.userId),
    uniqueIndex("accounts_provider_account_unique").on(
      table.providerId,
      table.accountId,
    ),
  ],
);

export const verifications = pgTable(
  "verifications",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamptz("expires_at").notNull(),
    createdAt: timestamptz("created_at").notNull().defaultNow(),
    updatedAt: timestamptz("updated_at").notNull().defaultNow(),
  },
  (table) => [index("verifications_identifier_idx").on(table.identifier)],
);

/** Perfil global, 1 a 1 con `users`. Se crea al registrarse. */
export const profiles = pgTable(
  "profiles",
  {
    userId: text("user_id")
      .primaryKey()
      .references(() => users.id, { onDelete: "cascade" }),
    username: varchar("username", { length: 30 }).notNull(),
    photoUrl: text("photo_url"),
    bio: varchar("bio", { length: 280 }),
    experienceLevel: experienceLevelEnum("experience_level"),
    devBadge: boolean("dev_badge").notNull().default(false),
    city: varchar("city", { length: 100 }),
    organization: varchar("organization", { length: 120 }),
    skills: text("skills")
      .array()
      .notNull()
      .default(sql`'{}'::text[]`),
    githubUrl: text("github_url"),
    linkedinUrl: text("linkedin_url"),
    portfolioUrl: text("portfolio_url"),
    lookingForTeam: boolean("looking_for_team").notNull().default(false),
  },
  (table) => [
    uniqueIndex("profiles_username_unique").on(sql`lower(${table.username})`),
  ],
);

export const consents = pgTable(
  "consents",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: consentTypeEnum("type").notNull(),
    accepted: boolean("accepted").notNull().default(false),
    acceptedAt: timestamptz("accepted_at"),
  },
  (table) => [
    uniqueIndex("consents_user_type_unique").on(table.userId, table.type),
  ],
);

export const events = pgTable(
  "events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    startsAt: timestamptz("starts_at"),
    submissionsCloseAt: timestamptz("submissions_close_at"),
    status: eventStatusEnum("status").notNull().default("upcoming"),
    liveUrl: text("live_url"),
  },
  (table) => [uniqueIndex("events_slug_unique").on(table.slug)],
);

export const teams = pgTable(
  "teams",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    eventId: uuid("event_id")
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 60 }).notNull(),
    description: varchar("description", { length: 280 }),
    inviteCode: varchar("invite_code", { length: 8 }).notNull(),
    createdBy: text("created_by")
      .notNull()
      .references(() => users.id),
    createdAt: timestamptz("created_at").notNull().defaultNow(),
    archivedAt: timestamptz("archived_at"),
  },
  (table) => [
    uniqueIndex("teams_invite_code_unique").on(table.inviteCode),
    index("teams_event_id_idx").on(table.eventId),
  ],
);

export const teamMembers = pgTable(
  "team_members",
  {
    teamId: uuid("team_id")
      .notNull()
      .references(() => teams.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: teamMemberRoleEnum("role").notNull().default("member"),
    joinedAt: timestamptz("joined_at").notNull().defaultNow(),
  },
  (table) => [
    primaryKey({ columns: [table.teamId, table.userId] }),
    index("team_members_user_id_idx").on(table.userId),
  ],
);

/**
 * Invitaciones de jueces y admins (docs/PLAN.md). El token es único y vence a
 * los 7 días: si la app no manda `expires_at`, la base lo calcula igual.
 */
export const invitations = pgTable(
  "invitations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    email: text("email").notNull(),
    role: invitationRoleEnum("role").notNull(),
    token: text("token").notNull(),
    expiresAt: timestamptz("expires_at")
      .notNull()
      .default(sql`now() + interval '7 days'`),
    acceptedAt: timestamptz("accepted_at"),
    createdBy: text("created_by")
      .notNull()
      .references(() => users.id),
  },
  (table) => [
    uniqueIndex("invitations_token_unique").on(table.token),
    index("invitations_email_idx").on(sql`lower(${table.email})`),
  ],
);

export type User = typeof users.$inferSelect;
export type Profile = typeof profiles.$inferSelect;
export type Consent = typeof consents.$inferSelect;
export type Event = typeof events.$inferSelect;
export type Team = typeof teams.$inferSelect;
export type TeamMember = typeof teamMembers.$inferSelect;
export type UserRole = (typeof userRoleEnum.enumValues)[number];
export type Invitation = typeof invitations.$inferSelect;
export type InvitationRole = (typeof invitationRoleEnum.enumValues)[number];
