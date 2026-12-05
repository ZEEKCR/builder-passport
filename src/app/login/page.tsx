import Link from "next/link";

import { LoginForm } from "@/components/forms/auth-forms";
import { safeNextPath } from "@/lib/validation";

export const metadata = { title: "Iniciar sesión" };
export const instant = false;

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    next?: string;
    error?: string;
    restablecida?: string;
  }>;
}) {
  const params = await searchParams;
  const nextPath = params.next ? safeNextPath(params.next) : "/perfil";
  return (
    <div className="page">
      <div className="page-narrow">
        <h1 className="page-title">Iniciá sesión</h1>
        <p className="lead">
          Entrá con el correo y la contraseña de tu cuenta.
        </p>
        {params.restablecida ? (
          <p className="hint" role="status">
            Contraseña actualizada. Ya podés entrar.
          </p>
        ) : null}
        {params.error === "google" ? (
          <p className="error-text" role="alert">
            No pudimos entrar con Google. Probá con correo y contraseña.
          </p>
        ) : null}
        <LoginForm nextPath={nextPath} />
        <p className="hint" style={{ marginTop: "1.25rem" }}>
          ¿No tenés cuenta? <Link href="/registro">Creá tu perfil</Link>.
        </p>
      </div>
    </div>
  );
}
