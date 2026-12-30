import Link from "next/link";

import { LoginForm } from "@/components/forms/auth-forms";
import { env } from "@/lib/env";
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
    invitacion?: string;
  }>;
}) {
  const params = await searchParams;
  const nextPath = params.next ? safeNextPath(params.next) : "/perfil";
  return (
    <div className="page">
      <div className="page-narrow">
        <h1 className="page-title">Iniciá sesión</h1>
        <p className="lead">Entrá con el correo que usaste al registrarte.</p>
        {params.restablecida ? (
          <p className="hint" role="status">
            Contraseña actualizada. Ya podés entrar.
          </p>
        ) : null}
        {params.invitacion ? (
          <p className="hint" role="status">
            Invitación aceptada. Entrá con tu correo y contraseña.
          </p>
        ) : null}
        {params.error === "google" ? (
          <p className="error-text" role="alert">
            No pudimos entrar con Google. Probá con correo y contraseña.
          </p>
        ) : null}
        <LoginForm
          nextPath={nextPath}
          googleEnabled={Boolean(
            env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET,
          )}
        />
        <p className="hint" style={{ marginTop: "1.25rem" }}>
          ¿No tenés cuenta? <Link href="/registro">Creá tu perfil</Link>.
        </p>
      </div>
    </div>
  );
}
