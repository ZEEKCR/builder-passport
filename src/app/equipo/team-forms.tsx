"use client";

import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import {
  createTeamAction,
  joinTeamAction,
  leaveTeamAction,
  regenerateCodeAction,
  removeMemberAction,
} from "./actions";

export function CreateTeamForm() {
  const [state, action] = useActionState(createTeamAction, idleState);

  return (
    <form action={action} className="card">
      <h2>Creá un equipo</h2>

      {state.message ? (
        <div
          role="status"
          className={`alert ${state.status === "error" ? "alert-error" : "alert-ok"}`}
        >
          {state.message}
        </div>
      ) : null}

      <div className="field">
        <label htmlFor="team-name">Nombre del equipo</label>
        <input
          id="team-name"
          name="name"
          required
          minLength={3}
          maxLength={60}
          placeholder="Nombre del equipo"
        />
      </div>

      <div className="field">
        <label htmlFor="team-description">Descripción</label>
        <textarea
          id="team-description"
          name="description"
          maxLength={280}
          placeholder="Descripción del equipo"
        />
      </div>

      <SubmitButton pendingText="Creando…">Crear equipo</SubmitButton>
    </form>
  );
}

export function JoinTeamForm() {
  const [state, action] = useActionState(joinTeamAction, idleState);

  return (
    <form action={action} className="card">
      <h2>Unite con un código</h2>

      {state.message ? (
        <div className="alert alert-error" role="alert">
          {state.message}
        </div>
      ) : null}

      <div className="field">
        <label htmlFor="team-code">Código de invitación</label>
        <input
          id="team-code"
          name="code"
          required
          minLength={8}
          maxLength={8}
          autoCapitalize="characters"
          autoComplete="off"
          placeholder="8 caracteres"
          style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.15em" }}
        />
      </div>

      <SubmitButton pendingText="Uniéndome…" variant="secondary">
        Unirme
      </SubmitButton>

      <p className="hint">
        También podés entrar con un link como /equipo/unirse/[código].
      </p>
    </form>
  );
}

export function LeaveTeamButton() {
  return (
    <form action={leaveTeamAction}>
      <button type="submit" className="btn btn-danger">
        Salí del equipo
      </button>
    </form>
  );
}

export function RegenerateCodeButton() {
  return (
    <form action={regenerateCodeAction}>
      <button type="submit" className="btn btn-success btn-sm">
        Regenerar código
      </button>
    </form>
  );
}

export function RemoveMemberButton({ userId }: { userId: string }) {
  return (
    <form action={removeMemberAction}>
      <input type="hidden" name="targetUserId" value={userId} />
      <button type="submit" className="btn btn-danger btn-sm">
        Sacar del equipo
      </button>
    </form>
  );
}
