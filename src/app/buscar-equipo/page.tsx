import Link from "next/link";

import { requireRole } from "@/lib/auth/guards";
import { getCurrentEvent } from "@/lib/events/service";
import { listLookingForTeam } from "@/lib/teams/service";

export const metadata = { title: "Buscar equipo" };
export const instant = false;

export default async function LookingForTeamPage() {
  await requireRole("participant", "admin");
  const event = await getCurrentEvent();
  const people = event ? await listLookingForTeam(event.id) : [];

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <header>
        <p className="text-muted font-mono text-xs tracking-[0.2em] uppercase">
          Personas
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          Buscan equipo
        </h1>
        <p className="text-muted mt-2 text-sm">
          Participantes con “busco equipo” activado que todavía no están en un
          equipo {event ? `de ${event.name}` : ""}.
        </p>
      </header>

      {people.length === 0 ? (
        <p className="border-border bg-surface text-muted rounded-xl border px-4 py-6 text-sm">
          Todavía no hay personas buscando equipo. Activá la opción desde{" "}
          <Link href="/perfil" className="underline">
            tu perfil
          </Link>{" "}
          o volvé más tarde.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {people.map((person) => (
            <li
              key={person.userId}
              className="border-border bg-surface rounded-xl border p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <Link
                  href={`/u/${person.username}`}
                  className="text-zeek-violet font-semibold underline"
                >
                  {person.name}
                </Link>
                <span className="text-muted font-mono text-xs">
                  @{person.username}
                </span>
              </div>
              {person.city || person.organization ? (
                <p className="text-muted mt-1 text-sm">
                  {[person.city, person.organization]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              ) : null}
              {person.skills.length > 0 ? (
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {person.skills.map((skill) => (
                    <li
                      key={skill}
                      className="border-border rounded-full border px-2 py-0.5 text-xs"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
