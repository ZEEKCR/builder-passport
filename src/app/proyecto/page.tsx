import Link from "next/link";

import { Alert } from "@/components/ui";
import { requireRole } from "@/lib/auth/guards";
import { getTeamOverview } from "@/lib/teams/service";

export const metadata = { title: "Mi proyecto" };
export const instant = false;

export default async function Page() {
  const session = await requireRole("participant");
  const overview = await getTeamOverview(session.user.id);

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">Mi proyecto</p>
        <h1 className="page-title">Mi proyecto</h1>
        <Alert
          tone="info"
          title="La entrega del proyecto todavía no está disponible."
        >
          <p>
            Cuando se active vas a poder guardar el borrador y enviarlo desde
            esta página. Mientras tanto, formá tu equipo: para entregar hacen
            falta entre 3 y 6 personas.
          </p>
        </Alert>
        <div className="btn-row">
          <Link className="btn btn-primary" href="/equipo">
            {overview ? "Ver mi equipo" : "Formar o unirme a un equipo"}
          </Link>
          <Link className="btn btn-secondary" href="/#entrega">
            Ver los requisitos de entrega
          </Link>
        </div>
      </div>
    </div>
  );
}
