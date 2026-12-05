"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { logoutAction } from "@/app/actions/auth";
import { ThemeToggle } from "@/components/theme-toggle";
import { isCurrentPath, type NavItem } from "@/lib/nav";

export function FooterExampleNote() {
  const pathname = usePathname();
  const example =
    pathname === "/proyecto" || pathname.startsWith("/proyectos");
  if (!example) return null;
  return (
    <p>
      Prototipo de diseño. Sin datos de participantes reales; lo que se ve en
      listas y perfiles es un placeholder.
    </p>
  );
}

export function SiteHeaderClient({ links }: { links: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      document.getElementById("nav-toggle")?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${open ? " is-open" : ""}`}>
      <div className="header-inner">
        <Link
          className="logo-link"
          href="/"
          aria-label="ZEEK"
          onClick={() => setOpen(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="logo-light"
            src="/brand/logo-horizontal-ink.svg"
            alt=""
            width={148}
            height={56}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="logo-dark"
            src="/brand/logo-horizontal-verde.svg"
            alt=""
            width={148}
            height={56}
          />
        </Link>
        <div className="header-end">
          <ThemeToggle />
          <button
            id="nav-toggle"
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="nav-main"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Cerrar" : "Menú"}
          </button>
          <nav id="nav-main" className="nav" aria-label="Principal">
            {links.map((item) => {
              const className =
                item.cta === "primary" ? "btn btn-primary btn-sm" : undefined;
              const link = (
                <Link
                  href={item.href}
                  aria-current={
                    isCurrentPath(item.href, pathname) ? "page" : undefined
                  }
                  className={className}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
              if (item.cta) {
                return (
                  <div className="nav-cta" key={item.href}>
                    {link}
                  </div>
                );
              }
              return <span key={item.href}>{link}</span>;
            })}
            {links.some((item) => item.href === "/perfil") ? (
              <div className="nav-cta">
                <form action={logoutAction}>
                  <button className="btn btn-ghost btn-sm" type="submit">
                    Cerrar sesión
                  </button>
                </form>
              </div>
            ) : null}
          </nav>
        </div>
      </div>
    </header>
  );
}
