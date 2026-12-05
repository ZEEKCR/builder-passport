import Link from "next/link";
import { redirect } from "next/navigation";

import { getSession } from "@/lib/auth/guards";
import { RegisterForm } from "./register-form";

export const metadata = { title: "Crear cuenta" };
export const instant = false;

export default async function RegisterPage() {
  const session = await getSession();
  if (session) redirect("/perfil");

  return (
    <div className="page-narrow">
      <p className="kicker">Builder Passport</p>
      <h1 className="page-title">Creá tu perfil</h1>
      <p className="lead">
        Con una cuenta podés unirte a un equipo y entregar un proyecto en el
        Builder Challenge IID 2026.
      </p>

      <RegisterForm />

      <p className="hint" style={{ marginTop: "1.25rem" }}>
        ¿Ya tenés cuenta? <Link href="/login">Iniciá sesión</Link>.
      </p>
    </div>
  );
}
