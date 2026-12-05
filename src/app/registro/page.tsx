import Link from "next/link";
import { redirect } from "next/navigation";

import { getSession } from "@/lib/auth/guards";
import { getProfile } from "@/lib/profiles/service";
import { RegisterWizard } from "./register-wizard";

export const metadata = {
  title: "Crear cuenta",
  description:
    "Creá tu perfil en Builder Passport para participar en el Builder Challenge IID 2026 de ZEEK.",
  alternates: { canonical: "/registro" },
};
export const instant = false;

export default async function RegisterPage() {
  const session = await getSession();
  let oauth = false;

  if (session) {
    const profile = await getProfile(session.user.id);
    if (profile) redirect("/perfil");
    oauth = true;
  }

  return (
    <div className="wrap onboarding-page">
      <p className="kicker">Builder Passport</p>
      <h1 className="page-title">Creá tu Builder Passport</h1>
      <p className="lead">
        {oauth
          ? "Tu cuenta de Google ya está conectada. Completá tu perfil, tu nivel y tu stack."
          : "Cinco pasos para armar tu perfil, tu nivel y tu stack. Al final queda listo para el Builder Challenge IID 2026."}
      </p>

      <RegisterWizard
        initialName={session?.user.name ?? ""}
        initialEmail={session?.user.email ?? ""}
        oauth={oauth}
      />

      {!oauth ? (
        <p className="hint" style={{ marginTop: "1.5rem" }}>
          ¿Ya tenés cuenta? <Link href="/login">Iniciá sesión</Link>.
        </p>
      ) : null}
    </div>
  );
}
