import { db } from "@/lib/db";
import { createAuth } from "./config";

/**
 * Instancia de Better Auth para la app (servidor).
 * En pruebas se usa `createAuth(testDb, { nextCookies: false })`.
 */
export const auth = createAuth(db);

export type Session = Awaited<ReturnType<typeof auth.api.getSession>>;
