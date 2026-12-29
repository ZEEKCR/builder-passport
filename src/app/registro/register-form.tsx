"use client";

import { useActionState, useState } from "react";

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

import { cx } from "@/lib/cx";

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
  const isPassword = type === "password";
  const [visible, setVisible] = useState(false);
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [errorId, !error ? hintId : undefined]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cx("field", error && "has-error")}>
      <label htmlFor={fieldId}>
        {label}
        {props.required ? <span className="req"> *</span> : null}
      </label>
      <div className="input-wrap">
        <input
          id={fieldId}
          name={name}
          type={isPassword && visible ? "text" : type}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy || undefined}
          {...props}
        />
        {isPassword ? (
          <button
            type="button"
            className="password-toggle"
            onClick={() => setVisible((value) => !value)}
            aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
            aria-pressed={visible}
            title={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {visible ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
                <path d="m3 3 18 18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        ) : null}
      </div>
      {hint && !error ? (
        <span id={hintId} className="hint">
          {hint}
        </span>
      ) : null}
      {error ? (
        <span id={`${fieldId}-error`} className="error-text">
          {error}
        </span>
      ) : null}
    </div>
  );
}
