"use client";

import { useActionState } from "react";

import {
  updateConsentAction,
  updateProfileAction,
  uploadPhotoAction,
} from "@/app/perfil/actions";
import { ErrorText, fieldErrorProps } from "@/components/ui";
import { idleState } from "@/lib/forms";

export type ProfileFormValues = {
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

export function ProfileForm({ values }: { values: ProfileFormValues }) {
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

  return (
    <>
      {profileState.message ? (
        <p
          className={profileState.status === "error" ? "error-text" : "hint"}
          role="status"
        >
          {profileState.message}
        </p>
      ) : null}
      <form action={profileAction}>
        <div className="split split-main">
          <div>
            <div className={`field${errors.username ? "has-error" : ""}`}>
              <label htmlFor="p-user">Usuario</label>
              <input
                id="p-user"
                name="username"
                type="text"
                defaultValue={values.username}
                required
                {...fieldErrorProps("p-user-error", errors.username)}
              />
              <span className="hint">Único. Se usa en la URL pública.</span>
              <ErrorText id="p-user-error">{errors.username}</ErrorText>
            </div>
            <div className={`field${errors.bio ? "has-error" : ""}`}>
              <label htmlFor="p-bio">Bio</label>
              <textarea
                id="p-bio"
                name="bio"
                maxLength={280}
                defaultValue={values.bio}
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
              />
            </div>
            <div className="field">
              <label htmlFor="p-org">Organización</label>
              <input
                id="p-org"
                name="organization"
                type="text"
                defaultValue={values.organization}
              />
            </div>
            <div className="field">
              <label htmlFor="p-skills">Habilidades</label>
              <input
                id="p-skills"
                name="skills"
                type="text"
                defaultValue={values.skills}
              />
              <span className="hint">Separadas por coma.</span>
            </div>
            <div className={`field${errors.githubUrl ? "has-error" : ""}`}>
              <label htmlFor="p-gh">GitHub</label>
              <input
                id="p-gh"
                name="githubUrl"
                type="url"
                defaultValue={values.githubUrl}
                {...fieldErrorProps("p-gh-error", errors.githubUrl)}
              />
              <ErrorText id="p-gh-error">{errors.githubUrl}</ErrorText>
            </div>
            <div className={`field${errors.linkedinUrl ? "has-error" : ""}`}>
              <label htmlFor="p-li">LinkedIn</label>
              <input
                id="p-li"
                name="linkedinUrl"
                type="url"
                defaultValue={values.linkedinUrl}
                {...fieldErrorProps("p-li-error", errors.linkedinUrl)}
              />
              <ErrorText id="p-li-error">{errors.linkedinUrl}</ErrorText>
            </div>
            <div className={`field${errors.portfolioUrl ? "has-error" : ""}`}>
              <label htmlFor="p-port">Portafolio</label>
              <input
                id="p-port"
                name="portfolioUrl"
                type="url"
                defaultValue={values.portfolioUrl}
                {...fieldErrorProps("p-port-error", errors.portfolioUrl)}
              />
              <ErrorText id="p-port-error">{errors.portfolioUrl}</ErrorText>
            </div>
            <div className="check">
              <input
                id="p-looking"
                name="lookingForTeam"
                type="checkbox"
                defaultChecked={values.lookingForTeam}
              />
              <label htmlFor="p-looking">
                Busco equipo. Mi perfil aparece en la lista de personas
                disponibles.
              </label>
            </div>
            <button
              className="btn btn-primary"
              type="submit"
              disabled={profilePending}
            >
              {profilePending ? "Guardando…" : "Guardá los cambios"}
            </button>
          </div>
        </div>
      </form>
      <div className="split split-main" style={{ marginTop: "1.5rem" }}>
        <div />
        <div>
          <form action={photoAction} className="card">
            {values.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="avatar avatar-lg" src={values.photoUrl} alt="" />
            ) : (
              <span
                className="avatar avatar-lg avatar-empty"
                aria-hidden="true"
              />
            )}
            {photoState.message ? (
              <p className="hint">{photoState.message}</p>
            ) : null}
            <div className="field" style={{ marginTop: "1rem" }}>
              <label htmlFor="p-foto">Foto de perfil</label>
              <input
                id="p-foto"
                name="photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
              />
              <span className="hint">JPG, PNG o WebP, máximo 2 MB.</span>
            </div>
            <button
              className="btn btn-secondary btn-sm"
              type="submit"
              disabled={photoPending}
            >
              {photoPending ? "Subiendo…" : "Subir foto"}
            </button>
          </form>
          <form action={consentAction}>
            {consentState.message ? (
              <p className="hint">{consentState.message}</p>
            ) : null}
            <div className="check">
              <input
                id="p-consent"
                name="consent"
                type="checkbox"
                defaultChecked={values.consent}
              />
              <label htmlFor="p-consent">
                Acepto compartir mis datos de perfil con patrocinadores del
                challenge.
              </label>
            </div>
            <button
              className="btn btn-secondary btn-sm"
              type="submit"
              disabled={consentPending}
            >
              {consentPending ? "Guardando…" : "Guardar consentimiento"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
