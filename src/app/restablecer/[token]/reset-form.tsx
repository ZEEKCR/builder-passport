"use client";

import { useActionState } from "react";

import { resetPasswordAction } from "@/app/actions/auth";
import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import { Field } from "@/app/registro/register-form";

export function ResetForm({ token }: { token: string }) {
  const [state, action] = useActionState(resetPasswordAction, idleState);

  return (
    <form action={action} className="mt-6 flex flex-col gap-4">
      {state.status === "error" && state.message ? (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {state.message}
        </p>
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

      <SubmitButton pendingText="Guardando…">Guardar contraseña</SubmitButton>
    </form>
  );
}
