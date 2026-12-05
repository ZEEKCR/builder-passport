import Link from "next/link";

import { requireRole } from "@/lib/auth/guards";
import { getCurrentEvent } from "@/lib/events/service";
import { noindex } from "@/lib/seo/metadata";
import { listLookingForTeam } from "@/lib/teams/service";
import { PeopleList } from "./people-list";

export const metadata = { title: "Buscar equipo", robots: noindex };
export const instant = false;

export default async function LookingForTeamPage() {
  await requireRole("participant", "admin");
  const event = await getCurrentEvent();
  const people = event ? await listLookingForTeam(event.id) : [];

  return (
    <div className="wrap">
      <p className="kicker">{event?.name ?? "Builder Challenge IID 2026"}</p>
      <h1 className="page-title">Personas que buscan equipo</h1>
      <p className="lead">
        Acá se listan quienes activaron “busco equipo” en su perfil y todavía no
        están en un equipo. Se puede filtrar por habilidad. Los perfiles no
        muestran correo.
      </p>

      {people.length === 0 ? (
        <p className="card">
          Todavía no hay personas buscando equipo. Activá la opción desde{" "}
          <Link href="/perfil">tu perfil</Link> o volvé más tarde.
        </p>
      ) : (
        <PeopleList people={people} />
      )}
    </div>
  );
}
