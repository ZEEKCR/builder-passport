import { PGlite } from "@electric-sql/pglite";
import { eq, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";

import { db, setDbForTests, type Database } from "@/lib/db";
import * as schema from "@/lib/db/schema";

export type TestDb = {
  db: Database;
  client: PGlite;
  close: () => Promise<void>;
  reset: () => Promise<void>;
};

export async function createTestDb(): Promise<TestDb> {
  const client = new PGlite("memory://");
  const pglite = drizzle(client, { schema });
  await migrate(pglite, { migrationsFolder: "./drizzle" });

  const database = pglite as unknown as Database;
  setDbForTests(database);

  return {
    db: database,
    client,
    reset: async () => {
      await database.execute(
        sql`truncate table
          scores, judge_assignments, criteria, projects,
          invitations, verifications, sessions, accounts, consents,
          team_members, teams,
          profiles, events, users
          restart identity cascade`,
      );
    },
    close: async () => {
      setDbForTests(undefined);
      await client.close();
    },
  };
}

export async function createUser(
  overrides: Partial<typeof schema.users.$inferInsert> = {},
) {
  const id = crypto.randomUUID();
  const suffix = id.slice(0, 8);
  const [user] = await db
    .insert(schema.users)
    .values({
      id,
      name: `Persona ${suffix}`,
      email: `persona-${suffix}@example.com`,
      role: "participant",
      ...overrides,
    })
    .returning();
  return user;
}

export async function createEvent(
  overrides: {
    closeAt?: Date | null;
    status?: "upcoming" | "open" | "closed";
  } = {},
) {
  const [event] = await db
    .insert(schema.events)
    .values({
      name: "Builder Challenge IID 2026",
      slug: `evento-${crypto.randomUUID().slice(0, 8)}`,
      startsAt: null,
      submissionsCloseAt:
        overrides.closeAt === undefined
          ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
          : overrides.closeAt,
      status: overrides.status ?? "open",
    })
    .returning();
  return event;
}

export async function setUserRole(
  userId: string,
  role: "participant" | "judge" | "admin",
) {
  await db
    .update(schema.users)
    .set({ role })
    .where(eq(schema.users.id, userId));
}

export async function createProfile(
  userId: string,
  overrides: Partial<typeof schema.profiles.$inferInsert> = {},
) {
  const [profile] = await db
    .insert(schema.profiles)
    .values({
      userId,
      username: `user-${userId.slice(0, 8)}`.replace(/[^a-z0-9_-]/g, ""),
      ...overrides,
    })
    .returning();
  return profile;
}
