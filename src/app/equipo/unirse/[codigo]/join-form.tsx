"use client";

import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import { joinTeamFromLinkAction } from "../../actions";

export function JoinFromLinkForm({ code }: { code: string }) {
  const [state, action] = useActionState(joinTeamFromLinkAction, idleState);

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

      <input type="hidden" name="code" value={code} />
      <SubmitButton pendingText="Uniéndome…">Unirme a este equipo</SubmitButton>
    </form>
  );
}
