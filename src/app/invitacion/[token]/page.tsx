import Link from "next/link";
import { connection } from "next/server";

import { getInvitation } from "@/lib/invitations/service";
import { noindex } from "@/lib/seo/metadata";
import { AcceptInvitationForm } from "./accept-form";

export const metadata = { title: "Invitación", robots: noindex };
export const instant = false;

export default async function InvitationPage({
  params,
}: PageProps<"/invitacion/[token]">) {
  await connection();
  const { token } = await params;
  const found = await getInvitation(token);

  if (!found || found.status !== "pending") {
    return (
      <div className="page-narrow">
        <p className="kicker">Builder Passport</p>
        <h1 className="page-title">Invitación no disponible</h1>
        <p className="lead">
          {!found
            ? "El link no existe."
            : found.status === "accepted"
              ? "Este link ya se usó."
              : "Este link venció."}
        </p>
        <Link className="btn btn-secondary" href="/login">
          Ir a iniciar sesión
        </Link>
      </div>
    );
  }

  return (
    <div className="page-narrow">
      <p className="kicker">
        Invitación como {found.invitation.role === "judge" ? "juez" : "admin"}
      </p>
      <h1 className="page-title">Te invitaron a Builder Passport</h1>
      <p className="lead">
        {found.existingUser
          ? "Ya tenés una cuenta con este correo. Aceptá la invitación y después iniciá sesión."
          : "Creá tu contraseña para activar tu cuenta."}
      </p>
      <p className="hint">{found.invitation.email}</p>

      <AcceptInvitationForm token={token} existingUser={found.existingUser} />
    </div>
  );
}
