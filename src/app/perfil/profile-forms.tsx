"use client";

import Image from "next/image";
import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import { Field } from "@/app/registro/register-form";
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
    <>
      <section className="border-border bg-surface rounded-xl border p-5">
        <h2 className="text-lg font-semibold">Foto</h2>
        <p className="text-muted mt-1 text-sm">JPG, PNG o WebP, máximo 2 MB.</p>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
          {profile.photoUrl ? (
            <Image
              src={profile.photoUrl}
              alt="Tu foto de perfil"
              width={80}
              height={80}
              className="size-20 rounded-full object-cover"
              unoptimized
            />
          ) : (
            <div className="border-border text-muted flex size-20 items-center justify-center rounded-full border border-dashed font-mono text-xs">
              Sin foto
            </div>
          )}

          <form action={photoAction} className="flex flex-col gap-2">
            <input
              type="file"
              name="photo"
              accept="image/jpeg,image/png,image/webp"
              disabled={!photoEnabled}
              className="text-sm"
            />
            {!photoEnabled ? (
              <p className="text-muted text-xs">
                La subida de fotos todavía no está configurada. El perfil
                funciona igual sin foto.
              </p>
            ) : null}
            {photoState.message ? (
              <p
                className={`text-xs ${
                  photoState.status === "error"
                    ? "text-red-700"
                    : "text-green-700"
                }`}
              >
                {photoState.message}
              </p>
            ) : null}
            <SubmitButton
              pendingText="Subiendo…"
              className="w-fit px-3 py-2 text-xs"
            >
              Subir foto
            </SubmitButton>
          </form>
        </div>
      </section>

      <section className="border-border bg-surface rounded-xl border p-5">
        <h2 className="text-lg font-semibold">Datos del perfil</h2>

        <form action={profileAction} className="mt-4 flex flex-col gap-4">
          {profileState.message ? (
            <p
              role="status"
              className={`rounded-lg border px-4 py-3 text-sm ${
                profileState.status === "error"
                  ? "border-red-200 bg-red-50 text-red-800"
                  : "border-green-200 bg-green-50 text-green-900"
              }`}
            >
              {profileState.message}
            </p>
          ) : null}

          <Field
            label="Nombre de usuario"
            name="username"
            defaultValue={profile.username}
            required
            hint="Solo minúsculas, números y guiones bajos."
            error={profileState.fieldErrors?.username}
          />

          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">Bio</span>
            <textarea
              name="bio"
              defaultValue={profile.bio}
              maxLength={280}
              rows={4}
              className="border-border bg-surface focus:border-zeek-violet rounded-lg border px-3 py-2.5 outline-none focus:ring-2 focus:ring-violet-100"
            />
            <span className="text-muted text-xs">Máximo 280 caracteres.</span>
            {profileState.fieldErrors?.bio ? (
              <span className="text-xs text-red-700">
                {profileState.fieldErrors.bio}
              </span>
            ) : null}
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Ciudad"
              name="city"
              defaultValue={profile.city}
              maxLength={100}
            />
            <Field
              label="Organización"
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

          <div className="grid gap-4 sm:grid-cols-3">
            <Field
              label="GitHub"
              name="githubUrl"
              type="url"
              defaultValue={profile.githubUrl}
              placeholder="https://github.com/…"
              error={profileState.fieldErrors?.githubUrl}
            />
            <Field
              label="LinkedIn"
              name="linkedinUrl"
              type="url"
              defaultValue={profile.linkedinUrl}
              placeholder="https://linkedin.com/in/…"
              error={profileState.fieldErrors?.linkedinUrl}
            />
            <Field
              label="Portafolio"
              name="portfolioUrl"
              type="url"
              defaultValue={profile.portfolioUrl}
              placeholder="https://…"
              error={profileState.fieldErrors?.portfolioUrl}
            />
          </div>

          <label className="border-border flex items-start gap-3 rounded-lg border p-4 text-sm">
            <input
              type="checkbox"
              name="lookingForTeam"
              defaultChecked={profile.lookingForTeam}
              className="mt-0.5 size-4 accent-violet-600"
            />
            <span>
              Busco equipo: aparezco en la lista de personas que quieren unirse
              a un equipo.
            </span>
          </label>

          <SubmitButton pendingText="Guardando…">Guardar perfil</SubmitButton>
        </form>
      </section>

      <section className="border-border bg-surface rounded-xl border p-5">
        <h2 className="text-lg font-semibold">Patrocinadores</h2>
        <p className="text-muted mt-1 text-sm">
          Podés cambiar tu consentimiento en cualquier momento.
        </p>

        <form action={consentAction} className="mt-4 flex flex-col gap-3">
          {consentState.message ? (
            <p
              className={`text-sm ${
                consentState.status === "error"
                  ? "text-red-700"
                  : "text-green-700"
              }`}
            >
              {consentState.message}
            </p>
          ) : null}

          <label className="flex items-start gap-3 text-sm">
            <input
              type="checkbox"
              name="consent"
              defaultChecked={consent}
              className="mt-0.5 size-4 accent-violet-600"
            />
            <span>
              Acepto que ZEEK comparta mi nombre, perfil y datos de contacto con
              los patrocinadores del evento.
            </span>
          </label>

          <SubmitButton
            pendingText="Guardando…"
            className="w-fit px-3 py-2 text-xs"
          >
            Guardar consentimiento
          </SubmitButton>
        </form>
      </section>
    </>
  );
}
