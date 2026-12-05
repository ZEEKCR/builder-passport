import Link from "next/link";

import { RecoveryForm } from "./recovery-form";
import { noindex } from "@/lib/seo/metadata";

export const metadata = { title: "Recuperar contraseña", robots: noindex };
export const instant = false;

export default function RecoverPage() {
  return (
    <div className="page-narrow">
      <p className="kicker">Builder Passport</p>
      <h1 className="page-title">Recuperá tu contraseña</h1>
      <p className="lead">
        Escribí el correo de tu cuenta y te mandamos un link para crear una
        contraseña nueva.
      </p>

      <RecoveryForm />

      <p className="hint" style={{ marginTop: "1.25rem" }}>
        <Link href="/login">Volver a iniciar sesión</Link>
      </p>
    </div>
  );
}
