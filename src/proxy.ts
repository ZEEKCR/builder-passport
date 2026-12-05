import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function pathDecodes(pathname: string): boolean {
  try {
    decodeURIComponent(pathname);
    return true;
  } catch {
    return false;
  }
}

/** Una ruta mal codificada no debe reventar el servidor: se muestra el 404. */
export function proxy(request: NextRequest) {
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
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", `${pathname}${request.nextUrl.search}`);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|brand/).*)"],
};
