import { mockEvent } from "@/mocks/event";
import { shouldShowLive, statusLabel, type EventStatus } from "@/lib/event";

export function EventDates() {
  return (
    <div className="dates">
      <div>
        <p className="label">Inicio del challenge</p>
        <strong>{mockEvent.startLabel}</strong>
      </div>
      <div>
        <p className="label">Cierre de entregas</p>
        <strong>{mockEvent.closeLabel}</strong>
        <p className="hint" style={{ margin: "0.25rem 0 0" }}>
          Hora de Costa Rica
        </p>
      </div>
      <div>
        <p className="label">Demo Day</p>
        <strong>{mockEvent.demoDayLabel}</strong>
      </div>
    </div>
  );
}

export function EventKicker({ status }: { status: EventStatus }) {
  const badge =
    status === "open" ? "badge-open" : status === "closed" ? "badge-closed" : "badge-draft";
  return (
    <p className="kicker">
      {mockEvent.name} <span className={`badge ${badge}`}>{statusLabel(status)}</span>
    </p>
  );
}

export function LiveLink() {
  if (!shouldShowLive(mockEvent.liveUrl)) return null;
  return (
    <p className="lead">
      <a href={mockEvent.liveUrl}>Ver la transmisión en vivo</a>
    </p>
  );
}
