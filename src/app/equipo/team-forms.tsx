"use client";

import Link from "next/link";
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
    <form action={action} className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Creá un equipo</h2>
      <p className="text-muted text-sm">
        Quedás como lead y se genera un código de invitación de 8 caracteres.
      </p>

      {state.message ? (
        <p
          role="status"
          className={`rounded-lg border px-4 py-3 text-sm ${
            state.status === "error"
              ? "border-red-200 bg-red-50 text-red-800"
              : "border-green-200 bg-green-50 text-green-900"
          }`}
        >
          {state.message}
        </p>
      ) : null}

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium">Nombre del equipo</span>
        <input
          name="name"
          required
          minLength={3}
          maxLength={60}
          className="border-border bg-surface focus:border-zeek-violet rounded-lg border px-3 py-2.5 outline-none focus:ring-2 focus:ring-violet-100"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium">Descripción (opcional)</span>
        <textarea
          name="description"
          rows={3}
          maxLength={280}
          className="border-border bg-surface focus:border-zeek-violet rounded-lg border px-3 py-2.5 outline-none focus:ring-2 focus:ring-violet-100"
        />
      </label>

      <SubmitButton pendingText="Creando…">Crear equipo</SubmitButton>
    </form>
  );
}

export function JoinTeamForm() {
  const [state, action] = useActionState(joinTeamAction, idleState);

  return (
    <form action={action} className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold">Unite con un código</h2>

      {state.message ? (
        <p
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {state.message}
        </p>
      ) : null}

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-medium">Código de invitación</span>
        <input
          name="code"
          required
          minLength={8}
          maxLength={8}
          autoCapitalize="characters"
          className="border-border bg-surface focus:border-zeek-violet rounded-lg border px-3 py-2.5 font-mono tracking-[0.3em] uppercase outline-none focus:ring-2 focus:ring-violet-100"
        />
      </label>

      <SubmitButton pendingText="Uniéndome…">Unirme</SubmitButton>
    </form>
  );
}

export function LeaveTeamButton() {
  return (
    <form action={leaveTeamAction}>
      <button
        type="submit"
        className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
      >
        Salir del equipo
      </button>
    </form>
  );
}

export function RegenerateCodeButton() {
  return (
    <form action={regenerateCodeAction}>
      <button
        type="submit"
        className="border-border hover:border-zeek-violet rounded-lg border px-3 py-2 text-sm font-semibold"
      >
        Regenerar código
      </button>
    </form>
  );
}

export function RemoveMemberButton({ userId }: { userId: string }) {
  return (
    <form action={removeMemberAction}>
      <input type="hidden" name="targetUserId" value={userId} />
      <button
        type="submit"
        className="text-xs font-semibold text-red-700 underline"
      >
        Sacar del equipo
      </button>
    </form>
  );
}

export function TeamLink({ code }: { code: string }) {
  return (
    <Link href={`/equipo/unirse/${code}`} className="underline">
      /equipo/unirse/{code}
    </Link>
  );
}
