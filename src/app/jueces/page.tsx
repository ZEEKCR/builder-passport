import { requireRole } from "@/lib/auth/guards";
import { noindex } from "@/lib/seo/metadata";

export const metadata = { title: "Jueces", robots: noindex };
export const instant = false;

export default async function JudgePage() {
  await requireRole("judge");

  return (
    <div className="wrap">
      <p className="kicker">Jueces</p>
      <h1 className="page-title">Proyectos para calificar</h1>
      <p className="lead">
        Cuando empiecen las entregas vas a ver acá los proyectos enviados del
        evento que tengas asignado.
      </p>

      <div className="card">
        <p className="list-title">Todavía no hay proyectos para calificar</p>
        <p className="list-sub">
          Esta vista se completa con la lógica de jueces y calificación (#27 y
          #28).
        </p>
      </div>
    </div>
  );
}
