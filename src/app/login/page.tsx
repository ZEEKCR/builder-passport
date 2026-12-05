import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { googleSignInAction } from "@/app/actions/auth";
import { GoogleIcon } from "@/components/google-icon";
import { getSession } from "@/lib/auth/guards";
import { env } from "@/lib/env";
import { LoginForm } from "./login-form";

export const metadata = {
  title: "Ingresar",
  description:
    "Ingresá a tu Builder Passport con el correo y la contraseña de tu cuenta de ZEEK.",
  alternates: { canonical: "/login" },
};
export const instant = false;

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const session = await getSession();
  if (session) redirect("/perfil");

  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : undefined;
  const reset = params.restablecida === "1";
  const googleError = params.error === "google";
  const googleEnabled = Boolean(
    env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET,
  );

  return (
    <div className="login-page">
      <aside className="login-art" aria-hidden="true">
        <div className="login-art-brand">
          <Image
            className="login-art-logo"
            src="/brand/logo-horizontal-ink.svg"
            alt=""
            width={300}
            height={114}
            unoptimized
            priority
          />
          <p>The future is built together.</p>
        </div>
        <p className="login-art-footer">
          Builder Challenge IID 2026 · Costa Rica
        </p>
      </aside>

      <div className="login-panel">
        <div
          className="login-card"
          style={{
            backdropFilter: "blur(22px) saturate(140%)",
            WebkitBackdropFilter: "blur(22px) saturate(140%)",
          }}
        >
          <div className="login-logo">
            <Image
              className="logo-light"
              src="/brand/logo-horizontal-ink.svg"
              alt="ZEEK"
              width={148}
              height={56}
              unoptimized
              priority
            />
            <Image
              className="logo-dark"
              src="/brand/logo-horizontal-verde.svg"
              alt=""
              width={148}
              height={56}
              unoptimized
            />
          </div>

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

          {googleError ? (
            <div className="alert alert-error" role="alert">
              <strong>No pudimos iniciar con Google</strong>
              Probá de nuevo en unos segundos.
            </div>
          ) : null}

          <LoginForm next={next} />

          <div className="login-divider" aria-hidden="true">
            <span>o</span>
          </div>

          {googleEnabled ? (
            <form action={googleSignInAction}>
              <button type="submit" className="btn login-google">
                <GoogleIcon />
                Continuar con Google
              </button>
            </form>
          ) : (
            <button
              type="button"
              className="btn login-google"
              disabled
              title="Google Auth se habilita cuando ZEEK configure las credenciales."
            >
              <GoogleIcon />
              Continuar con Google
            </button>
          )}

          <p className="hint login-links">
            <Link href="/recuperar">Olvidé mi contraseña</Link>
            <br />
            ¿Todavía no tenés cuenta?{" "}
            <Link href="/registro">Creá tu perfil</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
