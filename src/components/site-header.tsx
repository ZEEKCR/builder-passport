import Link from "next/link";

import {
  FooterExampleNote,
  SiteHeaderClient,
} from "@/components/site-header-client";
import { zeek } from "@/lib/seo/site";
import { getSession } from "@/lib/auth/guards";
import { navItems, type NavItem } from "@/lib/nav";
import type { UserRole } from "@/lib/db/schema";

function linksFor(role: UserRole | null): NavItem[] {
  if (!role) return navItems(null);
  if (role === "judge") {
    return [
      { href: "/", label: "Inicio" },
      { href: "/jueces", label: "Jueces" },
      { href: "/perfil", label: "Perfil" },
    ];
  }
  if (role === "admin") {
    return [
      { href: "/", label: "Inicio" },
      { href: "/admin", label: "Admin" },
      { href: "/buscar-equipo", label: "Buscar equipo" },
      { href: "/perfil", label: "Perfil" },
    ];
  }
  return navItems("participant").filter(
    (item) => item.label !== "Cerrar sesión",
  );
}

export async function SiteHeader() {
  const session = await getSession();
  return <SiteHeaderClient links={linksFor(session?.user.role ?? null)} />;
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          Builder Passport ·{" "}
          <a href={zeek.url} target="_blank" rel="noreferrer noopener">
            ZEEK
          </a>
        </p>
        <p>Builder Challenge IID 2026 · Costa Rica</p>
        <FooterExampleNote />
        <p>
          <Link href="/terminos">Términos de uso</Link>
          {" · "}
          <Link href="/privacidad">Política de privacidad</Link>
        </p>
      </div>
    </footer>
  );
}
