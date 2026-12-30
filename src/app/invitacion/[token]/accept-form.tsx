"use client";

import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import { acceptInvitationAction, type AcceptInvitationState } from "./actions";

export function AcceptInvitationForm({
  token,
  existingUser,
}: {
  token: string;
  existingUser: boolean;
}) {
  const [state, action] = useActionState<AcceptInvitationState, FormData>(
    acceptInvitationAction,
    idleState,
  );

  return (
    <form action={action}>
      <input type="hidden" name="token" value={token} />

      {state.message ? (
        <div className="alert alert-error" role="alert">
          {state.message}
        </div>
      ) : null}

      {!existingUser ? (
        <>
          <div className="field">
            <label htmlFor="invite-name">Nombre</label>
            <input
              id="invite-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              defaultValue={state.values?.name}
            />
            {state.fieldErrors?.name ? (
              <span className="error-text">{state.fieldErrors.name}</span>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="invite-password">Contraseña</label>
            <input
              id="invite-password"
              name="password"
              type="password"
              minLength={8}
              required
              autoComplete="new-password"
            />
            <span className="hint">Mínimo 8 caracteres.</span>
            {state.fieldErrors?.password ? (
              <span className="error-text">{state.fieldErrors.password}</span>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="invite-confirmation">Repetí la contraseña</label>
            <input
              id="invite-confirmation"
              name="confirmation"
              type="password"
              minLength={8}
              required
              autoComplete="new-password"
            />
          </div>
        </>
      ) : null}

      <div className="btn-row">
        <SubmitButton pendingText="Aceptando…">Aceptar invitación</SubmitButton>
      </div>
    </form>
  );
}
