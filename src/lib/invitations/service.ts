import { hashPassword } from "better-auth/crypto";
import { and, desc, eq, isNull, sql } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/lib/db";
import { isUniqueViolation } from "@/lib/db/errors";
import {
  accounts,
  consents,
  invitations,
  judgeAssignments,
  profiles,
  teamMembers,
  teams,
  users,
  type Invitation,
  type InvitationRole,
} from "@/lib/db/schema";
import { getCurrentEvent } from "@/lib/events/service";
import { uniqueUsername } from "@/lib/profiles/service";
import {
  generateInvitationToken,
  invitationExpiresAt,
  isInvitationExpired,
} from "./token";

export class InvitationError extends Error {
  constructor(
    public code:
      "not_found" | "expired" | "accepted" | "in_team" | "invalid_input",
    message: string,
    public fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.name = "InvitationError";
  }
}

export type InvitationStatus = "pending" | "accepted" | "expired";

export type InvitationView = Invitation & {
  status: InvitationStatus;
  url: string;
};

const inviteSchema = z.object({
  email: z.email("Escribí un correo válido."),
  role: z.enum(["judge", "admin"]),
});

export async function createInvitation(
  createdBy: string,
  input: { email: string; role: string },
): Promise<InvitationView> {
  const parsed = inviteSchema.safeParse({
    email: input.email.trim().toLowerCase(),
    role: input.role,
  });
  if (!parsed.success) {
    throw new InvitationError(
      "invalid_input",
      parsed.error.issues[0]?.message ?? "Revisá los datos.",
    );
  }

  const token = generateInvitationToken();
  const expiresAt = invitationExpiresAt();

  try {
    const [invitation] = await db
      .insert(invitations)
      .values({
        email: parsed.data.email,
        role: parsed.data.role,
        token,
        expiresAt,
        createdBy,
      })
      .returning();
    return { ...invitation, status: "pending", url: invitationUrl(token) };
  } catch (error) {
    if (isUniqueViolation(error, "invitations_token_unique")) {
      throw new InvitationError(
        "invalid_input",
        "No pudimos generar el token. Intentá de nuevo.",
      );
    }
    throw error;
  }
}

export function invitationUrl(token: string): string {
  return `${process.env.APP_URL ?? "http://localhost:3000"}/invitacion/${token}`;
}

export function invitationStatus(invitation: Invitation): InvitationStatus {
  if (invitation.acceptedAt) return "accepted";
  return isInvitationExpired(invitation) ? "expired" : "pending";
}

export async function listInvitations(): Promise<InvitationView[]> {
  const rows = await db
    .select()
    .from(invitations)
    .orderBy(desc(invitations.expiresAt));
  return rows.map((invitation) => ({
    ...invitation,
    status: invitationStatus(invitation),
    url: invitationUrl(invitation.token),
  }));
}

export async function getInvitation(token: string): Promise<{
  invitation: Invitation;
  existingUser: boolean;
  status: InvitationStatus;
} | null> {
  const rows = await db
    .select()
    .from(invitations)
    .where(eq(invitations.token, token))
    .limit(1);
  const invitation = rows[0];
  if (!invitation) return null;

  const [user] = await db
    .select({ id: users.id })
    .from(users)
    .where(sql`lower(${users.email}) = ${invitation.email}`)
    .limit(1);

  return {
    invitation,
    existingUser: Boolean(user),
    status: invitationStatus(invitation),
  };
}

export type AcceptInvitationInput = {
  name?: string;
  password?: string;
};

export async function acceptInvitation(
  token: string,
  input: AcceptInvitationInput,
): Promise<{ email: string; role: InvitationRole }> {
  const found = await getInvitation(token);
  if (!found) {
    throw new InvitationError("not_found", "La invitación no existe.");
  }
  if (found.status === "accepted") {
    throw new InvitationError("accepted", "Esta invitación ya se usó.");
  }
  if (found.status === "expired") {
    throw new InvitationError("expired", "Esta invitación venció.");
  }

  const invitation = found.invitation;
  const event = await getCurrentEvent();

  const [existing] = await db
    .select({ id: users.id, role: users.role, name: users.name })
    .from(users)
    .where(sql`lower(${users.email}) = ${invitation.email}`)
    .limit(1);

  if (existing) {
    if (event) {
      const [membership] = await db
        .select({ teamName: teams.name })
        .from(teamMembers)
        .innerJoin(teams, eq(teams.id, teamMembers.teamId))
        .where(
          and(
            eq(teamMembers.userId, existing.id),
            eq(teams.eventId, event.id),
            isNull(teams.archivedAt),
          ),
        )
        .limit(1);
      if (membership) {
        throw new InvitationError(
          "in_team",
          `Esa cuenta está en el equipo "${membership.teamName}". Un admin debe sacarla antes de aceptar la invitación.`,
        );
      }
    }

    await db
      .update(users)
      .set({
        role:
          existing.role === "admin" && invitation.role === "judge"
            ? "admin"
            : invitation.role,
        updatedAt: new Date(),
      })
      .where(eq(users.id, existing.id));

    if (invitation.role === "judge" && event) {
      await db
        .insert(judgeAssignments)
        .values({ eventId: event.id, userId: existing.id })
        .onConflictDoNothing();
    }
  } else {
    const name = input.name?.trim() ?? "";
    const password = input.password ?? "";
    const errors: Record<string, string> = {};
    if (name.length < 2) errors.name = "Escribí tu nombre.";
    if (password.length < 8) {
      errors.password = "La contraseña debe tener al menos 8 caracteres.";
    }
    if (Object.keys(errors).length > 0) {
      throw new InvitationError(
        "invalid_input",
        "Revisá los campos marcados.",
        errors,
      );
    }

    const userId = crypto.randomUUID();
    const username = await uniqueUsername(undefined, name, invitation.email);
    const passwordHash = await hashPassword(password);

    await db.transaction(async (tx) => {
      await tx.insert(users).values({
        id: userId,
        name,
        email: invitation.email,
        emailVerified: true,
        role: invitation.role,
      });
      await tx.insert(accounts).values({
        id: crypto.randomUUID(),
        accountId: userId,
        providerId: "credential",
        userId,
        password: passwordHash,
      });
      await tx.insert(profiles).values({ userId, username });
      await tx.insert(consents).values({
        userId,
        type: "share_with_sponsors",
        accepted: false,
      });
      if (invitation.role === "judge" && event) {
        await tx
          .insert(judgeAssignments)
          .values({ eventId: event.id, userId })
          .onConflictDoNothing();
      }
    });
  }

  await db
    .update(invitations)
    .set({ acceptedAt: new Date() })
    .where(eq(invitations.id, invitation.id));

  return { email: invitation.email, role: invitation.role };
}
