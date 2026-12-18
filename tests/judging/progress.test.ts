import { describe, expect, it } from "vitest";

import { getScoringProgress } from "@/lib/judging/progress";

describe("getScoringProgress", () => {
  it.each([
    { criteriaCount: 5, scoredCount: 5, label: "Calificado", done: true },
    { criteriaCount: 5, scoredCount: 7, label: "Calificado", done: true },
    { criteriaCount: 5, scoredCount: 2, label: "2/5", done: false },
    { criteriaCount: 5, scoredCount: 0, label: "0/5", done: false },
    { criteriaCount: 0, scoredCount: 0, label: "Sin criterios", done: false },
  ])(
    "criterios=$criteriaCount calificados=$scoredCount → $label",
    ({ criteriaCount, scoredCount, label, done }) => {
      expect(getScoringProgress({ criteriaCount, scoredCount })).toEqual({
        done,
        label,
      });
    },
  );
});
