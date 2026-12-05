"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Countdown } from "@/components/countdown";
import { useDemo } from "@/components/demo-provider";
import { Alert, ErrorText, ExampleNav, fieldErrorProps } from "@/components/ui";
import { isSubmissionsClosed } from "@/lib/event";
import { formatCostaRica } from "@/lib/format";
import { projectGaps, type ProjectFields } from "@/lib/validation";
import { emptyProject, exampleTeam } from "@/mocks/fixtures";
import type { Project } from "@/types/domain";

const checklist = [
  "Nombre",
  "Problema",
  "Solución",
  "Repositorio con URL válida",
  "Equipo de 3 a 6",
];

function fieldsFrom(project: Project): ProjectFields {
  return {
    name: project.name,
    problem: project.problem,
    solution: project.solution,
    repo_url: project.repo_url,
    demo_url: project.demo_url,
    video_url: project.video_url,
    slides_url: project.slides_url,
  };
}

export function ProyectoScreen() {
  const ejemplo = useSearchParams().get("ejemplo") ?? "propio";
  return <ProyectoBody key={ejemplo} />;
}

function ProyectoBody() {
  const params = useSearchParams();
  const ejemplo = params.get("ejemplo");
  const demo = useDemo();
  const closedByDate = isSubmissionsClosed(new Date());
  const exampleDraft = ejemplo === "borrador";
  const exampleSent = ejemplo === "enviado";
  const example = exampleDraft || exampleSent;

  const source: Project = exampleSent
    ? { ...emptyProject("equipo-ejemplo"), status: "submitted" }
    : exampleDraft
      ? emptyProject("equipo-ejemplo")
      : (demo.project ?? emptyProject(demo.team?.id ?? "equipo-propio"));

  const [draft, setDraft] = useState<ProjectFields | null>(null);
  const [exampleStatus, setExampleStatus] = useState<Project["status"] | null>(
    null,
  );
  const [exampleSentAt, setExampleSentAt] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [localNotice, setLocalNotice] = useState<string | null>(null);
  const fields = draft ?? fieldsFrom(source);
  const status = example
    ? (exampleStatus ?? source.status)
    : (demo.project?.status ?? "draft");
  const submittedAt = example
    ? (exampleSentAt ?? source.submitted_at)
    : (demo.project?.submitted_at ?? null);

  if (!demo.ready) {
    return (
      <div className="page">
        <p className="wrap">Cargando…</p>
      </div>
    );
  }
  if (demo.profile && demo.profile.role !== "participant") {
    return (
      <div className="page">
        <div className="wrap">
          <h1 className="page-title">Mi proyecto</h1>
          <Alert tone="info" title="Jueces y admins no entregan proyectos.">
            Podés ver los enviados en la galería. El rol de ejemplo se cambia al
            pie de la página.
          </Alert>
          <Link className="btn btn-secondary" href="/proyectos">
            Ver proyectos
          </Link>
        </div>
      </div>
    );
  }
  if (!example && !demo.team) {
    return (
      <div className="page">
        <div className="wrap">
          <h1 className="page-title">Mi proyecto</h1>
          <p className="lead">
            Para entregar un proyecto tenés que estar en un equipo. Creá uno o
            unite con un código.
          </p>
          <div className="btn-row">
            <Link className="btn btn-primary" href="/equipo">
              Ir a mi equipo
            </Link>
            <Link className="btn btn-ghost" href="/proyecto?ejemplo=borrador">
              Ver el borrador de ejemplo
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const closed = closedByDate && !example;
  const teamName = example
    ? "Nombre del equipo"
    : (demo.team?.name ?? "Nombre del equipo");
  const memberCount = example
    ? exampleTeam("completo").members.length
    : (demo.team?.members.length ?? 0);
  const liveGaps = projectGaps(fields, memberCount);
  const missing = new Set(liveGaps);

  function update(key: keyof ProjectFields, value: string) {
    setDraft({ ...fields, [key]: value });
  }

  function onSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (closed) return;
    if (example) {
      setLocalNotice("En la vista de ejemplo el borrador no se guarda.");
      setErrors({});
      return;
    }
    setErrors(demo.saveProject(fields));
  }

  function onSubmit() {
    if (closed) return;
    if (example) {
      if (liveGaps.length > 0) {
        setLocalNotice(
          "Todavía no se puede enviar. Revisá la lista de lo que falta.",
        );
        return;
      }
      setExampleStatus("submitted");
      setExampleSentAt(new Date().toISOString());
      setLocalNotice("En la vista de ejemplo el envío no queda guardado.");
      return;
    }
    const result = demo.submitProject(fields);
    setErrors(result.errors);
  }

  const sent = status === "submitted";

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">
          Mi proyecto ·{" "}
          {sent ? (
            <span className="badge badge-sent">Enviado</span>
          ) : (
            <span className="badge badge-draft">Borrador</span>
          )}
        </p>
        <h1 className="page-title">
          {fields.name.trim() || "Nombre del proyecto"}
        </h1>
        <p className="lead">
          Equipo{" "}
          <Link href={example ? "/equipo?ejemplo=completo" : "/equipo"}>
            {teamName}
          </Link>
          .{" "}
          {sent
            ? `La fecha del último envío ${submittedAt ? `es ${formatCostaRica(submittedAt)}` : "se muestra aquí cuando exista"}. Se puede seguir editando y reenviando hasta el cierre.`
            : "Cualquier integrante puede editar. Para enviar hacen falta nombre, problema, solución, una URL válida del repositorio y un equipo de 3 a 6 personas."}
        </p>
        <Countdown />
        {example ? (
          <p className="hint">
            Vista de ejemplo. No cambia el proyecto que tengas guardado.
          </p>
        ) : null}
        {closed ? (
          <Alert tone="info" title="Las entregas ya cerraron.">
            El proyecto quedó en solo lectura.
          </Alert>
        ) : null}
        {sent && !closed ? (
          <Alert tone="ok" title="El proyecto está enviado.">
            Hasta las 23:59 del 11 de diciembre, hora de Costa Rica, se puede
            actualizar la entrega. Después del cierre ya no se edita.
          </Alert>
        ) : null}
        {localNotice ? <Alert tone="info" title={localNotice} /> : null}
        {demo.notice && !example ? (
          <Alert tone="ok" title={demo.notice} />
        ) : null}
        {errors.form ? <Alert tone="error" title={errors.form} /> : null}
        <div className={sent ? "" : "split split-main"}>
          <form method="post" action="#" onSubmit={onSave}>
            <div className="field">
              <label htmlFor="pr-nombre">
                Nombre del proyecto{" "}
                {sent ? null : <span className="req">*</span>}
              </label>
              <input
                id="pr-nombre"
                name="name"
                type="text"
                value={fields.name}
                placeholder="Nombre del proyecto"
                disabled={closed}
                onChange={(event) => update("name", event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="pr-prob">
                Problema {sent ? null : <span className="req">*</span>}
              </label>
              <textarea
                id="pr-prob"
                name="problem"
                value={fields.problem}
                required={!sent}
                placeholder="El problema que ataca el proyecto."
                disabled={closed}
                onChange={(event) => update("problem", event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="pr-sol">
                Solución {sent ? null : <span className="req">*</span>}
              </label>
              <textarea
                id="pr-sol"
                name="solution"
                value={fields.solution}
                required={!sent}
                placeholder="La solución propuesta."
                disabled={closed}
                onChange={(event) => update("solution", event.target.value)}
              />
            </div>
            <div
              className={`field${errors.repo_url || (!sent && !fields.repo_url) ? " has-error" : ""}`}
            >
              <label htmlFor="pr-repo">
                URL del repositorio{" "}
                {sent ? null : <span className="req">*</span>}
              </label>
              <input
                id="pr-repo"
                name="repo_url"
                type="url"
                value={fields.repo_url}
                placeholder="https://"
                disabled={closed}
                {...fieldErrorProps(
                  "pr-repo-err",
                  errors.repo_url ||
                    (!sent && liveGaps.includes("Repositorio con URL válida")
                      ? "Falta una URL válida del repositorio. Sin esto no se puede enviar."
                      : undefined),
                )}
                onChange={(event) => update("repo_url", event.target.value)}
              />
              <ErrorText id="pr-repo-err">
                {errors.repo_url ||
                  (!sent && liveGaps.includes("Repositorio con URL válida")
                    ? "Falta una URL válida del repositorio. Sin esto no se puede enviar."
                    : null)}
              </ErrorText>
            </div>
            <div className={`field${errors.demo_url ? " has-error" : ""}`}>
              <label htmlFor="pr-demo">Demo</label>
              <input
                id="pr-demo"
                name="demo_url"
                type="url"
                value={fields.demo_url}
                placeholder="https://"
                disabled={closed}
                {...fieldErrorProps("pr-demo-err", errors.demo_url)}
                onChange={(event) => update("demo_url", event.target.value)}
              />
              <ErrorText id="pr-demo-err">{errors.demo_url}</ErrorText>
            </div>
            <div className={`field${errors.video_url ? " has-error" : ""}`}>
              <label htmlFor="pr-video">Video (YouTube, Loom o Drive)</label>
              <input
                id="pr-video"
                name="video_url"
                type="url"
                value={fields.video_url}
                placeholder="https://"
                disabled={closed}
                {...fieldErrorProps("pr-video-err", errors.video_url)}
                onChange={(event) => update("video_url", event.target.value)}
              />
              <span className="hint">
                No se suben videos a la plataforma, solo el link.
              </span>
              <ErrorText id="pr-video-err">{errors.video_url}</ErrorText>
            </div>
            <div className={`field${errors.slides_url ? " has-error" : ""}`}>
              <label htmlFor="pr-slides">Diapositivas</label>
              <input
                id="pr-slides"
                name="slides_url"
                type="url"
                value={fields.slides_url}
                placeholder="https://"
                disabled={closed}
                {...fieldErrorProps("pr-slides-err", errors.slides_url)}
                onChange={(event) => update("slides_url", event.target.value)}
              />
              <ErrorText id="pr-slides-err">{errors.slides_url}</ErrorText>
            </div>
            {closed ? null : (
              <div className="btn-row">
                {sent ? (
                  <button
                    className="btn btn-primary"
                    type="button"
                    onClick={onSubmit}
                  >
                    Guardar y reenviar
                  </button>
                ) : (
                  <>
                    <button className="btn btn-secondary" type="submit">
                      Guardar borrador
                    </button>
                    <button
                      className="btn btn-primary"
                      type="button"
                      onClick={onSubmit}
                      disabled={missing.size > 0}
                    >
                      Enviar
                    </button>
                  </>
                )}
                {sent ? (
                  <Link className="btn btn-ghost" href="/proyectos/mi-proyecto">
                    Ver como se ve en la galería
                  </Link>
                ) : null}
              </div>
            )}
            {sent || closed ? null : (
              <p className="hint">
                El botón Enviar se activa cuando el equipo tiene de 3 a 6
                personas y están el nombre, el problema, la solución y el
                repositorio.
              </p>
            )}
          </form>
          {sent ? null : (
            <aside>
              <div className="card">
                <p className="kicker">Para enviar falta</p>
                <ul className="check-list">
                  {checklist.map((item) => {
                    const ok = !missing.has(item);
                    return (
                      <li key={item}>
                        <span
                          className={`mark ${ok ? "mark-yes" : "mark-no"}`}
                          aria-hidden="true"
                        >
                          {ok ? "ok" : "—"}
                        </span>
                        {item}
                      </li>
                    );
                  })}
                </ul>
                {liveGaps.length > 0 ? (
                  <p className="hint">
                    Para enviar todavía falta: {liveGaps.join(", ")}.
                  </p>
                ) : (
                  <p className="hint">Ya podés enviar el proyecto.</p>
                )}
                <p className="hint">
                  Demo, video y diapositivas son opcionales, pero entran en el
                  criterio de Presentación (pitch, demo, video y slides).
                </p>
              </div>
            </aside>
          )}
        </div>
        <ExampleNav
          links={[
            { href: "/proyecto", label: "Tu proyecto" },
            { href: "/proyecto?ejemplo=borrador", label: "Borrador" },
            { href: "/proyecto?ejemplo=enviado", label: "Enviado" },
          ]}
        />
      </div>
    </div>
  );
}
