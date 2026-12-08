import type { Role } from "@/types/domain";

export type NavItem = {
  href: string;
  label: string;
  cta?: "primary" | "ghost";
};

export function navItems(role: Role | null): NavItem[] {
  if (!role) {
    return [
      { href: "/", label: "Inicio" },
      { href: "/login", label: "Iniciar sesión" },
      { href: "/registro", label: "Creá tu perfil", cta: "primary" },
    ];
  }
  if (role === "judge") {
    return [
      { href: "/", label: "Inicio" },
      { href: "/jueces", label: "Jueces" },
      { href: "/proyectos", label: "Proyectos" },
      { href: "/login", label: "Cerrar sesión", cta: "ghost" },
    ];
  }
  if (role === "admin") {
    return [
      { href: "/", label: "Inicio" },
      { href: "/admin", label: "Admin" },
      { href: "/proyectos", label: "Proyectos" },
      { href: "/login", label: "Cerrar sesión", cta: "ghost" },
    ];
  }
  return [
    { href: "/", label: "Inicio" },
    { href: "/proyecto", label: "Mi proyecto" },
    { href: "/equipo", label: "Mi equipo" },
    { href: "/proyectos", label: "Proyectos" },
    { href: "/buscar-equipo", label: "Buscar equipo" },
    { href: "/perfil", label: "Perfil" },
    { href: "/login", label: "Cerrar sesión", cta: "ghost" },
  ];
}

export function isCurrentPath(href: string, pathname: string): boolean {
  if (href === "/login") return pathname === "/login";
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
