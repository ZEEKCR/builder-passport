"use client";

import { useEffect, useState } from "react";
import { mockEvent } from "@/mocks/event";
import { countdownTo, type Countdown } from "@/lib/event";

const empty: Countdown = { days: 0, hours: 0, minutes: 0, seconds: 0, ended: false };

export function Countdown() {
  const [value, setValue] = useState<Countdown | null>(null);

  useEffect(() => {
    const closeAt = new Date(mockEvent.submissionsCloseAt);
    const tick = () => setValue(countdownTo(closeAt, new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const shown = value ?? empty;

  return (
    <>
      <div className="countdown" aria-live="polite">
        <div>
          <strong>{value ? shown.days : "—"}</strong>
          <span>días</span>
        </div>
        <div>
          <strong>{value ? shown.hours : "—"}</strong>
          <span>horas</span>
        </div>
        <div>
          <strong>{value ? shown.minutes : "—"}</strong>
          <span>minutos</span>
        </div>
        <div>
          <strong>{value ? shown.seconds : "—"}</strong>
          <span>segundos</span>
        </div>
      </div>
      <p className="kicker">
        {shown.ended
          ? "Las entregas ya cerraron."
          : "Cierre de entregas: 11 de diciembre de 2026, 23:59, hora de Costa Rica."}
      </p>
    </>
  );
}
