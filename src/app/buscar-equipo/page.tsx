import { PeopleFilter } from "@/app/buscar-equipo/people-filter";
import { noindex } from "@/lib/seo/metadata";
import { requireRole } from "@/lib/auth/guards";
import { getCurrentEvent } from "@/lib/events/service";
import { listLookingForTeam } from "@/lib/teams/service";

export const metadata = { title: "Buscar equipo", robots: noindex };
export const instant = false;

export default async function Page() {
  await requireRole("participant", "admin");
  const event = await getCurrentEvent();
  const people = event ? await listLookingForTeam(event.id) : [];

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">{event?.name ?? "Builder Challenge IID 2026"}</p>
        <h1 className="page-title">Personas que buscan equipo</h1>
        <p className="lead">
          Acá se listan quienes activaron «busco equipo» en su perfil. Se puede
          filtrar por habilidad. Los perfiles no muestran correo.
        </p>
        <PeopleFilter people={people} />
      </div>
    </div>
  );
}
