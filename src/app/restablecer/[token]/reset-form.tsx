"use client";

import { useActionState } from "react";

import { resetPasswordAction } from "@/app/actions/auth";
import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import { Field } from "@/app/registro/register-form";

export function ResetForm({ token }: { token: string }) {
  const [state, action] = useActionState(resetPasswordAction, idleState);

  return (
    <form action={action}>
      {state.status === "error" && state.message ? (
        <div className="alert alert-error" role="alert">
          <strong>No pudimos cambiar la contraseña</strong>
          {state.message}
        </div>
      ) : null}

      <input type="hidden" name="token" value={token} />

      <Field
        label="Contraseña nueva"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        required
      />
      <Field
        label="Repetí la contraseña"
        name="confirmation"
        type="password"
        autoComplete="new-password"
        minLength={8}
        required
      />

      <div className="btn-row">
        <SubmitButton pendingText="Guardando…">Guardar contraseña</SubmitButton>
      </div>
    </form>
  );
}
