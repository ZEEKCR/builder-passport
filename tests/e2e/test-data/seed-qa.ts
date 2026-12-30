/**
 * Siembra los datos ficticios FIJOS de QA en la base local PGlite (.data/pglite).
 * Uso (desde la raíz del repo, con el servidor apagado):
 *   pnpm exec tsx tests/e2e/test-data/seed-qa.ts
 * Con --pg siembra un Postgres LOCAL (prueba con compilación de producción):
 * solo acepta un DATABASE_URL cuyo servidor sea localhost/127.0.0.1.
 * Nunca toca Neon. Es idempotente (borra y recrea solo
 * los registros con correo @zeek-qa.test y los equipos de datos-qa.json).
 */
import { PGlite } from "@electric-sql/pglite";
import { hashPassword } from "better-auth/crypto";
import { inArray, like } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { drizzle as drizzleNode } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/pglite/migrator";
import { Pool } from "pg";
import { readFileSync } from "node:fs";
import path from "node:path";

import { localDataDir, migrationsFolder } from "../../../src/lib/db/constants";
import * as schema from "../../../src/lib/db/schema";

type SeedUser = {
  id: string;
  key: string;
  name: string;
  email: string;
  username: string;
  role: "participant" | "judge" | "admin";
  consent: boolean;
  lookingForTeam: boolean;
  skills: string[];
  bio: string | null;
};
type SeedTeam = {
  id: string;
  name: string;
  description: string;
  inviteCode: string;
  members: string[];
};

const data = JSON.parse(
  readFileSync(path.join(__dirname, "datos-qa.json"), "utf8"),
) as { password: string; users: SeedUser[]; teams: SeedTeam[] };

async function main() {
  const usarPg = process.argv.includes("--pg");
  let cerrar: () => Promise<void>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let db: any;
  if (usarPg) {
    const url = process.env.DATABASE_URL ?? "";
    if (!/^postgres(ql)?:\/\/[^@]*@(localhost|127\.0\.0\.1)(:\d+)?\//.test(url))
      throw new Error(
        "--pg solo acepta un DATABASE_URL de localhost o 127.0.0.1.",
      );
    const pool = new Pool({ connectionString: url, max: 1 });
    db = drizzleNode(pool, { schema });
    cerrar = () => pool.end();
  } else {
    if (process.env.NODE_ENV === "production") throw new Error("Solo local.");
    const client = new PGlite(localDataDir);
    db = drizzle(client, { schema });
    await migrate(db, { migrationsFolder });
    cerrar = () => client.close();
  }

  const [event] = await db.select().from(schema.events).limit(1);
  if (!event) throw new Error("No hay evento. Corré antes: pnpm db:seed");

  const teamIds = data.teams.map((t) => t.id);
  await db.delete(schema.teams).where(inArray(schema.teams.id, teamIds));
  await db
    .delete(schema.users)
    .where(like(schema.users.email, "%@zeek-qa.test"));

  const hash = await hashPassword(data.password);
  const byKey = new Map(data.users.map((u) => [u.key, u]));

  for (const u of data.users) {
    await db.insert(schema.users).values({
      id: u.id,
      name: u.name,
      email: u.email,
      emailVerified: true,
      role: u.role,
    });
    await db.insert(schema.accounts).values({
      id: crypto.randomUUID(),
      accountId: u.id,
      providerId: "credential",
      userId: u.id,
      password: hash,
    });
    await db.insert(schema.profiles).values({
      userId: u.id,
      username: u.username,
      bio: u.bio,
      skills: u.skills,
      lookingForTeam: u.lookingForTeam,
      experienceLevel: "first_hack",
    });
    await db.insert(schema.consents).values({
      userId: u.id,
      type: "share_with_sponsors",
      accepted: u.consent,
      acceptedAt: u.consent ? new Date() : null,
    });
  }

  for (const t of data.teams) {
    const lead = byKey.get(t.members[0])!;
    await db.insert(schema.teams).values({
      id: t.id,
      eventId: event.id,
      name: t.name,
      description: t.description,
      inviteCode: t.inviteCode,
      createdBy: lead.id,
    });
    let minute = 0;
    for (const key of t.members) {
      await db.insert(schema.teamMembers).values({
        teamId: t.id,
        userId: byKey.get(key)!.id,
        role: key === t.members[0] ? "lead" : "member",
        joinedAt: new Date(Date.UTC(2026, 11, 1, 12, minute++)),
      });
    }
  }

  await cerrar();
  console.log(
    `Datos QA sembrados: ${data.users.length} personas, ${data.teams.length} equipos.`,
  );
}

main().catch((error) => {
  console.error("No se pudieron sembrar los datos QA:", error);
  process.exit(1);
});
