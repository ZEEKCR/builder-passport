"use client";

import { useEffect, useRef } from "react";

/**
 * Modo oscuro (#21). La preferencia vive en localStorage (`zeek-theme`);
 * la primera visita sigue `prefers-color-scheme`.
 */
export function ThemeToggle() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function sync() {
      const dark =
        document.documentElement.getAttribute("data-theme") === "dark";
      const button = buttonRef.current;
      if (!button) return;
      button.setAttribute("aria-pressed", dark ? "true" : "false");
      button.setAttribute(
        "aria-label",
        dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro",
      );
    }

    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("zeek-theme", next);
    } catch {
      // localStorage puede estar bloqueado; el tema igual se aplica.
    }
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-pressed="false"
      aria-label="Cambiar a modo oscuro"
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
