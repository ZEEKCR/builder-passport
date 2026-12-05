"use client";

import { useEffect, useState } from "react";
import { countdownTo, type Countdown } from "@/lib/event";

const empty: Countdown = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  ended: false,
};

export function Countdown({
  closeAt,
  status,
}: {
  closeAt?: string;
  status?: string;
}) {
  const [value, setValue] = useState<Countdown | null>(null);

  useEffect(() => {
    if (!closeAt) return;
    const end = new Date(closeAt);
    const tick = () => setValue(countdownTo(end, new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [closeAt]);

  if (!closeAt) return null;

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
          : (status ?? "Cuenta regresiva hasta el cierre de entregas.")}
      </p>
    </>
  );
}
