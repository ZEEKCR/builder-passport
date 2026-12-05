"use client";

import { useActionState } from "react";

import { registerAction } from "@/app/actions/auth";
import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";

export function RegisterForm() {
  const [state, action] = useActionState(registerAction, idleState);

  return (
    <form action={action}>
      {state.status === "error" && state.message ? (
        <div className="alert alert-error" role="alert">
          <strong>No pudimos crear la cuenta</strong>
          {state.message}
        </div>
      ) : null}

      <Field
        label="Nombre"
        name="name"
        autoComplete="name"
        required
        error={state.fieldErrors?.name}
      />
      <Field
        label="Correo"
        name="email"
        type="email"
        autoComplete="email"
        required
        error={state.fieldErrors?.email}
      />
      <Field
        label="Contraseña"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        required
        hint="Mínimo 8 caracteres."
        error={state.fieldErrors?.password}
      />
      <Field
        label="Usuario (opcional)"
        name="username"
        autoComplete="username"
        placeholder="tu.usuario"
        hint="Único. Se usa en tu perfil público: /u/tu.usuario."
        error={state.fieldErrors?.username}
      />

      <div className="check">
        <input id="consent" type="checkbox" name="consent" />
        <label htmlFor="consent">
          Acepto que ZEEK comparta mis datos de perfil con patrocinadores del
          challenge. Esto se puede cambiar después en el perfil.
        </label>
      </div>

      <div className="btn-row">
        <SubmitButton pendingText="Creando perfil…">Crear perfil</SubmitButton>
      </div>
    </form>
  );
}

export function Field({
  label,
  name,
  error,
  hint,
  id,
  type = "text",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  error?: string;
  hint?: string;
}) {
  const fieldId = id ?? `field-${name}`;

  return (
    <div className={`field${error ? "has-error" : ""}`}>
      <label htmlFor={fieldId}>
        {label}
        {props.required ? <span className="req"> *</span> : null}
      </label>
      <input
        id={fieldId}
        name={name}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        {...props}
      />
      {hint && !error ? <span className="hint">{hint}</span> : null}
      {error ? (
        <span id={`${fieldId}-error`} className="error-text">
          {error}
        </span>
      ) : null}
    </div>
  );
}
