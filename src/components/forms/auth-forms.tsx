"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";

import {
  googleSignInAction,
  loginAction,
  registerAction,
  requestPasswordResetAction,
  resetPasswordAction,
} from "@/app/actions/auth";
import { GoogleIcon } from "@/components/google-icon";
import { ErrorText, fieldErrorProps } from "@/components/ui";
import { cx } from "@/lib/cx";
import { idleState } from "@/lib/forms";
import { DEV_QUESTIONS, EXPERIENCE_LEVELS } from "@/lib/profiles/experience";

export function LoginForm({
  nextPath,
  googleEnabled = false,
}: {
  nextPath: string;
  googleEnabled?: boolean;
}) {
  const [state, action, pending] = useActionState(loginAction, idleState);
  useEffect(() => {
    if (state.status !== "error") return;
    document.getElementById("login-error")?.focus();
  }, [state]);
  return (
    <>
      <form action={googleSignInAction}>
        <button
          className="btn btn-secondary login-google"
          type="submit"
          disabled={!googleEnabled}
          title={
            googleEnabled
              ? "Continuar con Google"
              : "Google se activa cuando existan las credenciales"
          }
        >
          <GoogleIcon /> Continuar con Google
        </button>
        {!googleEnabled ? (
          <p className="hint">
            Google se activa cuando existan las credenciales.
          </p>
        ) : null}
      </form>
      <p className="hint">o con correo y contraseña</p>
      <form action={action}>
        <input type="hidden" name="next" value={nextPath} />
        {!pending && state.status === "error" && state.message ? (
          <p id="login-error" className="error-text" role="alert" tabIndex={-1}>
            {state.message}
          </p>
        ) : null}
        <div className="field">
          <label htmlFor="log-correo">Correo</label>
          <input
            id="log-correo"
            name="email"
            type="email"
            autoComplete="username"
            spellCheck={false}
            aria-invalid={state.status === "error" || undefined}
            aria-describedby={
              state.status === "error"
                ? "log-correo-ayuda login-error"
                : "log-correo-ayuda"
            }
            required
          />
          <span id="log-correo-ayuda" className="hint">
            El correo con el que te registraste.
          </span>
        </div>
        <div className="field">
          <label htmlFor="log-pass">Contraseña</label>
          <input
            id="log-pass"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            minLength={8}
            aria-invalid={state.status === "error" || undefined}
            aria-describedby={
              state.status === "error"
                ? "log-pass-ayuda login-error"
                : "log-pass-ayuda"
            }
          />
          <span id="log-pass-ayuda" className="hint">
            Mínimo 8 caracteres.
          </span>
        </div>
        <div className="btn-row">
          <button className="btn btn-primary" type="submit" disabled={pending}>
            {pending ? "Entrando…" : "Entrar"}
          </button>
          <Link className="btn btn-ghost" href="/recuperar">
            ¿Olvidaste la contraseña?
          </Link>
        </div>
      </form>
    </>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, idleState);
  const [experience, setExperience] = useState("");
  const errors = state.fieldErrors ?? {};
  return (
    <form action={action}>
      {state.status === "error" && state.message ? (
        <p className="error-text" role="alert">
          {state.message}
        </p>
      ) : null}
      <div className={cx("field", errors.name && "has-error")}>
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
      <div className={cx("field", errors.email && "has-error")}>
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
      <div className={cx("field", errors.password && "has-error")}>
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
      <fieldset className="field">
        <legend>Experiencia</legend>
        {EXPERIENCE_LEVELS.map((level) => (
          <div className="check" key={level.value}>
            <input
              id={`exp-${level.value}`}
              name="experience"
              type="radio"
              value={level.value}
              required
              checked={experience === level.value}
              onChange={() => setExperience(level.value)}
            />
            <label htmlFor={`exp-${level.value}`}>
              {level.label}. {level.description}
            </label>
          </div>
        ))}
        <ErrorText id="reg-exp-error">{errors.experience}</ErrorText>
      </fieldset>
      {experience === "expert" ? (
        <div>
          {DEV_QUESTIONS.map((question) => (
            <div className="field" key={question.id}>
              <label htmlFor={`dev-${question.id}`}>{question.question}</label>
              <input
                id={`dev-${question.id}`}
                name={`dev_${question.id}`}
                type="text"
                required
              />
            </div>
          ))}
        </div>
      ) : null}
      <div className="check">
        <input id="reg-consent" name="consent" type="checkbox" required />
        <label htmlFor="reg-consent">
          Acepto que ZEEK comparta mis datos de perfil con patrocinadores del
          challenge. Esto se puede cambiar después en el perfil.
        </label>
      </div>
      <div className="btn-row">
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? "Creando…" : "Crear perfil"}
        </button>
      </div>
    </form>
  );
}

export function RecoverForm() {
  const [state, action, pending] = useActionState(
    requestPasswordResetAction,
    idleState,
  );
  return (
    <form action={action}>
      {state.message ? (
        <p
          id="recuperar-status"
          className={state.status === "error" ? "error-text" : "hint"}
          role={state.status === "error" ? "alert" : "status"}
        >
          {state.message}
        </p>
      ) : null}
      <div className="field">
        <label htmlFor="rec-correo">Correo</label>
        <input
          id="rec-correo"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={state.status === "error" || undefined}
          aria-describedby={
            state.status === "error" ? "recuperar-status" : undefined
          }
        />
      </div>
      <div className="btn-row">
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? "Enviando…" : "Enviar link"}
        </button>
        <Link className="btn btn-ghost" href="/login">
          Volver a iniciar sesión
        </Link>
      </div>
    </form>
  );
}

export function ResetForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(
    resetPasswordAction,
    idleState,
  );
  return (
    <form action={action}>
      <input type="hidden" name="token" value={token} />
      {state.status === "error" && state.message ? (
        <p id="restablecer-error" className="error-text" role="alert">
          {state.message}
        </p>
      ) : null}
      <div className="field">
        <label htmlFor="res-pass">Contraseña nueva</label>
        <input
          id="res-pass"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          aria-invalid={state.status === "error" || undefined}
          aria-describedby={
            state.status === "error" ? "restablecer-error" : undefined
          }
        />
      </div>
      <div className="field">
        <label htmlFor="res-pass2">Confirmá la contraseña</label>
        <input
          id="res-pass2"
          name="confirmation"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
          aria-invalid={state.status === "error" || undefined}
          aria-describedby={
            state.status === "error" ? "restablecer-error" : undefined
          }
        />
      </div>
      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? "Guardando…" : "Guardar contraseña"}
      </button>
    </form>
  );
}
