"use client";

import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import { createInvitationAction, type InvitationActionState } from "./actions";
import { CopyLinkButton } from "./copy-link";

const initialState: InvitationActionState = { ...idleState };

export function InviteForm() {
  const [state, action] = useActionState(createInvitationAction, initialState);

  return (
    <form action={action} className="card">
      <h2>Invitar a una persona</h2>
      <p className="hint">
        Se genera un link de un solo uso que vence en 7 días.
      </p>

      {state.message ? (
        <div
          className={`alert ${state.status === "error" ? "alert-error" : "alert-ok"}`}
          role="status"
        >
          {state.message}
        </div>
      ) : null}

      <div className="field">
        <label htmlFor="invite-email">Correo</label>
        <input
          id="invite-email"
          name="email"
          type="email"
          required
          placeholder="persona@correo.com"
        />
      </div>

      <div className="field">
        <label htmlFor="invite-role">Rol</label>
        <select id="invite-role" name="role" defaultValue="judge">
          <option value="judge">Juez</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <SubmitButton pendingText="Creando…">Crear invitación</SubmitButton>

      {state.invitation ? (
        <div className="code-box" style={{ marginTop: "1rem" }}>
          <code style={{ fontSize: "0.8rem", letterSpacing: 0 }}>
            {state.invitation.url}
          </code>
          <CopyLinkButton url={state.invitation.url} />
        </div>
      ) : null}
    </form>
  );
}
