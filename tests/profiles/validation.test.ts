import { describe, expect, it } from "vitest";

import {
  bioError,
  isValidUrl,
  normalizeUsername,
  parseSkills,
  optionalPhotoError,
  photoError,
  suggestUsername,
  urlError,
  usernameError,
} from "@/lib/profiles/validation";

describe("username", () => {
  it("normaliza mayúsculas, espacios y arroba", () => {
    expect(normalizeUsername("  @Diego_Diaz ")).toBe("diego_diaz");
  });

  it("acepta minúsculas, números y guion bajo", () => {
    expect(usernameError("diego_2026")).toBeNull();
    expect(usernameError("abc")).toBeNull();
  });

  it("rechaza caracteres inválidos y guiones al borde", () => {
    expect(usernameError("abc")).toBeNull();
    expect(usernameError("_diego")).not.toBeNull();
    expect(usernameError("diego_")).not.toBeNull();
    expect(usernameError("diego diaz")).not.toBeNull();
    expect(usernameError("ab")).not.toBeNull();
    expect(usernameError("a".repeat(31))).not.toBeNull();
  });

  it("sugiere un username a partir del nombre", () => {
    expect(suggestUsername("José Julián Gutiérrez", "jj@example.com")).toBe(
      "josejulian",
    );
    expect(suggestUsername("", "diego@example.com")).toBe("diego");
  });
});

describe("skills", () => {
  it("separa por coma, limpia y no repite", () => {
    expect(parseSkills("React,  Node, react , Diseño")).toEqual([
      "React",
      "Node",
      "Diseño",
    ]);
  });

  it("limita la cantidad de habilidades", () => {
    const many = Array.from({ length: 30 }, (_, index) => `skill-${index}`);
    expect(parseSkills(many.join(","))).toHaveLength(15);
  });
});

describe("urls", () => {
  it("solo acepta http y https", () => {
    expect(isValidUrl("https://github.com/zeek")).toBe(true);
    expect(isValidUrl("http://example.com")).toBe(true);
    expect(isValidUrl("javascript:alert(1)")).toBe(false);
    expect(isValidUrl("github.com/zeek")).toBe(false);
  });

  it("permite vacío y explica el error", () => {
    expect(urlError("", "GitHub")).toBeNull();
    expect(urlError("github.com/zeek", "GitHub")).toContain("http");
  });
});

describe("límites de perfil", () => {
  it("limita la bio a 280", () => {
    expect(bioError("a".repeat(280))).toBeNull();
    expect(bioError("a".repeat(281))).not.toBeNull();
  });

  it("valida tamaño y tipo de la foto", () => {
    expect(photoError({ size: 1024, type: "image/png" })).toBeNull();
    expect(
      photoError({ size: 2 * 1024 * 1024, type: "image/jpeg" }),
    ).toBeNull();
    expect(
      photoError({ size: 2 * 1024 * 1024 + 1, type: "image/png" }),
    ).toContain("2 MB");
    expect(photoError({ size: 3 * 1024 * 1024, type: "image/png" })).toContain(
      "2 MB",
    );
    expect(photoError({ size: 1024, type: "image/gif" })).toContain("JPG");
    expect(photoError({ size: 0, type: "image/png" })).not.toBeNull();
  });

  it("en el registro la foto es opcional y se valida si viene", () => {
    expect(optionalPhotoError(null)).toBeNull();
    expect(
      optionalPhotoError(new File([], "vacia.png", { type: "image/png" })),
    ).toBeNull();
    expect(
      optionalPhotoError(
        new File([new Uint8Array(2 * 1024 * 1024 + 1)], "grande.png", {
          type: "image/png",
        }),
      ),
    ).toContain("2 MB");
    expect(
      optionalPhotoError(
        new File([new Uint8Array(16)], "foto.gif", { type: "image/gif" }),
      ),
    ).toContain("JPG");
  });
});
