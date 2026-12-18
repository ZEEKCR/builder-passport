import { getScoringProgress } from "@/lib/judging/progress";

/**
 * Marca el avance de calificación del juez en un proyecto. No es el estado
 * borrador/enviado del proyecto.
 */
export function ScoringStatusBadge({
  criteriaCount,
  scoredCount,
}: {
  criteriaCount: number;
  scoredCount: number;
}) {
  const { done, label } = getScoringProgress({ criteriaCount, scoredCount });
  return (
    <span className={`badge ${done ? "badge-ok" : "badge-draft"}`}>
      {label}
    </span>
  );
}
