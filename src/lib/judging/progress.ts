export type ScoringProgress = { done: boolean; label: string };

/**
 * Progreso de calificación de un juez sobre un proyecto. Un proyecto está
 * calificado cuando el juez tiene nota en todos los criterios del evento.
 */
export function getScoringProgress({
  criteriaCount,
  scoredCount,
}: {
  criteriaCount: number;
  scoredCount: number;
}): ScoringProgress {
  const done = criteriaCount > 0 && scoredCount >= criteriaCount;

  if (done) return { done, label: "Calificado" };
  if (criteriaCount === 0) return { done, label: "Sin criterios" };
  return { done, label: `${scoredCount}/${criteriaCount}` };
}
