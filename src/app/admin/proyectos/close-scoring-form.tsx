"use client";

import type { FormEvent } from "react";

import { closeScoringAction } from "./actions";

/** Pide confirmación antes de cerrar: después ningún juez puede cambiar notas. */
export function CloseScoringForm() {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (
      !window.confirm(
        "¿Cerrar la calificación? Los jueces ya no van a poder guardar ni cambiar notas, y no se puede deshacer desde el panel.",
      )
    ) {
      event.preventDefault();
    }
  }

  return (
    <form
      action={closeScoringAction}
      onSubmit={onSubmit}
      style={{ marginBottom: "1.5rem" }}
    >
      <button className="btn btn-secondary" type="submit">
        Cerrar calificación
      </button>
    </form>
  );
}
