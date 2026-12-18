"use client";

import Link from "next/link";
import { useActionState, useEffect } from "react";

import {
  updateConsentAction,
  updateProfileAction,
  uploadPhotoAction,
} from "@/app/perfil/actions";
import { Avatar, ErrorText, fieldErrorProps } from "@/components/ui";
import { cx } from "@/lib/cx";
import { idleState } from "@/lib/forms";

export type ProfileFormValues = {
  name: string;
  username: string;
  bio: string;
  city: string;
  organization: string;
  skills: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  lookingForTeam: boolean;
  consent: boolean;
  photoUrl: string | null;
};

export function ProfileForm({
  values,
  photoEnabled = true,
}: {
  values: ProfileFormValues;
  photoEnabled?: boolean;
}) {
  const [profileState, profileAction, profilePending] = useActionState(
    updateProfileAction,
    idleState,
  );
  const [photoState, photoAction, photoPending] = useActionState(
    uploadPhotoAction,
    idleState,
  );
  const [consentState, consentAction, consentPending] = useActionState(
    updateConsentAction,
    idleState,
  );
  const errors = profileState.fieldErrors ?? {};
  useEffect(() => {
    if (profileState.status !== "error") return;
    const fieldErrors = profileState.fieldErrors ?? {};
    const field = Object.keys(fieldErrors).find((key) => fieldErrors[key]);
    const ids: Record<string, string> = {
      username: "p-user",
      bio: "p-bio",
      githubUrl: "p-gh",
      linkedinUrl: "p-li",
      portfolioUrl: "p-port",
    };
    const target = field ? ids[field] : "perfil-error";
    document.getElementById(target)?.focus();
  }, [profileState]);

  return (
    <>
      {profileState.message ? (
        <p
          id="perfil-error"
          className={profileState.status === "error" ? "error-text" : "hint"}
          role={profileState.status === "error" ? "alert" : "status"}
          tabIndex={-1}
        >
          {profileState.message}
        </p>
      ) : null}
      <div className="split split-main">
        <form id="perfil-datos" action={profileAction}>
          <div className="field">
            <label htmlFor="p-nombre">Nombre</label>
            <input
              id="p-nombre"
              type="text"
              value={values.name}
              placeholder="Nombre del participante"
              readOnly
            />
            <span className="hint">
              El nombre sale de tu cuenta y no se cambia desde este formulario.
            </span>
          </div>
          <div className={cx("field", errors.username && "has-error")}>
            <label htmlFor="p-user">Usuario</label>
            <input
              id="p-user"
              name="username"
              type="text"
              defaultValue={values.username}
              placeholder="usuario"
              spellCheck={false}
              required
              {...fieldErrorProps("p-user-error", errors.username)}
            />
            <span className="hint">Único. Se usa en la URL pública.</span>
            <ErrorText id="p-user-error">{errors.username}</ErrorText>
          </div>
          <div className={cx("field", errors.bio && "has-error")}>
            <label htmlFor="p-bio">Bio</label>
            <textarea
              id="p-bio"
              name="bio"
              maxLength={280}
              defaultValue={values.bio}
              placeholder="Máximo 280 caracteres."
              {...fieldErrorProps("p-bio-error", errors.bio)}
            />
            <ErrorText id="p-bio-error">{errors.bio}</ErrorText>
          </div>
          <div className="field">
            <label htmlFor="p-ciudad">Ciudad</label>
            <input
              id="p-ciudad"
              name="city"
              type="text"
              defaultValue={values.city}
              placeholder="Ciudad"
            />
          </div>
          <div className="field">
            <label htmlFor="p-org">Organización</label>
            <input
              id="p-org"
              name="organization"
              type="text"
              defaultValue={values.organization}
              placeholder="Organización"
            />
          </div>
          <div className="field">
            <label htmlFor="p-skills">Habilidades</label>
            <input
              id="p-skills"
              name="skills"
              type="text"
              defaultValue={values.skills}
              placeholder="Habilidad, habilidad"
            />
            <span className="hint">
              Lista de habilidades, según el perfil del plan.
            </span>
          </div>
          <div className={cx("field", errors.githubUrl && "has-error")}>
            <label htmlFor="p-gh">GitHub</label>
            <input
              id="p-gh"
              name="githubUrl"
              type="url"
              defaultValue={values.githubUrl}
              placeholder="https://"
              {...fieldErrorProps("p-gh-error", errors.githubUrl)}
            />
            <ErrorText id="p-gh-error">{errors.githubUrl}</ErrorText>
          </div>
          <div className={cx("field", errors.linkedinUrl && "has-error")}>
            <label htmlFor="p-li">LinkedIn</label>
            <input
              id="p-li"
              name="linkedinUrl"
              type="url"
              defaultValue={values.linkedinUrl}
              placeholder="https://"
              {...fieldErrorProps("p-li-error", errors.linkedinUrl)}
            />
            <ErrorText id="p-li-error">{errors.linkedinUrl}</ErrorText>
          </div>
          <div className={cx("field", errors.portfolioUrl && "has-error")}>
            <label htmlFor="p-port">Portafolio</label>
            <input
              id="p-port"
              name="portfolioUrl"
              type="url"
              defaultValue={values.portfolioUrl}
              placeholder="https://"
              {...fieldErrorProps("p-port-error", errors.portfolioUrl)}
            />
            <ErrorText id="p-port-error">{errors.portfolioUrl}</ErrorText>
          </div>
        </form>
        <div>
          <form action={photoAction} className="card">
            <Avatar large photo={values.photoUrl} />
            {photoState.message ? (
              <p
                className={
                  photoState.status === "error" ? "error-text" : "hint"
                }
              >
                {photoState.message}
              </p>
            ) : null}
            <div className="field" style={{ marginTop: "1rem" }}>
              <label htmlFor="p-foto">Foto de perfil</label>
              <input
                id="p-foto"
                name="photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                required
              />
              <span className="hint">JPG, PNG o WebP · máximo 2 MB.</span>
              {photoEnabled ? null : (
                <span className="hint">
                  La subida de fotos todavía no está configurada. El resto del
                  perfil funciona igual.
                </span>
              )}
            </div>
            <button
              className="btn btn-secondary btn-sm"
              type="submit"
              disabled={photoPending}
            >
              {photoPending ? "Subiendo…" : "Subir foto"}
            </button>
          </form>
          <div className="check">
            <input
              id="p-looking"
              name="lookingForTeam"
              type="checkbox"
              form="perfil-datos"
              defaultChecked={values.lookingForTeam}
            />
            <label htmlFor="p-looking">
              Busco equipo. Mi perfil aparece en la lista de personas
              disponibles.
            </label>
          </div>
          <form action={consentAction}>
            {consentState.message ? (
              <p
                className={
                  consentState.status === "error" ? "error-text" : "hint"
                }
              >
                {consentState.message}
              </p>
            ) : null}
            <div className="check">
              <input
                id="p-consent"
                name="consent"
                type="checkbox"
                defaultChecked={values.consent}
                onChange={(event) => event.currentTarget.form?.requestSubmit()}
              />
              <label htmlFor="p-consent">
                Acepto compartir mis datos de perfil con patrocinadores del
                challenge.
              </label>
            </div>
            <button
              className="visually-hidden"
              type="submit"
              disabled={consentPending}
            >
              Guardar consentimiento
            </button>
          </form>
        </div>
      </div>
      <div className="btn-row">
        <button
          className="btn btn-primary"
          type="submit"
          form="perfil-datos"
          disabled={profilePending}
        >
          {profilePending ? "Guardando…" : "Guardá los cambios"}
        </button>
        <Link className="btn btn-ghost" href={`/u/${values.username}`}>
          Ver perfil público
        </Link>
      </div>
    </>
  );
}
