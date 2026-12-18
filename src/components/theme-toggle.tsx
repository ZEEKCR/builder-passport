"use client";

import { useEffect, useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function isDark() {
  return document.documentElement.getAttribute("data-theme") === "dark";
}

/** Misma regla que el script anti-flash del layout. */
export function resolveTheme(
  stored: string | null,
  prefersDark: boolean,
): "light" | "dark" {
  if (stored === "light" || stored === "dark") return stored;
  return prefersDark ? "dark" : "light";
}

/** Vuelve a aplicar el tema después de hidratar, también en el 404. */
export function ThemeSync() {
  useEffect(() => {
    try {
      const stored = localStorage.getItem("zeek-theme");
      const theme = resolveTheme(
        stored,
        window.matchMedia("(prefers-color-scheme: dark)").matches,
      );
      document.documentElement.setAttribute("data-theme", theme);
    } catch {
      /* sin almacenamiento el tema claro sigue siendo usable */
    }
  }, []);
  return null;
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  function toggle() {
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("zeek-theme", next);
    } catch {
      /* el tema igual cambia en esta visita */
    }
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-pressed={dark}
      aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      onClick={toggle}
    >
      <svg
        className="icon-sun"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M5 12H3M21 12h-2M6.2 6.2 4.8 4.8M19.2 19.2l-1.4-1.4M6.2 17.8 4.8 19.2M19.2 4.8l-1.4 1.4" />
      </svg>
      <svg
        className="icon-moon"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16.5 13.5A7 7 0 1 1 10.5 7 5.5 5.5 0 0 0 16.5 13.5z" />
      </svg>
    </button>
  );
}
