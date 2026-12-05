import Link from "next/link";

import { RegisterForm } from "@/components/forms/auth-forms";

export const metadata = { title: "Registro" };
export const instant = false;

export default function Page() {
  return (
    <div className="page">
      <div className="page-narrow">
        <h1 className="page-title">Creá tu perfil</h1>
        <p className="lead">
          Con una cuenta podés unirte a un equipo y entregar un proyecto en el
          Builder Challenge.
        </p>
        <RegisterForm />
        <p className="hint" style={{ marginTop: "1.25rem" }}>
          ¿Ya tenés cuenta? <Link href="/login">Iniciá sesión</Link>.
        </p>
      </div>
    </div>
  );
}
