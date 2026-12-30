import { sql } from "drizzle-orm";

import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import type { DbExecutor } from "./types";

/** Busca una cuenta por correo sin importar mayúsculas/minúsculas. */
export async function findUserByEmail(
  email: string,
  executor: DbExecutor = db,
) {
  const rows = await executor
    .select({ id: users.id, role: users.role, name: users.name })
    .from(users)
    .where(sql`lower(${users.email}) = ${email.trim().toLowerCase()}`)
    .limit(1);
  return rows[0] ?? null;
}
