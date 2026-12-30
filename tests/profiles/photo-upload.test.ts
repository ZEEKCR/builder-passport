import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

describe("subida de foto de perfil", () => {
  it("sube el límite de Server Actions por encima de 2 MB más overhead", () => {
    const config = readFileSync("next.config.ts", "utf8");
    expect(config).toContain('bodySizeLimit: "4mb"');
  });

  it("el registro y el perfil validan la foto en el cliente", () => {
    const wizard = readFileSync("src/app/registro/register-wizard.tsx", "utf8");
    const profile = readFileSync(
      "src/components/forms/profile-form.tsx",
      "utf8",
    );
    expect(wizard).toContain("photoError");
    expect(wizard).toContain("photoIssue");
    expect(profile).toContain("photoError");
    expect(profile).toContain("onPhotoSubmit");
    expect(readFileSync("src/lib/profiles/validation.ts", "utf8")).toContain(
      "La foto no puede pesar más de 2 MB.",
    );
  });

  it("el input oculto de foto no hereda el ancho del selector visible", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    expect(css).toContain("width: 1px !important");
    expect(css).toContain('input[type="file"]:not(.visually-hidden)');
  });
});
