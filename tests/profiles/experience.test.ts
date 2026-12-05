import { describe, expect, it } from "vitest";

import {
  DEV_QUESTIONS,
  experienceLevelLabel,
  isDevAnswerCorrect,
  isDevQuizCorrect,
} from "@/lib/profiles/experience";

describe("experiencia", () => {
  it("traduce el nivel guardado a una etiqueta corta", () => {
    expect(experienceLevelLabel("first_hack")).toBe("New Dev");
    expect(experienceLevelLabel("some_hackathon")).toBe("Developer");
    expect(experienceLevelLabel("agentic_builder")).toBe("Experienced Dev");
    expect(experienceLevelLabel("expert")).toBe("Expert Dev");
    expect(experienceLevelLabel(null)).toBe("Sin nivel definido");
  });
});

describe("reto dev", () => {
  it("acepta respuestas cortas correctas", () => {
    expect(isDevAnswerCorrect("boolean", "Es un valor booleano")).toBe(true);
    expect(isDevAnswerCorrect("loop", "Loop")).toBe(true);
    expect(isDevAnswerCorrect("loop", "bUcle")).toBe(true);
    expect(isDevAnswerCorrect("hello", "String")).toBe(true);
    expect(isDevAnswerCorrect("hello", "Cadena")).toBe(true);
  });

  it("rechaza respuestas vacías o incorrectas", () => {
    expect(isDevAnswerCorrect("boolean", "")).toBe(false);
    expect(isDevAnswerCorrect("loop", "no sé")).toBe(false);
    expect(isDevAnswerCorrect("hello", "un lenguaje")).toBe(false);
  });

  it("solo da la insignia si las tres respuestas están bien", () => {
    expect(
      isDevQuizCorrect({
        boolean: "booleano",
        loop: "loop",
        hello: "string",
      }),
    ).toBe(true);

    expect(
      isDevQuizCorrect({
        boolean: "booleano",
        loop: "no sé",
        hello: "cadena",
      }),
    ).toBe(false);
  });

  it("tiene tres preguntas", () => {
    expect(DEV_QUESTIONS).toHaveLength(3);
  });
});
