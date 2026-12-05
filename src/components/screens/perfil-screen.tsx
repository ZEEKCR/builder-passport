"use client";

import Link from "next/link";
import { useState } from "react";
import { useDemo } from "@/components/demo-provider";
import { Alert, Avatar, ErrorText, fieldErrorProps } from "@/components/ui";
import { validatePhoto } from "@/lib/validation";

export function PerfilScreen() {
  const demo = useDemo();
  const profile = demo.profile;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);

  if (!demo.ready) {
    return (
      <div className="page">
        <p className="wrap">Cargando…</p>
      </div>
    );
  }
  if (!profile) {
    return (
      <div className="page">
        <div className="page-narrow">
          <h1 className="page-title">Mi perfil</h1>
          <p className="lead">Iniciá sesión para editar tu perfil.</p>
          <Link className="btn btn-primary" href="/login?next=/perfil">
            Iniciá sesión
          </Link>
        </div>
      </div>
    );
  }
  if (profile.role !== "participant") {
    return (
      <div className="page">
        <div className="wrap">
          <h1 className="page-title">Mi perfil</h1>
          <Alert tone="info" title="El perfil de participante no aplica a este rol.">
            Jueces y admins no editan el perfil del challenge. El rol de ejemplo se cambia al pie de
            la página.
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">Tu cuenta</p>
        <h1 className="page-title">Mi perfil</h1>
        <p className="lead">
          Esto se ve en <Link href={`/u/${profile.username}`}>/u/{profile.username}</Link>, excepto
          el correo. El consentimiento se puede cambiar cuando quieras.
        </p>
        {demo.notice ? <Alert tone="ok" title={demo.notice} /> : null}
        <form
          method="post"
          action="#"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const nextErrors = demo.updateProfile({
              name: String(data.get("name") ?? ""),
              username: String(data.get("username") ?? ""),
              bio: String(data.get("bio") ?? ""),
              city: String(data.get("city") ?? ""),
              organization: String(data.get("organization") ?? ""),
              skills: String(data.get("skills") ?? ""),
              github_url: String(data.get("github_url") ?? ""),
              linkedin_url: String(data.get("linkedin_url") ?? ""),
              portfolio_url: String(data.get("portfolio_url") ?? ""),
              looking_for_team: data.get("looking_for_team") === "on",
              consent: data.get("consent") === "on",
            });
            setErrors(nextErrors);
          }}
        >
          <div className="split split-main">
            <div>
              <div className={`field${errors.name ? " has-error" : ""}`}>
                <label htmlFor="p-nombre">Nombre</label>
                <input
                  id="p-nombre"
                  name="name"
                  type="text"
                  defaultValue={profile.name}
                  autoComplete="name"
                  required
                  {...fieldErrorProps("p-nombre-error", errors.name)}
                />
                <ErrorText id="p-nombre-error">{errors.name}</ErrorText>
              </div>
              <div className={`field${errors.username ? " has-error" : ""}`}>
                <label htmlFor="p-user">Usuario</label>
                <input
                  id="p-user"
                  name="username"
                  type="text"
                  defaultValue={profile.username}
                  autoComplete="username"
                  required
                  {...fieldErrorProps("p-user-error", errors.username)}
                />
                <span className="hint">Único. Se usa en la URL pública.</span>
                <ErrorText id="p-user-error">{errors.username}</ErrorText>
              </div>
              <div className={`field${errors.bio ? " has-error" : ""}`}>
                <label htmlFor="p-bio">Bio</label>
                <textarea
                  id="p-bio"
                  name="bio"
                  maxLength={280}
                  defaultValue={profile.bio}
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
                  defaultValue={profile.city}
                  placeholder="Ciudad"
                />
              </div>
              <div className="field">
                <label htmlFor="p-org">Organización</label>
                <input
                  id="p-org"
                  name="organization"
                  type="text"
                  defaultValue={profile.organization}
                  placeholder="Organización"
                />
              </div>
              <div className="field">
                <label htmlFor="p-skills">Habilidades</label>
                <input
                  id="p-skills"
                  name="skills"
                  type="text"
                  defaultValue={profile.skills.join(", ")}
                  placeholder="Habilidad, habilidad"
                />
                <span className="hint">Lista de habilidades, separadas por coma.</span>
              </div>
              <div className={`field${errors.github_url ? " has-error" : ""}`}>
                <label htmlFor="p-gh">GitHub</label>
                <input
                  id="p-gh"
                  name="github_url"
                  type="url"
                  defaultValue={profile.github_url}
                  placeholder="https://"
                  {...fieldErrorProps("p-gh-error", errors.github_url)}
                />
                <ErrorText id="p-gh-error">{errors.github_url}</ErrorText>
              </div>
              <div className={`field${errors.linkedin_url ? " has-error" : ""}`}>
                <label htmlFor="p-li">LinkedIn</label>
                <input
                  id="p-li"
                  name="linkedin_url"
                  type="url"
                  defaultValue={profile.linkedin_url}
                  placeholder="https://"
                  {...fieldErrorProps("p-li-error", errors.linkedin_url)}
                />
                <ErrorText id="p-li-error">{errors.linkedin_url}</ErrorText>
              </div>
              <div className={`field${errors.portfolio_url ? " has-error" : ""}`}>
                <label htmlFor="p-port">Portafolio</label>
                <input
                  id="p-port"
                  name="portfolio_url"
                  type="url"
                  defaultValue={profile.portfolio_url}
                  placeholder="https://"
                  {...fieldErrorProps("p-port-error", errors.portfolio_url)}
                />
                <ErrorText id="p-port-error">{errors.portfolio_url}</ErrorText>
              </div>
            </div>
            <div>
              <div className="card">
                <Avatar large photo={photo} />
                <div className="field" style={{ marginTop: "1rem" }}>
                  <span className="label" id="p-foto-label">
                    Foto de perfil
                  </span>
                  <input
                    id="p-foto"
                    className="visually-hidden"
                    name="photo"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    aria-labelledby="p-foto-label"
                    {...fieldErrorProps("p-foto-error", photoError ?? undefined)}
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      const message = validatePhoto(file);
                      setPhotoError(message);
                      if (message) return;
                      const reader = new FileReader();
                      reader.onload = () => {
                        setPhoto(typeof reader.result === "string" ? reader.result : null);
                      };
                      reader.readAsDataURL(file);
                    }}
                  />
                  <label className="btn btn-secondary btn-sm" htmlFor="p-foto">
                    Elegí una foto
                  </label>
                  <span className="hint">
                    JPG, PNG o WebP, máximo 2 MB. La vista previa se queda en esta visita: todavía
                    no se sube.
                  </span>
                  <ErrorText id="p-foto-error">{photoError}</ErrorText>
                </div>
              </div>
              <div className="check">
                <input
                  id="p-looking"
                  name="looking_for_team"
                  type="checkbox"
                  defaultChecked={profile.looking_for_team}
                />
                <label htmlFor="p-looking">
                  Busco equipo. Mi perfil aparece en la lista de personas disponibles.
                </label>
              </div>
              <div className="check">
                <input
                  id="p-consent"
                  name="consent"
                  type="checkbox"
                  defaultChecked={profile.consent}
                />
                <label htmlFor="p-consent">
                  Acepto compartir mis datos de perfil con patrocinadores del challenge.
                </label>
              </div>
            </div>
          </div>
          <div className="btn-row">
            <button className="btn btn-primary" type="submit">
              Guardá los cambios
            </button>
            <Link className="btn btn-ghost" href={`/u/${profile.username}`}>
              Ver perfil público
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
