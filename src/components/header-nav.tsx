"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { logoutAction } from "@/app/actions/auth";
import { ThemeToggle } from "./theme-toggle";

export type NavLink = {
  href: string;
  label: string;
};

export function HeaderNav({
  links,
  sessionName,
}: {
  links: NavLink[];
  sessionName?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const header = document.querySelector(".site-header");
    header?.classList.toggle("is-open", open);
    return () => header?.classList.remove("is-open");
  }, [open]);

  return (
    <div className="header-end">
      <ThemeToggle />
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-main"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Cerrar" : "Menú"}
      </button>
      <nav id="nav-main" className="nav" aria-label="Principal">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}

        {sessionName ? (
          <div className="nav-cta">
            <span className="visually-hidden">Sesión de {sessionName}. </span>
            <form action={logoutAction}>
              <button type="submit" className="btn btn-ghost btn-sm">
                Cerrar sesión
              </button>
            </form>
          </div>
        ) : (
          <div className="nav-cta">
            <Link href="/registro" className="btn btn-primary btn-sm">
              Creá tu perfil
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
}
