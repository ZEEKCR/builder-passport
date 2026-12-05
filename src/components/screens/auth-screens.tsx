"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useDemo } from "@/components/demo-provider";
import { Alert, ErrorText, fieldErrorProps } from "@/components/ui";
import { safeNextPath, validateRecover, validateReset } from "@/lib/validation";

export function RegistroScreen() {
  const demo = useDemo();
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <div className="page">
      <div className="page-narrow">
        <h1 className="page-title">Creá tu perfil</h1>
        <p className="lead">
          Con una cuenta podés unirte a un equipo y entregar un proyecto en el Builder Challenge IID
          2026.
        </p>
        {errors.form ? <Alert tone="error" title={errors.form} /> : null}
        <form
          method="post"
          action="#"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const nextErrors = demo.register({
              name: String(data.get("name") ?? ""),
              email: String(data.get("email") ?? ""),
              password: String(data.get("password") ?? ""),
              consent: data.get("consent") === "on",
            });
            setErrors(nextErrors);
            if (Object.keys(nextErrors).length === 0) router.push("/perfil");
          }}
        >
          <div className={`field${errors.name ? " has-error" : ""}`}>
            <label htmlFor="reg-nombre">Nombre</label>
            <input
              id="reg-nombre"
              name="name"
              type="text"
              autoComplete="name"
              required
              {...fieldErrorProps("reg-nombre-error", errors.name)}
            />
            <ErrorText id="reg-nombre-error">{errors.name}</ErrorText>
          </div>
          <div className={`field${errors.email ? " has-error" : ""}`}>
            <label htmlFor="reg-correo">Correo</label>
            <input
              id="reg-correo"
              name="email"
              type="email"
              autoComplete="email"
              required
              {...fieldErrorProps("reg-correo-error", errors.email)}
            />
            <ErrorText id="reg-correo-error">{errors.email}</ErrorText>
          </div>
          <div className={`field${errors.password ? " has-error" : ""}`}>
            <label htmlFor="reg-pass">Contraseña</label>
            <input
              id="reg-pass"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              required
              {...fieldErrorProps("reg-pass-error", errors.password)}
            />
            <span className="hint">Mínimo 8 caracteres.</span>
            <ErrorText id="reg-pass-error">{errors.password}</ErrorText>
          </div>
          <div className="check">
            <input
              id="reg-consent"
              name="consent"
              type="checkbox"
              required
              {...fieldErrorProps("reg-consent-error", errors.consent)}
            />
            <label htmlFor="reg-consent">
              Acepto que ZEEK comparta mis datos de perfil con patrocinadores del challenge. Esto se
              puede cambiar después en el perfil.
            </label>
          </div>
          <ErrorText id="reg-consent-error">{errors.consent}</ErrorText>
          <div className="btn-row">
            <button className="btn btn-primary" type="submit">
              Crear perfil
            </button>
          </div>
        </form>
        <p className="hint" style={{ marginTop: "1.25rem" }}>
          ¿Ya tenés cuenta? <Link href="/login">Iniciá sesión</Link>.
        </p>
      </div>
    </div>
  );
}

export function LoginScreen() {
  const demo = useDemo();
  const router = useRouter();
  const params = useSearchParams();
  const nextPath = safeNextPath(params.get("next"));
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <div className="page">
      <div className="page-narrow">
        <h1 className="page-title">Iniciá sesión</h1>
        <p className="lead">Entrá con el correo que usaste al registrarte.</p>
        <form
          method="post"
          action="#"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const nextErrors = demo.login({
              email: String(data.get("email") ?? ""),
              password: String(data.get("password") ?? ""),
            });
            setErrors(nextErrors);
            if (Object.keys(nextErrors).length === 0) router.push(nextPath);
          }}
        >
          <div className={`field${errors.email ? " has-error" : ""}`}>
            <label htmlFor="log-correo">Correo</label>
            <input
              id="log-correo"
              name="email"
              type="email"
              autoComplete="username"
              required
              {...fieldErrorProps("log-correo-error", errors.email)}
            />
            <ErrorText id="log-correo-error">{errors.email}</ErrorText>
          </div>
          <div className={`field${errors.password ? " has-error" : ""}`}>
            <label htmlFor="log-pass">Contraseña</label>
            <input
              id="log-pass"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              {...fieldErrorProps("log-pass-error", errors.password)}
            />
            <ErrorText id="log-pass-error">{errors.password}</ErrorText>
          </div>
          <div className="btn-row">
            <button className="btn btn-primary" type="submit">
              Entrar
            </button>
            <Link className="btn btn-ghost" href="/recuperar">
              ¿Olvidaste la contraseña?
            </Link>
          </div>
        </form>
        <p className="hint" style={{ marginTop: "1.25rem" }}>
          ¿No tenés cuenta? <Link href="/registro">Creá tu perfil</Link>.
        </p>
      </div>
    </div>
  );
}

export function RecuperarScreen() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  return (
    <div className="page">
      <div className="page-narrow">
        <h1 className="page-title">Recuperá tu contraseña</h1>
        <p className="lead">
          Te vamos a mandar un link al correo. Mientras el dominio no esté conectado, un admin
          también puede copiar el link y pasarlo por WhatsApp, como dice el plan.
        </p>
        {sent ? (
          <Alert tone="ok" title="Listo. Este es el link de ejemplo.">
            No se envió ningún correo. Abrí{" "}
            <Link href="/restablecer/ejemplo-token">/restablecer/ejemplo-token</Link> para elegir
            una contraseña nueva.
          </Alert>
        ) : null}
        <form
          method="post"
          action="#"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const nextErrors = validateRecover(String(data.get("email") ?? ""));
            setErrors(nextErrors);
            setSent(Object.keys(nextErrors).length === 0);
          }}
        >
          <div className={`field${errors.email ? " has-error" : ""}`}>
            <label htmlFor="rec-correo">Correo</label>
            <input
              id="rec-correo"
              name="email"
              type="email"
              autoComplete="email"
              required
              {...fieldErrorProps("rec-correo-error", errors.email)}
            />
            <ErrorText id="rec-correo-error">{errors.email}</ErrorText>
          </div>
          <div className="btn-row">
            <button className="btn btn-primary" type="submit">
              Enviar link
            </button>
            <Link className="btn btn-ghost" href="/login">
              Volver a iniciar sesión
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export function RestablecerScreen({ token }: { token: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const expired = token === "vencido";

  return (
    <div className="page">
      <div className="page-narrow">
        <h1 className="page-title">Elegí una contraseña nueva</h1>
        <p className="lead">
          Este link es de un solo uso. La contraseña nueva tiene que tener al menos 8 caracteres.
        </p>
        {expired ? (
          <Alert tone="error" title="Este link ya venció.">
            Pedí uno nuevo desde <Link href="/recuperar">recuperar contraseña</Link>.
          </Alert>
        ) : null}
        {saved ? (
          <Alert tone="ok" title="Guardamos la contraseña de ejemplo.">
            No quedó en un servidor. <Link href="/login">Iniciá sesión</Link>.
          </Alert>
        ) : null}
        {expired ? null : (
          <form
            method="post"
            action="#"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const nextErrors = validateReset({
                password: String(data.get("password") ?? ""),
                confirm: String(data.get("password2") ?? ""),
              });
              setErrors(nextErrors);
              setSaved(Object.keys(nextErrors).length === 0);
            }}
          >
            <div className={`field${errors.password ? " has-error" : ""}`}>
              <label htmlFor="res-pass">Contraseña nueva</label>
              <input
                id="res-pass"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
                {...fieldErrorProps("res-pass-error", errors.password)}
              />
              <ErrorText id="res-pass-error">{errors.password}</ErrorText>
            </div>
            <div className={`field${errors.confirm ? " has-error" : ""}`}>
              <label htmlFor="res-pass2">Confirmá la contraseña</label>
              <input
                id="res-pass2"
                name="password2"
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
                {...fieldErrorProps("res-pass2-error", errors.confirm)}
              />
              <ErrorText id="res-pass2-error">{errors.confirm}</ErrorText>
            </div>
            <div className="btn-row">
              <button className="btn btn-primary" type="submit">
                Guardar contraseña
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
