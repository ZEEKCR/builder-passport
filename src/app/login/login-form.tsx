"use client";

import { useActionState } from "react";

import { loginAction } from "@/app/actions/auth";
import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import { Field } from "@/app/registro/register-form";

export function LoginForm({ next }: { next?: string }) {
  const [state, action] = useActionState(loginAction, idleState);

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

      <input type="hidden" name="next" value={next ?? ""} />

      <Field
        label="Correo"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <Field
        label="Contraseña"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />

      <SubmitButton pendingText="Ingresando…">Ingresar</SubmitButton>
    </form>
  );
}
