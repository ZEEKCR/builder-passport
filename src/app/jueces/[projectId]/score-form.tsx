"use client";

import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import { saveScoresAction } from "../actions";

type CriterionInput = {
  id: string;
  name: string;
  description: string;
  value: number | null;
  comment: string;
};

export function ScoreForm({
  projectId,
  criteria,
}: {
  projectId: string;
  criteria: CriterionInput[];
}) {
  const [state, action] = useActionState(saveScoresAction, idleState);

  return (
    <form action={action} className="card">
      <input type="hidden" name="projectId" value={projectId} />
      <h2>Criterios</h2>
      <p className="hint">Del 1 al 5. El comentario es opcional.</p>

      {state.message ? (
        <div
          className={`alert ${state.status === "error" ? "alert-error" : "alert-ok"}`}
          role="status"
        >
          {state.message}
        </div>
      ) : null}

      {criteria.map((criterion) => (
        <div className="field" key={criterion.id}>
          <label htmlFor={`score_${criterion.id}`}>{criterion.name}</label>
          {criterion.description ? (
            <span className="hint">{criterion.description}</span>
          ) : null}
          <select
            id={`score_${criterion.id}`}
            name={`score_${criterion.id}`}
            defaultValue={criterion.value ?? ""}
            required
          >
            <option value="">Elegí una nota</option>
            {[1, 2, 3, 4, 5].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
          <textarea
            name={`comment_${criterion.id}`}
            rows={2}
            defaultValue={criterion.comment}
            placeholder="Comentario opcional"
            style={{ marginTop: "0.5rem" }}
          />
        </div>
      ))}

      <SubmitButton pendingText="Guardando…">Guardar notas</SubmitButton>
    </form>
  );
}
