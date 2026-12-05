import { mockEvent } from "@/mocks/event";

export type EventStatus = "upcoming" | "open" | "closed";

export type EventClock = {
  startsAt: string;
  submissionsCloseAt: string;
  liveUrl: string | null;
};

export type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
};

export function eventStatus(now: Date, event: EventClock = mockEvent): EventStatus {
  const start = new Date(event.startsAt).getTime();
  const close = new Date(event.submissionsCloseAt).getTime();
  const time = now.getTime();
  if (time > close) return "closed";
  if (time < start) return "upcoming";
  return "open";
}

export function isSubmissionsClosed(now: Date, event: EventClock = mockEvent): boolean {
  return eventStatus(now, event) === "closed";
}

export function countdownTo(closeAt: Date, now: Date): Countdown {
  const remaining = closeAt.getTime() - now.getTime();
  const ended = remaining <= 0;
  const totalSeconds = Math.floor(Math.max(0, remaining) / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    ended,
  };
}

export function shouldShowLive(liveUrl: string | null | undefined): liveUrl is string {
  return typeof liveUrl === "string" && liveUrl.trim().length > 0;
}

export function statusLabel(status: EventStatus): string {
  if (status === "open") return "Abierto";
  if (status === "closed") return "Cerrado";
  return "Próximo";
}
