"use client";

import { useActionState } from "react";

import { SubmitButton } from "@/components/submit-button";
import { cx } from "@/lib/cx";
import { idleState } from "@/lib/forms";
import { projectAction } from "./actions";

export type ProjectFormValues = {
  name: string;
  problem: string;
  solution: string;
  repoUrl: string;
  demoUrl: string;
  videoUrl: string;
  slidesUrl: string;
};

function TextField({
  label,
  name,
  value,
  error,
  placeholder,
  type = "text",
  hint,
  maxLength,
}: {
  label: string;
  name: string;
  value: string;
  error?: string;
  placeholder?: string;
  type?: string;
  hint?: string;
  maxLength?: number;
}) {
  return (
    <div className={cx("field", error && "has-error")}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={value}
        placeholder={placeholder}
        maxLength={maxLength}
      />
      {hint && !error ? <span className="hint">{hint}</span> : null}
      {error ? <span className="error-text">{error}</span> : null}
    </div>
  );
}

export function ProjectForm({
  project,
  hasTeam,
  canSubmit,
  closed,
  submitted,
}: {
  project: ProjectFormValues;
  hasTeam: boolean;
  canSubmit: boolean;
  closed: boolean;
  submitted: boolean;
}) {
  const [state, action] = useActionState(projectAction, idleState);

  return (
    <form action={action} className="project-form">
      {state.message ? (
        <div
          role="status"
          className={`alert ${state.status === "error" ? "alert-error" : "alert-ok"}`}
        >
          {state.message}
        </div>
      ) : null}

      {closed ? (
        <div className="alert alert-info">
          Las entregas cerraron. El proyecto queda en modo lectura.
        </div>
      ) : null}

      <fieldset disabled={closed || !hasTeam}>
        <TextField
          label="Nombre del proyecto"
          name="name"
          value={project.name}
          error={state.fieldErrors?.name}
          placeholder="Nombre del proyecto"
          maxLength={100}
        />

        <div className={cx("field", state.fieldErrors?.problem && "has-error")}>
          <label htmlFor="problem">Problema</label>
          <textarea
            id="problem"
            name="problem"
            rows={5}
            defaultValue={project.problem}
            placeholder="¿Qué problema resuelve y para quién?"
          />
          {state.fieldErrors?.problem ? (
            <span className="error-text">{state.fieldErrors.problem}</span>
          ) : null}
        </div>

        <div
          className={cx("field", state.fieldErrors?.solution && "has-error")}
        >
          <label htmlFor="solution">Solución</label>
          <textarea
            id="solution"
            name="solution"
            rows={5}
            defaultValue={project.solution}
            placeholder="¿Cómo lo resuelve el equipo?"
          />
          {state.fieldErrors?.solution ? (
            <span className="error-text">{state.fieldErrors.solution}</span>
          ) : null}
        </div>

        <TextField
          label="Repositorio"
          name="repoUrl"
          type="url"
          value={project.repoUrl}
          error={state.fieldErrors?.repoUrl}
          placeholder="https://github.com/…"
        />
        <TextField
          label="Demo"
          name="demoUrl"
          type="url"
          value={project.demoUrl}
          error={state.fieldErrors?.demoUrl}
          placeholder="https://…"
        />
        <TextField
          label="Video"
          name="videoUrl"
          type="url"
          value={project.videoUrl}
          error={state.fieldErrors?.videoUrl}
          placeholder="https://youtube.com/… o Loom"
        />
        <TextField
          label="Diapositivas"
          name="slidesUrl"
          type="url"
          value={project.slidesUrl}
          error={state.fieldErrors?.slidesUrl}
          placeholder="https://…"
        />
      </fieldset>

      {state.fieldErrors?.team ? (
        <p className="error-text">{state.fieldErrors.team}</p>
      ) : null}

      {!closed && hasTeam ? (
        <div className="btn-row" style={{ marginTop: "1.25rem" }}>
          <SubmitButton
            pendingText="Guardando…"
            name="intent"
            value="save"
            variant="secondary"
          >
            {submitted ? "Guardar cambios" : "Guardar borrador"}
          </SubmitButton>
          <SubmitButton
            pendingText="Enviando…"
            name="intent"
            value="submit"
            className={canSubmit ? "" : "opacity-60"}
          >
            Enviar proyecto
          </SubmitButton>
        </div>
      ) : null}
    </form>
  );
}
