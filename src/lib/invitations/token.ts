/**
 * Token y vencimiento de las invitaciones de jueces y admins (docs/PLAN.md:
 * "Vence a los 7 días"). La creación y aceptación de invitaciones vive en
 * #32; aquí solo están las reglas del token para que todos usen las mismas.
 */

export const INVITATION_TTL_DAYS = 7;

const DAY_MS = 24 * 60 * 60 * 1000;

/** 32 bytes aleatorios en base64url: 43 caracteres, seguros para la URL. */
export function generateInvitationToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Buffer.from(bytes).toString("base64url");
}

/** Fecha de vencimiento: 7 días después de `from` (por defecto, ahora). */
export function invitationExpiresAt(from: Date = new Date()): Date {
  return new Date(from.getTime() + INVITATION_TTL_DAYS * DAY_MS);
}

/** Vencida si ya llegó `expires_at`. Se compara con la hora del servidor. */
export function isInvitationExpired(
  invitation: { expiresAt: Date },
  now: Date = new Date(),
): boolean {
  return invitation.expiresAt.getTime() <= now.getTime();
}
