import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { requireRole } from "@/lib/auth/guards";
import { eventIsOpen } from "@/lib/events/service";
import { noindex } from "@/lib/seo/metadata";
import { getTeamByInviteCode, getTeamOverview } from "@/lib/teams/service";
import { JoinFromLinkForm } from "./join-form";

export const metadata = { title: "Unirme a un equipo", robots: noindex };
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

  const { team, event, leadName } = found;
  const open = eventIsOpen(event) && !team.archivedAt;

  return (
    <div className="page-narrow">
      <p className="kicker">/equipo/unirse/{team.inviteCode}</p>
      <h1 className="page-title">Unite a este equipo</h1>
      <p className="lead">
        Si el equipo tiene cupo (menos de 6 personas) y todavía no cerraron las
        entregas, podés unirte. Una persona solo puede estar en un equipo por
        evento.
      </p>

      <div className="card">
        <p className="list-title">{team.name}</p>
        {team.description ? (
          <p className="list-sub">{team.description}</p>
        ) : (
          <p className="list-sub placeholder-text">
            La descripción del equipo aparece acá.
          </p>
        )}
        <p className="kicker">{leadName ? `Lead: ${leadName}` : event.name}</p>
      </div>

      {open ? (
        <JoinFromLinkForm code={team.inviteCode} />
      ) : (
        <div className="alert alert-info" style={{ marginTop: "1.25rem" }}>
          <strong>Este equipo ya no está recibiendo miembros.</strong>
          Las entregas cerraron o el equipo fue archivado.
        </div>
      )}

      <p style={{ marginTop: "1rem" }}>
        <Link className="btn btn-ghost" href="/equipo">
          Cancelar
        </Link>
      </p>
    </div>
  );
}
