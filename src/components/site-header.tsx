import Link from "next/link";

import { logoutAction } from "@/app/actions/auth";
import { getSession } from "@/lib/auth/guards";

export async function SiteHeader() {
  const session = await getSession();
  const role = session?.user.role;

  return (
    <header className="border-border bg-surface border-b">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight"
        >
          builder<span className="text-zeek-violet">·</span>passport
        </Link>

        <nav className="flex flex-wrap items-center gap-4 text-sm">
          {!session ? (
            <>
              <Link href="/login" className="hover:text-zeek-violet">
                Ingresar
              </Link>
              <Link
                href="/registro"
                className="rounded-lg bg-violet-600 px-3 py-1.5 font-semibold text-white hover:bg-violet-700"
              >
                Crear cuenta
              </Link>
            </>
          ) : (
            <>
              {role === "participant" ? (
                <>
                  <Link href="/perfil" className="hover:text-zeek-violet">
                    Mi perfil
                  </Link>
                  <Link href="/equipo" className="hover:text-zeek-violet">
                    Mi equipo
                  </Link>
                  <Link
                    href="/buscar-equipo"
                    className="hover:text-zeek-violet"
                  >
                    Buscar equipo
                  </Link>
                </>
              ) : null}

              {role === "judge" ? (
                <Link href="/jueces" className="hover:text-zeek-violet">
                  Jueces
                </Link>
              ) : null}

              {role === "admin" ? (
                <Link href="/admin" className="hover:text-zeek-violet">
                  Admin
                </Link>
              ) : null}

              <span className="text-muted hidden sm:inline">
                {session.user.name}
              </span>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="text-muted hover:text-zeek-violet"
                >
                  Salir
                </button>
              </form>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
