"use client";

import { useActionState } from "react";

import { loginAction } from "@/app/actions/auth";
import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import { Field } from "@/app/registro/register-form";

export function LoginForm({ next }: { next?: string }) {
  const [state, action] = useActionState(loginAction, idleState);

  return (
    <form action={action}>
      {state.status === "error" && state.message ? (
        <div className="alert alert-error" role="alert">
          <strong>No pudimos ingresar</strong>
          {state.message}
        </div>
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

      <div className="btn-row">
        <SubmitButton pendingText="Ingresando…">Ingresar</SubmitButton>
      </div>
    </form>
  );
}
