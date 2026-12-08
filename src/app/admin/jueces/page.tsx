import Link from "next/link";

import { requireRole } from "@/lib/auth/guards";
import { getCurrentEvent } from "@/lib/events/service";
import { listJudgesForEvent } from "@/lib/judging/service";
import { listInvitations } from "@/lib/invitations/service";
import { noindex } from "@/lib/seo/metadata";
import { CopyLinkButton } from "./copy-link";
import { InviteForm } from "./invite-form";

export const metadata = { title: "Jueces · Admin", robots: noindex };
export const instant = false;

export default async function AdminJudgesPage() {
  await requireRole("admin");
  const event = await getCurrentEvent();
  const invitations = await listInvitations();
  const judges = event ? await listJudgesForEvent(event.id) : [];

  return (
    <div className="wrap">
      <p className="kicker">
        <Link href="/admin">Panel de admin</Link>
      </p>
      <h1 className="page-title">Jueces e invitaciones</h1>
      <p className="lead">
        Invitá jueces y admins. Cada link vence en 7 días y se puede mandar por
        WhatsApp mientras el dominio no esté conectado.
      </p>

      <div className="split split-main">
        <InviteForm />

        <section className="card">
          <h2>Jueces del evento</h2>
          {judges.length === 0 ? (
            <p className="hint">Todavía no hay jueces.</p>
          ) : (
            <div className="list">
              {judges.map((judge) => (
                <div className="member" key={judge.id}>
                  <div className="who">
                    <strong>{judge.name}</strong>
                    <span>{judge.email}</span>
                  </div>
                  <span
                    className={`badge ${judge.assigned ? "badge-ok" : "badge-draft"}`}
                  >
                    {judge.assigned ? "Asignado" : "Sin asignar"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <h2 style={{ marginTop: "2.5rem" }}>Invitaciones</h2>
      {invitations.length === 0 ? (
        <p className="hint">Todavía no enviaste invitaciones.</p>
      ) : (
        <div className="table-wrap">
          <table className="deliverable-table">
            <thead>
              <tr>
                <th>Correo</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Vence</th>
                <th>Link</th>
              </tr>
            </thead>
            <tbody>
              {invitations.map((invitation) => (
                <tr key={invitation.id}>
                  <td>{invitation.email}</td>
                  <td>{invitation.role === "judge" ? "Juez" : "Admin"}</td>
                  <td>
                    <span
                      className={`badge ${
                        invitation.status === "pending"
                          ? "badge-ok"
                          : invitation.status === "expired"
                            ? "badge-closed"
                            : "badge-draft"
                      }`}
                    >
                      {invitation.status === "pending"
                        ? "Pendiente"
                        : invitation.status === "expired"
                          ? "Vencida"
                          : "Aceptada"}
                    </span>
                  </td>
                  <td>
                    {invitation.expiresAt.toLocaleDateString("es-CR", {
                      timeZone: "America/Costa_Rica",
                    })}
                  </td>
                  <td>
                    {invitation.status === "pending" ? (
                      <CopyLinkButton url={invitation.url} />
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
