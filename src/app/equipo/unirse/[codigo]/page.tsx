import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { requireRole } from "@/lib/auth/guards";
import { eventIsOpen } from "@/lib/events/service";
import { getTeamByInviteCode, getTeamOverview } from "@/lib/teams/service";
import { JoinFromLinkForm } from "./join-form";

export const metadata = { title: "Unirme a un equipo" };
export const instant = false;

export default async function JoinTeamPage({
  params,
}: PageProps<"/equipo/unirse/[codigo]">) {
  const { user } = await requireRole("participant");
  const overview = await getTeamOverview(user.id);
  if (overview) redirect("/equipo");

  const { codigo } = await params;
  const found = await getTeamByInviteCode(codigo);
  if (!found) notFound();

  const { team, event } = found;
  const open = eventIsOpen(event) && !team.archivedAt;

  return (
    <div className="mx-auto max-w-lg">
      <p className="text-muted font-mono text-xs tracking-[0.2em] uppercase">
        Invitación
      </p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">
        {team.name}
      </h1>
      {team.description ? (
        <p className="text-muted mt-2 text-sm">{team.description}</p>
      ) : null}
      <p className="text-muted mt-2 text-sm">{event.name}</p>

      {open ? (
        <JoinFromLinkForm code={team.inviteCode} />
      ) : (
        <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Este equipo ya no está recibiendo miembros.
        </p>
      )}

      <Link
        href="/equipo"
        className="text-zeek-violet mt-6 inline-block text-sm font-semibold underline"
      >
        Volver a mi equipo
      </Link>
    </div>
  );
}
