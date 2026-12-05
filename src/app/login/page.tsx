import Link from "next/link";
import { redirect } from "next/navigation";

import { getSession } from "@/lib/auth/guards";
import { LoginForm } from "./login-form";

export const metadata = { title: "Ingresar" };
export const instant = false;

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const session = await getSession();
  if (session) redirect("/perfil");

  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : undefined;
  const reset = params.restablecida === "1";

  return (
    <div className="page-narrow">
      <p className="kicker">Builder Passport</p>
      <h1 className="page-title">Iniciá sesión</h1>
      <p className="lead">
        Entrá con el correo y la contraseña de tu Builder Passport.
      </p>

      {reset ? (
        <div className="alert alert-ok" role="status">
          <strong>Contraseña actualizada</strong>
          Ya podés ingresar con tu contraseña nueva.
        </div>
      ) : null}

      <LoginForm next={next} />

      <p className="hint" style={{ marginTop: "1.25rem" }}>
        <Link href="/recuperar">Olvidé mi contraseña</Link>
        <br />
        ¿Todavía no tenés cuenta? <Link href="/registro">Creá tu perfil</Link>.
      </p>
    </div>
  );
}
