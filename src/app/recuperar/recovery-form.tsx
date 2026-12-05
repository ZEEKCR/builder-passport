"use client";

import { useActionState } from "react";

import { requestPasswordResetAction } from "@/app/actions/auth";
import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import { Field } from "@/app/registro/register-form";

export function RecoveryForm() {
  const [state, action] = useActionState(requestPasswordResetAction, idleState);

  return (
    <form action={action}>
      {state.message ? (
        <div
          role="status"
          className={`alert ${state.status === "success" ? "alert-ok" : "alert-error"}`}
        >
          {state.message}
        </div>
      ) : null}

      <Field
        label="Correo"
        name="email"
        type="email"
        autoComplete="email"
        required
      />

      <div className="btn-row">
        <SubmitButton pendingText="Enviando…">Enviar link</SubmitButton>
      </div>
    </form>
  );
}
