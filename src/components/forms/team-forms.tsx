"use client";

import Link from "next/link";
import { useActionState } from "react";

import {
  createTeamAction,
  joinTeamAction,
  joinTeamFromLinkAction,
} from "@/app/equipo/actions";
import { ErrorText } from "@/components/ui";
import { idleState } from "@/lib/forms";

export function CreateTeamForm() {
  const [state, action, pending] = useActionState(createTeamAction, idleState);
  return (
    <form className="card" action={action}>
      <h2>Creá un equipo</h2>
      {state.status === "error" && state.message ? (
        <p id="t-nombre-error" className="error-text" role="alert">
          {state.message}
        </p>
      ) : null}
      <div className={`field ${state.status === "error" ? "has-error" : ""}`}>
        <label htmlFor="t-nombre">Nombre del equipo</label>
        <input
          id="t-nombre"
          name="name"
          type="text"
          required
          placeholder="Nombre del equipo"
          aria-invalid={state.status === "error" || undefined}
          aria-describedby={
            state.status === "error" ? "t-nombre-error" : undefined
          }
        />
      </div>
      <div className="field">
        <label htmlFor="t-desc">Descripción</label>
        <textarea
          id="t-desc"
          name="description"
          placeholder="Descripción del equipo"
        />
      </div>
      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? "Creando…" : "Crear equipo"}
      </button>
    </form>
  );
}

export function JoinCodeForm() {
  const [state, action, pending] = useActionState(joinTeamAction, idleState);
  return (
    <form className="card" action={action}>
      <h2>Unite con un código</h2>
      <div className="field">
        <label htmlFor="t-code">Código de invitación</label>
        <input
          id="t-code"
          name="code"
          type="text"
          maxLength={8}
          required
          placeholder="8 caracteres"
          autoComplete="off"
          spellCheck={false}
          aria-invalid={state.status === "error" || undefined}
          aria-describedby={
            state.status === "error" ? "t-code-error" : undefined
          }
        />
        <ErrorText id="t-code-error">
          {state.status === "error" ? state.message : null}
        </ErrorText>
      </div>
      <button className="btn btn-secondary" type="submit" disabled={pending}>
        {pending ? "Uniéndome…" : "Unirme"}
      </button>
      <p className="hint">
        También podés entrar con un link como /equipo/unirse/[código].
      </p>
    </form>
  );
}

export function JoinLinkForm({ code }: { code: string }) {
  const [state, action, pending] = useActionState(
    joinTeamFromLinkAction,
    idleState,
  );
  return (
    <form action={action} style={{ marginTop: "1.25rem" }}>
      <input type="hidden" name="code" value={code} />
      {state.status === "error" && state.message ? (
        <p id="unirse-error" className="error-text" role="alert">
          {state.message}
        </p>
      ) : null}
      <button
        className="btn btn-primary"
        type="submit"
        disabled={pending}
        aria-describedby={state.status === "error" ? "unirse-error" : undefined}
      >
        {pending ? "Uniéndome…" : "Unirme a este equipo"}
      </button>
      <Link className="btn btn-ghost" href="/equipo">
        Cancelar
      </Link>
    </form>
  );
}
