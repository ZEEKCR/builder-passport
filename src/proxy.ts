import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { auth } from "@/lib/auth";
import type { UserRole } from "@/lib/db/schema";
import { getPublicProfile } from "@/lib/profiles/service";
import { safeDecodeSegment } from "@/lib/validation";

function pathDecodes(pathname: string): boolean {
  try {
    decodeURIComponent(pathname);
    return true;
  } catch {
    return false;
  }
}

type RouteGuard = { roles?: UserRole[] };

/**
 * Rutas que dependen de la sesión o del rol. El guard vive acá además de en
 * las páginas porque con Cache Components la respuesta empieza a transmitirse
 * antes de que la página llame a `requireRole()`: un redirect/notFound tardío
 * salía con HTTP 200. En el proxy todavía se puede fijar 307/404 de verdad.
 */
function guardFor(pathname: string): RouteGuard | null {
  // La descarga CSV ya valida la sesión y devuelve 307/404 en su route handler.
  if (pathname.startsWith("/admin/exportar/")) return null;
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return { roles: ["admin"] };
  }
  if (pathname === "/jueces" || pathname.startsWith("/jueces/")) {
    return { roles: ["judge"] };
  }
  if (pathname === "/buscar-equipo") {
    return { roles: ["participant", "admin"] };
  }
  if (pathname === "/equipo" || pathname.startsWith("/equipo/")) {
    return { roles: ["participant"] };
  }
  if (pathname === "/proyecto") return { roles: ["participant"] };
  if (pathname === "/proyectos" || pathname.startsWith("/proyectos/")) {
    return {};
  }
  if (pathname === "/perfil") return {};
  if (pathname === "/u" || pathname.startsWith("/u/")) return {};
  return null;
}

function notFoundResponse(request: NextRequest): NextResponse {
  const url = request.nextUrl.clone();
  url.pathname = "/__no-encontrado";
  url.search = "";
  return NextResponse.rewrite(url, { status: 404 });
}

/** Una ruta mal codificada no debe reventar el servidor: se muestra el 404. */
export async function proxy(request: NextRequest) {
  let pathname = "";
  try {
    pathname = request.nextUrl.pathname;
  } catch {
    pathname = "";
  }
  if (!pathname || !pathDecodes(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/no-encontrado";
    url.search = "";
    return NextResponse.rewrite(url);
  }

  const guard = guardFor(pathname);
  if (guard) {
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user) {
      const login = request.nextUrl.clone();
      login.pathname = "/login";
      login.search = "";
      login.searchParams.set("next", pathname);
      return NextResponse.redirect(login, 307);
    }

    const role = ((session.user as { role?: string }).role ??
      "participant") as UserRole;
    if (guard.roles && !guard.roles.includes(role)) {
      return notFoundResponse(request);
    }

    if (pathname.startsWith("/u/")) {
      const raw = pathname.slice("/u/".length);
      const decoded = raw.includes("/") ? null : safeDecodeSegment(raw);
      if (!decoded) return notFoundResponse(request);
      const profile = await getPublicProfile(decoded);
      if (!profile) return notFoundResponse(request);
    }
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", `${pathname}${request.nextUrl.search}`);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|brand/).*)"],
};
