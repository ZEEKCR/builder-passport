"use client";

import { useActionState } from "react";

import { assignToTeamAction } from "@/app/admin/equipos/actions";
import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";

export type TeamOption = { id: string; label: string };

export function AssignForm({
  userId,
  personName,
  options,
  label,
  button,
}: {
  userId: string;
  personName: string;
  options: TeamOption[];
  label: string;
  button: string;
}) {
  const [state, action] = useActionState(assignToTeamAction, idleState);
  const selectId = `equipo-${userId}`;

  if (options.length === 0) {
    return <p className="hint">No hay equipos con cupo.</p>;
  }

  return (
    <form action={action} className="assign-form">
      <input type="hidden" name="userId" value={userId} />
      <label className="visually-hidden" htmlFor={selectId}>
        {label} {personName}
      </label>
      <select id={selectId} name="teamId" defaultValue="" required>
        <option value="" disabled>
          {label}…
        </option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>
      <SubmitButton variant="secondary" className="btn-sm" pendingText="…">
        {button}
      </SubmitButton>
      {state.status === "error" ? (
        <p className="error-text" role="alert">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
