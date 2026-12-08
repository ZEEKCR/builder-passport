"use client";

import { useActionState, useState } from "react";

import {
  createResetLinkAction,
  updateParticipantAction,
  type ResetLinkState,
} from "@/app/admin/participantes/actions";
import { SubmitButton } from "@/components/submit-button";
import { ErrorText, fieldErrorProps } from "@/components/ui";
import { idleState } from "@/lib/forms";

export type ParticipantFormValues = {
  userId: string;
  name: string;
  email: string;
  username: string;
  city: string;
  organization: string;
};

const FIELDS = [
  {
    name: "name",
    label: "Nombre",
    type: "text",
    autoComplete: "off",
    max: 100,
  },
  {
    name: "email",
    label: "Correo",
    type: "email",
    autoComplete: "off",
    max: 254,
  },
  {
    name: "username",
    label: "Usuario",
    type: "text",
    autoComplete: "off",
    max: 30,
  },
  {
    name: "city",
    label: "Ciudad",
    type: "text",
    autoComplete: "off",
    max: 100,
  },
  {
    name: "organization",
    label: "Organización",
    type: "text",
    autoComplete: "off",
    max: 120,
  },
] as const;

export function ParticipantForm({ values }: { values: ParticipantFormValues }) {
  const [state, action] = useActionState(updateParticipantAction, idleState);
  const errors = state.fieldErrors ?? {};

  return (
    <form action={action} noValidate>
      <input type="hidden" name="userId" value={values.userId} />
      {state.message ? (
        <p
          className={state.status === "error" ? "error-text" : "hint"}
          role={state.status === "error" ? "alert" : "status"}
        >
          {state.message}
        </p>
      ) : null}
      {FIELDS.map((field) => {
        const id = `admin-${field.name}`;
        const errorId = `${id}-error`;
        const error = errors[field.name];
        return (
          <div className={error ? "field has-error" : "field"} key={field.name}>
            <label htmlFor={id}>
              {field.label}
              {field.name === "city" || field.name === "organization"
                ? " (opcional)"
                : ""}
            </label>
            <input
              id={id}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              maxLength={field.max}
              defaultValue={values[field.name]}
              {...fieldErrorProps(errorId, error)}
            />
            <ErrorText id={errorId}>{error}</ErrorText>
          </div>
        );
      })}
      <p className="hint">
        Si cambiás el correo, la persona entra con el correo nuevo y la misma
        contraseña.
      </p>
      <SubmitButton pendingText="Guardando…">Guardar cambios</SubmitButton>
    </form>
  );
}

const initialResetState: ResetLinkState = { status: "idle" };

export function ResetLinkPanel({ userId }: { userId: string }) {
  const [state, action] = useActionState(
    createResetLinkAction,
    initialResetState,
  );
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(url);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  }

  const expires = state.expiresAt
    ? new Date(state.expiresAt).toLocaleTimeString("es-CR", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "America/Costa_Rica",
      })
    : null;

  return (
    <div>
      <p className="hint">
        Genera un link para que la persona cree una contraseña nueva. Vence en 1
        hora y sirve una sola vez. Mandalo por WhatsApp mientras el dominio no
        esté conectado.
      </p>
      <form action={action}>
        <input type="hidden" name="userId" value={userId} />
        <SubmitButton variant="secondary" pendingText="Generando…">
          {state.url ? "Generar otro link" : "Generar link"}
        </SubmitButton>
      </form>
      {state.status === "error" ? (
        <p className="error-text" role="alert">
          {state.message}
        </p>
      ) : null}
      {state.url ? (
        <div role="status">
          <code className="reset-link">{state.url}</code>
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => copy(state.url!)}
            >
              {copied === state.url ? "Copiado" : "Copiar link"}
            </button>
            {expires ? (
              <span className="hint">Vence a las {expires}</span>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
