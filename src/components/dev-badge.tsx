"use client";

import { useId, useState } from "react";

/**
 * Insignia de desarrollador experto verificado.
 * - Interactiva (por defecto): al hacer click muestra el texto.
 * - Estática: solo la estrella, para el estado de insignia obtenida.
 */
export function DevBadge({ interactive = true }: { interactive?: boolean }) {
  const [open, setOpen] = useState(false);
  const labelId = useId();

  const star = (
    <>
      <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <polygon
          fill="currentColor"
          points="32.00,0.00 37.07,6.50 44.25,2.44 46.44,10.38 54.63,9.37 53.62,17.56 61.56,19.75 57.50,26.93 64.00,32.00 57.50,37.07 61.56,44.25 53.62,46.44 54.63,54.63 46.44,53.62 44.25,61.56 37.07,57.50 32.00,64.00 26.93,57.50 19.75,61.56 17.56,53.62 9.37,54.63 10.38,46.44 2.44,44.25 6.50,37.07 0.00,32.00 6.50,26.93 2.44,19.75 10.38,17.56 9.37,9.37 17.56,10.38 19.75,2.44 26.93,6.50"
        />
      </svg>
      <span className="dev-badge-code" aria-hidden="true">
        {"</>"}
      </span>
    </>
  );

  if (!interactive) {
    return (
      <span
        className="dev-badge dev-badge-static"
        role="img"
        aria-label="Desarrollador experto verificado con el reto dev de ZEEK"
        title="Desarrollador experto verificado con el reto dev de ZEEK"
      >
        {star}
      </span>
    );
  }

  return (
    <span className="dev-badge-wrap">
      <button
        type="button"
        className="dev-badge"
        aria-expanded={open}
        aria-controls={labelId}
        aria-label="Desarrollador experto verificado. Mostrar u ocultar el detalle."
        title="Desarrollador experto verificado"
        onClick={() => setOpen((value) => !value)}
      >
        {star}
      </button>

      {open ? (
        <span id={labelId} className="dev-badge-text" role="status">
          Desarrollador Experto
        </span>
      ) : null}
    </span>
  );
}
