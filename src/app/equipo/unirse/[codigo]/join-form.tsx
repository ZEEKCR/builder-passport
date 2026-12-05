"use client";

import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import { joinTeamFromLinkAction } from "../../actions";

export function JoinFromLinkForm({ code }: { code: string }) {
  const [state, action] = useActionState(joinTeamFromLinkAction, idleState);

  return (
    <form action={action} style={{ marginTop: "1.25rem" }}>
      {state.status === "error" && state.message ? (
        <div className="alert alert-error" role="alert">
          {state.message}
        </div>
      ) : null}

      <input type="hidden" name="code" value={code} />
      <div className="btn-row">
        <SubmitButton pendingText="Uniéndome…">
          Unirme a este equipo
        </SubmitButton>
      </div>
    </form>
  );
}
