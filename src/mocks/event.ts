/**
 * Fechas del prototipo de diseño (`design/prototipo-ui/`).
 * TODO(backend): leer `events` (name, slug, starts_at, submissions_close_at, status, live_url).
 * El plan pide no dejar estas fechas fijas cuando la tabla exista.
 * Costa Rica no usa horario de verano: el cierre 11 dic 2026 23:59:59 es 12 dic 05:59:59 UTC.
 */
export const mockEvent = {
  name: "Builder Challenge IID 2026",
  slug: "builder-challenge-iid-2026",
  startsAt: "2026-12-02T06:00:00.000Z",
  submissionsCloseAt: "2026-12-12T05:59:59.000Z",
  demoDayLabel: "12 de diciembre de 2026",
  startLabel: "2 de diciembre de 2026",
  closeLabel: "11 de diciembre, 23:59",
  /** Vacío a propósito: si `events.live_url` no tiene valor, el link del live no se muestra. */
  liveUrl: null as string | null,
};
