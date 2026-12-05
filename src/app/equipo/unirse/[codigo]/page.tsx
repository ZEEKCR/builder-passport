import Link from "next/link";
import { notFound } from "next/navigation";

import { JoinLinkForm } from "@/components/forms/team-forms";
import { Alert } from "@/components/ui";
import { requireRole } from "@/lib/auth/guards";
import { noindex } from "@/lib/seo/metadata";
import { getTeamByInviteCode } from "@/lib/teams/service";
import { safeDecodeSegment } from "@/lib/validation";

export const metadata = { title: "Unirse al equipo", robots: noindex };
export const instant = false;

export default async function Page({
  params,
}: {
  params: Promise<{ codigo: string }>;
}) {
  const { codigo } = await params;
  const decoded = safeDecodeSegment(codigo);
  if (!decoded) notFound();
  await requireRole("participant");
  const found = await getTeamByInviteCode(decoded);

  return (
    <div className="page">
      <div className="page-narrow">
        <p className="kicker">/equipo/unirse/{decoded}</p>
        {found ? (
          <>
            <h1 className="page-title">Unite a este equipo</h1>
            <p className="lead">
              Si el equipo tiene cupo y las entregas siguen abiertas, podés
              unirte. Una persona solo puede estar en un equipo por evento.
            </p>
            <div className="card">
              <p className="list-title">{found.team.name}</p>
              <p className="list-sub">
                {found.team.description || "Sin descripción."}
              </p>
              <p className="kicker">Lead: {found.leadName ?? "Sin lead"}</p>
            </div>
            <JoinLinkForm code={decoded} />
          </>
        ) : (
          <>
            <h1 className="page-title">No encontramos ese código</h1>
            <Alert
              tone="error"
              title="Ese código no corresponde a un equipo."
            />
            <Link className="btn btn-secondary" href="/equipo">
              Volver a mi equipo
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
