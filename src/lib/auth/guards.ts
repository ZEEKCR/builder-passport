import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import type { UserRole } from "@/lib/db/schema";
import { safeNextPath } from "@/lib/validation";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: UserRole;
};

export type AppSession = {
  user: SessionUser;
  session: { id: string; expiresAt: Date };
};

/** Sesión actual o `null`. Se puede usar en cualquier server component. */
export async function getSession(): Promise<AppSession | null> {
  const result = await auth.api.getSession({ headers: await headers() });
  if (!result?.user) return null;

  return {
    user: {
      id: result.user.id,
      name: result.user.name,
      email: result.user.email,
      image: result.user.image ?? null,
      role: (result.user.role as UserRole | undefined) ?? "participant",
    },
    session: {
      id: result.session.id,
      expiresAt: result.session.expiresAt,
    },
  };
}

/**
 * Rutas de participante: si no hay sesión se redirige a /login.
 */
export async function requireUser(): Promise<AppSession> {
  const session = await getSession();
  if (!session) {
    const headerList = await headers();
    const requested =
      headerList.get("x-pathname") || headerList.get("next-url") || "/";
    const next = safeNextPath(requested.split("?")[0] || "/");
    redirect(`/login?next=${encodeURIComponent(next)}`);
  }
  return session;
}

/**
 * Rutas por rol. Si el rol no coincide se responde 404, como pide el plan,
 * para no revelar que la ruta existe.
 */
export async function requireRole(...roles: UserRole[]): Promise<AppSession> {
  const session = await requireUser();
  if (!roles.includes(session.user.role)) notFound();
  return session;
}

export function hasRole(
  session: AppSession | null,
  ...roles: UserRole[]
): boolean {
  return Boolean(session && roles.includes(session.user.role));
}
