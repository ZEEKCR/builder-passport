"use client";

import { useActionState } from "react";

import { registerAction } from "@/app/actions/auth";
import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";

export function RegisterForm() {
  const [state, action] = useActionState(registerAction, idleState);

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

      <Field
        label="Nombre completo"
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
        label="Nombre de usuario (opcional)"
        name="username"
        autoComplete="username"
        placeholder="tu.nombre"
        hint="Se usa en tu perfil público: /u/tu-usuario."
        error={state.fieldErrors?.username}
      />

      <label className="border-border bg-surface flex items-start gap-3 rounded-lg border p-4 text-sm">
        <input
          type="checkbox"
          name="consent"
          className="mt-0.5 size-4 accent-violet-600"
        />
        <span>
          Acepto que ZEEK comparta mi nombre, perfil y datos de contacto con los
          patrocinadores del evento. Puedo cambiar esto después desde mi perfil.
        </span>
      </label>

      <SubmitButton pendingText="Creando cuenta…">Crear cuenta</SubmitButton>
    </form>
  );
}

export function Field({
  label,
  name,
  error,
  hint,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  error?: string;
  hint?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium">{label}</span>
      <input
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="border-border bg-surface focus:border-zeek-violet rounded-lg border px-3 py-2.5 outline-none focus:ring-2 focus:ring-violet-100"
        {...props}
      />
      {hint && !error ? (
        <span className="text-muted text-xs">{hint}</span>
      ) : null}
      {error ? (
        <span id={`${name}-error`} className="text-xs text-red-700">
          {error}
        </span>
      ) : null}
    </label>
  );
}
