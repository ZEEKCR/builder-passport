import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { resolveTheme } from "@/components/theme-toggle";

function runThemeScript(stored: string | null, prefersDark: boolean) {
  const layout = readFileSync("src/app/layout.tsx", "utf8");
  const match = layout.match(/const themeScript = `([^`]+)`;/);
  if (!match) throw new Error("No está el script de tema en el layout.");
  const attrs = new Map<string, string>();
  const documentElement = {
    setAttribute: (name: string, value: string) => attrs.set(name, value),
    getAttribute: (name: string) => attrs.get(name) ?? null,
  };
  const localStorage = {
    getItem: (key: string) => (key === "zeek-theme" ? stored : null),
  };
  const window = {
    matchMedia: () => ({ matches: prefersDark }),
  };
  new Function("document", "localStorage", "window", match[1])(
    { documentElement },
    localStorage,
    window,
  );
  return documentElement.getAttribute("data-theme");
}

describe("modo oscuro", () => {
  it("usa la preferencia guardada y, si no hay, la del sistema", () => {
    expect(resolveTheme("dark", false)).toBe("dark");
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme(null, false)).toBe("light");
    expect(resolveTheme("otro", true)).toBe("dark");
  });

  it("el script anti-flash pone data-theme en html antes de pintar", () => {
    const layout = readFileSync("src/app/layout.tsx", "utf8");
    expect(layout).toContain(
      "dangerouslySetInnerHTML={{ __html: themeScript }}",
    );
    expect(layout).not.toContain("next/script");
    expect(runThemeScript("dark", false)).toBe("dark");
    expect(runThemeScript(null, true)).toBe("dark");
    expect(runThemeScript(null, false)).toBe("light");
  });

  it("el botón, los tokens y el logo cubren el tema oscuro", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    const header = readFileSync(
      "src/components/site-header-client.tsx",
      "utf8",
    );
    const toggle = readFileSync("src/components/theme-toggle.tsx", "utf8");
    const layout = readFileSync("src/app/layout.tsx", "utf8");
    expect(css).toContain('[data-theme="dark"]');
    expect(css).toMatch(/--paper:\s*#161616/);
    expect(css).toMatch(/--ink:\s*#f7f7f7/i);
    expect(css).toContain('[data-theme="dark"] .logo-light');
    expect(css).toContain('[data-theme="dark"] .logo-dark');
    expect(header).toContain("<ThemeToggle />");
    expect(header).not.toMatch(/<p[^>]*>\s*<form/);
    expect(header).toContain('<div className="nav-cta">');
    expect(layout).toContain("suppressHydrationWarning");
    expect(layout).toContain("<ThemeSync />");
    expect(toggle).toContain('localStorage.setItem("zeek-theme"');
    expect(toggle).toContain("Cambiar a modo oscuro");
    expect(toggle).toContain("Cambiar a modo claro");
  });
});
