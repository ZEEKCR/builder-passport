import { eq, ne, sql } from "drizzle-orm";

import { db } from "@/lib/db";
import { events, type Event } from "@/lib/db/schema";

/**
 * Evento activo. Hoy solo existe uno, pero el modelo es por evento.
 */
export async function getCurrentEvent(): Promise<Event | null> {
  const open = await db
    .select()
    .from(events)
    .where(ne(events.status, "closed"))
    .orderBy(sql`${events.submissionsCloseAt} DESC NULLS LAST`)
    .limit(1);

  if (open[0]) return open[0];

  const any = await db
    .select()
    .from(events)
    .orderBy(sql`${events.submissionsCloseAt} DESC NULLS LAST`)
    .limit(1);

  return any[0] ?? null;
}

export async function getEventById(eventId: string): Promise<Event | null> {
  const rows = await db
    .select()
    .from(events)
    .where(eq(events.id, eventId))
    .limit(1);
  return rows[0] ?? null;
}

/**
 * Un evento está abierto si su estado es `open` y todavía no llega la hora de
 * cierre. Mientras `submissionsCloseAt` sea null (fecha por confirmar con
 * ZEEK), no hay cierre. La comparación usa la hora del servidor.
 */
export function eventIsOpen(event: Event, now: Date = new Date()): boolean {
  return event.status === "open" && !isEventClosed(event, now);
}

/**
 * Un evento está cerrado si el evento tiene estado `closed` o si ya pasó
 * `submissions_close_at` (hora del servidor). `upcoming` no está cerrado.
 * Es la regla única de cierre: la usan proyectos, galería y equipos (#12, vía eventIsOpen).
 */
export function isEventClosed(event: Event, now: Date = new Date()): boolean {
  return event.status === "closed" || isPastClose(event, now);
}

export function isPastClose(event: Event, now: Date = new Date()): boolean {
  if (!event.submissionsCloseAt) return false;
  return now.getTime() >= event.submissionsCloseAt.getTime();
}
