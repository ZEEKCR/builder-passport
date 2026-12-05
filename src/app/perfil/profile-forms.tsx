"use client";

import Link from "next/link";
import { useActionState } from "react";

import { Field } from "@/app/registro/register-form";
import { Avatar } from "@/components/avatar";
import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import {
  updateConsentAction,
  updateProfileAction,
  uploadPhotoAction,
} from "./actions";

type ProfileValues = {
  username: string;
  photoUrl: string | null;
  bio: string;
  city: string;
  organization: string;
  skills: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  lookingForTeam: boolean;
};

export function ProfileForms({
  profile,
  consent,
  photoEnabled,
}: {
  profile: ProfileValues;
  consent: boolean;
  photoEnabled: boolean;
}) {
  const [profileState, profileAction] = useActionState(
    updateProfileAction,
    idleState,
  );
  const [photoState, photoAction] = useActionState(
    uploadPhotoAction,
    idleState,
  );
  const [consentState, consentAction] = useActionState(
    updateConsentAction,
    idleState,
  );

  return (
    <div className="split split-main">
      <form action={profileAction}>
        {profileState.message ? (
          <div
            role="status"
            className={`alert ${profileState.status === "error" ? "alert-error" : "alert-ok"}`}
          >
            {profileState.message}
          </div>
        ) : null}

        <Field
          label="Usuario"
          name="username"
          defaultValue={profile.username}
          required
          hint="Único. Se usa en la URL pública."
          error={profileState.fieldErrors?.username}
        />

        <div className="field">
          <label htmlFor="bio">Bio</label>
          <textarea
            id="bio"
            name="bio"
            defaultValue={profile.bio}
            maxLength={280}
            placeholder="Máximo 280 caracteres."
          />
          {profileState.fieldErrors?.bio ? (
            <span className="error-text">{profileState.fieldErrors.bio}</span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="city">Ciudad</label>
          <input
            id="city"
            name="city"
            defaultValue={profile.city}
            maxLength={100}
          />
        </div>

        <div className="field">
          <label htmlFor="organization">Organización</label>
          <input
            id="organization"
            name="organization"
            defaultValue={profile.organization}
            maxLength={120}
          />
        </div>

        <Field
          label="Habilidades"
          name="skills"
          defaultValue={profile.skills}
          hint="Separadas por coma. Ejemplo: React, diseño, ventas."
        />

        <Field
          label="GitHub"
          name="githubUrl"
          type="url"
          defaultValue={profile.githubUrl}
          placeholder="https://"
          error={profileState.fieldErrors?.githubUrl}
        />
        <Field
          label="LinkedIn"
          name="linkedinUrl"
          type="url"
          defaultValue={profile.linkedinUrl}
          placeholder="https://"
          error={profileState.fieldErrors?.linkedinUrl}
        />
        <Field
          label="Portafolio"
          name="portfolioUrl"
          type="url"
          defaultValue={profile.portfolioUrl}
          placeholder="https://"
          error={profileState.fieldErrors?.portfolioUrl}
        />

        <div className="check">
          <input
            id="lookingForTeam"
            type="checkbox"
            name="lookingForTeam"
            defaultChecked={profile.lookingForTeam}
          />
          <label htmlFor="lookingForTeam">
            Busco equipo. Mi perfil aparece en la lista de personas disponibles.
          </label>
        </div>

        <div className="btn-row">
          <SubmitButton pendingText="Guardando…">
            Guardá los cambios
          </SubmitButton>
          <Link className="btn btn-ghost" href={`/u/${profile.username}`}>
            Ver perfil público
          </Link>
        </div>
      </form>

      <div className="stack">
        <div className="card">
          <p className="kicker">Foto de perfil</p>
          <div style={{ marginBottom: "1rem" }}>
            <Avatar src={profile.photoUrl} name={profile.username} size="lg" />
          </div>

          <form action={photoAction}>
            <div className="field">
              <label htmlFor="photo">Elegí una imagen</label>
              <input
                id="photo"
                type="file"
                name="photo"
                accept="image/jpeg,image/png,image/webp"
                disabled={!photoEnabled}
              />
              <span className="hint">JPG, PNG o WebP · máximo 2 MB.</span>
            </div>

            {!photoEnabled ? (
              <p className="hint">
                La subida de fotos todavía no está configurada. El perfil
                funciona igual sin foto.
              </p>
            ) : null}

            {photoState.message ? (
              <p
                className={
                  photoState.status === "error" ? "error-text" : "hint"
                }
              >
                {photoState.message}
              </p>
            ) : null}

            {photoEnabled ? (
              <SubmitButton pendingText="Subiendo…" className="btn-sm">
                Subir foto
              </SubmitButton>
            ) : null}
          </form>
        </div>

        <form action={consentAction} className="card">
          <p className="kicker">Patrocinadores</p>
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
              id="consent"
              type="checkbox"
              name="consent"
              defaultChecked={consent}
            />
            <label htmlFor="consent">
              Acepto compartir mis datos de perfil con patrocinadores del
              challenge.
            </label>
          </div>

          <SubmitButton pendingText="Guardando…" className="btn-sm">
            Guardar consentimiento
          </SubmitButton>
        </form>
      </div>
    </div>
  );
}
