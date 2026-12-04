"use client";

import { useActionState } from "react";

import { requestPasswordResetAction } from "@/app/actions/auth";
import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import { Field } from "@/app/registro/register-form";

export function RecoveryForm() {
  const [state, action] = useActionState(requestPasswordResetAction, idleState);

  return (
    <form action={action} className="mt-6 flex flex-col gap-4">
      {state.message ? (
        <p
          role="status"
          className={`rounded-lg border px-4 py-3 text-sm ${
            state.status === "success"
              ? "border-green-200 bg-green-50 text-green-900"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {state.message}
        </p>
      ) : null}

      <Field
        label="Correo"
        name="email"
        type="email"
        autoComplete="email"
        required
      />

      <SubmitButton pendingText="Enviando…">Enviar link</SubmitButton>
    </form>
  );
}
