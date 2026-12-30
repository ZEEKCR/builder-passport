export type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
};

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

export function shouldShowLive(
  liveUrl: string | null | undefined,
): liveUrl is string {
  return typeof liveUrl === "string" && liveUrl.trim().length > 0;
}
