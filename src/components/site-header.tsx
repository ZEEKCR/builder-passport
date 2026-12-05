import Image from "next/image";
import Link from "next/link";

import { getSession } from "@/lib/auth/guards";
import { HeaderNav, type NavLink } from "./header-nav";

export async function SiteHeader() {
  const session = await getSession();
  const role = session?.user.role;

  const links: NavLink[] = [{ href: "/", label: "Inicio" }];

  if (!session) {
    links.push({ href: "/login", label: "Iniciar sesión" });
  } else {
    if (role === "participant") {
      links.push({ href: "/equipo", label: "Mi equipo" });
      links.push({ href: "/buscar-equipo", label: "Buscar equipo" });
    }
    if (role === "judge") links.push({ href: "/jueces", label: "Jueces" });
    if (role === "admin") {
      links.push({ href: "/admin", label: "Admin" });
      links.push({ href: "/buscar-equipo", label: "Buscar equipo" });
    }
    links.push({ href: "/perfil", label: "Perfil" });
  }

  return (
    <header className="site-header">
      <div
        className="header-inner"
        style={{
          backdropFilter: "blur(18px) saturate(140%)",
          WebkitBackdropFilter: "blur(18px) saturate(140%)",
        }}
      >
        <Link
          className="logo-link"
          href="/"
          aria-label="Builder Passport, inicio"
        >
          <Image
            className="logo-light"
            src="/brand/logo-horizontal-ink.svg"
            alt="ZEEK"
            width={148}
            height={56}
            unoptimized
          />
          <Image
            className="logo-dark"
            src="/brand/logo-horizontal-verde.svg"
            alt=""
            width={148}
            height={56}
            unoptimized
          />
        </Link>
        <HeaderNav links={links} sessionName={session?.user.name} />
      </div>
    </header>
  );
}
