import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { getParticipant } from "@/lib/admin/service";
import { requireRole } from "@/lib/auth/guards";
import { getCurrentEvent } from "@/lib/events/service";
import { noindex } from "@/lib/seo/metadata";
import { safeDecodeSegment } from "@/lib/validation";
import { ParticipantForm, ResetLinkPanel } from "./participant-forms";

export const metadata = { title: "Participante · Admin", robots: noindex };
export const instant = false;

export default async function ParticipantPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  await requireRole("admin");

  const { id } = await params;
  const decoded = safeDecodeSegment(id);
  if (!decoded) notFound();

  const event = await getCurrentEvent();
  const person = await getParticipant(event?.id ?? null, decoded);
  if (!person) notFound();

  const joined = person.createdAt.toLocaleDateString("es-CR", {
    dateStyle: "long",
    timeZone: "America/Costa_Rica",
  });

  return (
    <div className="wrap">
      <p className="kicker">
        <Link href="/admin/participantes">← Participantes</Link>
      </p>
      <h1 className="page-title">{person.name}</h1>
      <div className="meta-row">
        <span>{person.teamName ?? "Sin equipo"}</span>
        <span
          className={person.consent ? "badge badge-ok" : "badge badge-draft"}
        >
          {person.consent ? "Con consentimiento" : "Sin consentimiento"}
        </span>
        <span>Registro: {joined}</span>
        {person.username ? (
          <Link href={`/u/${person.username}`}>Ver perfil público</Link>
        ) : null}
      </div>

      <div className="split split-main">
        {/* Cada card va en su propio div: `.card + .card` agrega margen arriba. */}
        <div>
          <section className="card" aria-labelledby="datos-basicos">
            <h2 className="list-title section-heading" id="datos-basicos">
              Datos básicos
            </h2>
            <ParticipantForm
              values={{
                userId: person.id,
                name: person.name,
                email: person.email,
                username: person.username ?? "",
                city: person.city ?? "",
                organization: person.organization ?? "",
              }}
            />
          </section>
        </div>
        <div>
          <section className="card" aria-labelledby="recuperar-clave">
            <h2 className="list-title section-heading" id="recuperar-clave">
              Recuperar contraseña
            </h2>
            <ResetLinkPanel userId={person.id} />
          </section>
        </div>
      </div>
    </div>
  );
}
