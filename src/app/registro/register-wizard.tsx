"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import {
  completeOnboardingAction,
  googleOnboardingAction,
  registerAction,
} from "@/app/actions/auth";
import { DevBadge } from "@/components/dev-badge";
import { GoogleIcon } from "@/components/google-icon";
import { SubmitButton } from "@/components/submit-button";
import { idleState } from "@/lib/forms";
import {
  DEV_QUESTIONS,
  EXPERIENCE_LEVELS,
  experienceLevelLabel,
  isDevAnswerCorrect,
  isDevQuizCorrect,
  type DevQuestionId,
} from "@/lib/profiles/experience";
import { MAX_STACK, STACK_GROUPS } from "@/lib/profiles/stack";
import { PHOTO_ACCEPT, photoError } from "@/lib/profiles/validation";
import { Field } from "./register-form";

const STEPS = [
  {
    title: "Tu cuenta",
    lead: "Entrá con Google o creá tu cuenta con correo y contraseña.",
  },
  {
    title: "¿Cómo te llamás?",
    lead: "Tu nombre y una foto opcional. Esto va a ser tu Builder Passport.",
  },
  {
    title: "Contanos sobre ti",
    lead: "Una respuesta corta para tu bio. Después la podés editar.",
  },
  {
    title: "Tu experiencia",
    lead: "No hay respuestas malas. Nos ayuda a armar mejores equipos.",
  },
  {
    title: "Tu stack",
    lead: "Elegí las herramientas y habilidades que querés mostrar en tu pasaporte.",
  },
];

const QUIZ_INFO =
  "Respondé tres preguntas. Si las tres están bien, ganás una insignia.";

function QuizQuestionText({ id }: { id: DevQuestionId }) {
  if (id === "boolean") {
    return (
      <>
        ¿Qué es{" "}
        <code className="quiz-code">
          <span className="tok-blue">TRUE</span>/
          <span className="tok-green">FALSE</span>
        </code>
        ?
      </>
    );
  }

  if (id === "loop") {
    return (
      <>
        ¿Qué es{" "}
        <code className="quiz-code">
          <span className="tok-violet">for</span>{" "}
          <span className="tok-green">i</span>{" "}
          <span className="tok-muted">in</span>{" "}
          <span className="tok-blue">range</span>(n)
        </code>
        ?
      </>
    );
  }

  return (
    <>
      ¿Qué es <span className="tok-green">&quot;</span>
      <span className="tok-blue">Hello World</span>
      <span className="tok-green">&quot;</span>?
    </>
  );
}

type Values = {
  name: string;
  email: string;
  password: string;
  username: string;
  bio: string;
  experience: string;
  consent: boolean;
};

export function RegisterWizard({
  initialName = "",
  initialEmail = "",
  oauth = false,
  googleEnabled = false,
  photoUploadEnabled = false,
}: {
  initialName?: string;
  initialEmail?: string;
  oauth?: boolean;
  googleEnabled?: boolean;
  photoUploadEnabled?: boolean;
}) {
  const submitAction = oauth ? completeOnboardingAction : registerAction;
  const [state, action] = useActionState(submitAction, idleState);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({
    name: initialName,
    email: initialEmail,
    password: "",
    username: "",
    bio: "",
    experience: "",
    consent: false,
  });
  const [answers, setAnswers] = useState<Record<DevQuestionId, string>>({
    boolean: "",
    loop: "",
    hello: "",
  });
  const [skills, setSkills] = useState<string[]>([]);
  const [stackQuery, setStackQuery] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [photoIssue, setPhotoIssue] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const [quizOpen, setQuizOpen] = useState(true);
  const [infoOpen, setInfoOpen] = useState(false);
  const wizardRef = useRef<HTMLDivElement>(null);
  const [trackedState, setTrackedState] = useState(state);
  const [focusId, setFocusId] = useState<string | null>(null);
  const [stepClientErrors, setStepClientErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const quizCorrect = isDevQuizCorrect(answers);
  const correctCount = DEV_QUESTIONS.filter((question) =>
    isDevAnswerCorrect(question.id, answers[question.id]),
  ).length;
  const currentIndex = DEV_QUESTIONS.findIndex(
    (question) => !isDevAnswerCorrect(question.id, answers[question.id]),
  );
  const currentQuestion =
    currentIndex === -1 ? null : DEV_QUESTIONS[currentIndex];

  const stepValid = [
    oauth || (/.+@.+\..+/.test(values.email) && values.password.length >= 8),
    values.name.trim().length >= 2,
    values.bio.length <= 280,
    Boolean(values.experience) &&
      (values.experience !== "expert" || quizCorrect),
    skills.length >= 1,
  ][step];

  function setField<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  if (state !== trackedState) {
    setTrackedState(state);
    const errors = state.fieldErrors ?? {};
    const keys = Object.keys(errors).filter((key) => errors[key]);
    if (keys.length > 0) {
      const stepFor = (key: string) => {
        if (key === "email" || key === "password" || key === "username")
          return 0;
        if (key === "name" || key === "photo") return 1;
        if (key === "bio") return 2;
        if (key === "experience" || key.startsWith("dev")) return 3;
        return 4;
      };
      const target = Math.min(...keys.map(stepFor));
      setStep(target);
      const field = keys.find((key) => stepFor(key) === target) ?? keys[0];
      setFocusId(
        field === "bio"
          ? "bio"
          : field === "photo"
            ? "photo"
            : `field-${field}`,
      );
    }
  }

  useEffect(() => {
    if (state.status !== "error") return;
    const target = focusId ?? "wizard-error";
    document.getElementById(target)?.focus();
  }, [focusId, state]);

  function goTo(next: number) {
    if (step === 0 && next > step && !oauth) {
      const nextErrors: { email?: string; password?: string } = {};
      if (!/.+@.+\..+/.test(values.email)) {
        nextErrors.email = "Escribí un correo válido.";
      }
      if (values.password.length < 8) {
        nextErrors.password = "La contraseña debe tener al menos 8 caracteres.";
      }
      setStepClientErrors(nextErrors);
      if (nextErrors.email || nextErrors.password) {
        const id = nextErrors.email ? "field-email" : "field-password";
        window.requestAnimationFrame(() =>
          document.getElementById(id)?.focus(),
        );
        return;
      }
    }
    if (step === 1 && next > step) {
      const file = photoInputRef.current?.files?.[0];
      if (file) {
        const issue = photoError(file);
        if (issue) {
          setPhotoIssue(issue);
          window.requestAnimationFrame(() => photoInputRef.current?.focus());
          return;
        }
      } else if (photoIssue) {
        setPhotoIssue(null);
      }
    }
    setStepClientErrors({});
    setStep(Math.min(STEPS.length - 1, Math.max(0, next)));
    wizardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function toggleSkill(skill: string) {
    setSkills((current) => {
      if (current.includes(skill)) {
        return current.filter((item) => item !== skill);
      }
      if (current.length >= MAX_STACK) return current;
      return [...current, skill];
    });
  }

  function onPhotoChange(file: File | null) {
    if (preview) URL.revokeObjectURL(preview);
    if (!file) {
      setPhoto(null);
      setPreview(null);
      setPhotoIssue(null);
      return;
    }
    const issue = photoError(file);
    if (issue) {
      setPhoto(null);
      setPreview(null);
      setPhotoIssue(issue);
      return;
    }
    setPhotoIssue(null);
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const file = photoInputRef.current?.files?.[0] ?? photo;
    if (!file) return;
    const issue = photoError(file);
    if (!issue) return;
    event.preventDefault();
    setPhotoIssue(issue);
    setStep(1);
    window.requestAnimationFrame(() => photoInputRef.current?.focus());
  }

  const filteredGroups = STACK_GROUPS.map((group) => ({
    ...group,
    skills: group.skills.filter((skill) =>
      skill.toLowerCase().includes(stackQuery.trim().toLowerCase()),
    ),
  })).filter((group) => group.skills.length > 0);

  return (
    <div className="onboarding-shell" ref={wizardRef}>
      <aside
        className="wizard-preview"
        aria-label="Vista previa de tu pasaporte"
      >
        <div className="passport-preview">
          <div className="passport-top">
            <Image
              src="/brand/logo-horizontal-ink.svg"
              alt="ZEEK"
              width={120}
              height={46}
              unoptimized
              className="passport-logo logo-light"
            />
            <Image
              src="/brand/logo-horizontal-verde.svg"
              alt=""
              width={120}
              height={46}
              unoptimized
              className="passport-logo logo-dark"
            />
            <span>Builder Passport</span>
          </div>

          <div className="passport-body">
            <div
              className="passport-avatar"
              style={
                preview ? { backgroundImage: `url(${preview})` } : undefined
              }
              aria-hidden="true"
            >
              {!preview ? (
                <span>{values.name.trim().charAt(0) || "?"}</span>
              ) : null}
            </div>

            <p className="passport-name">{values.name.trim() || "Tu nombre"}</p>
            <p className="passport-user">
              @{values.username.trim() || "tuusuario"}
            </p>

            <div className="passport-badges">
              {values.experience && !quizCorrect ? (
                <span className="badge badge-sent">
                  {experienceLevelLabel(values.experience)}
                </span>
              ) : null}
              {quizCorrect ? <DevBadge /> : null}
            </div>

            {values.bio.trim() ? (
              <p className="passport-bio">{values.bio.trim()}</p>
            ) : (
              <p className="passport-bio placeholder-text">
                Tu bio aparece acá.
              </p>
            )}

            {skills.length > 0 ? (
              <div className="chips">
                {skills.slice(0, 6).map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
                {skills.length > 6 ? (
                  <span className="chip">+{skills.length - 6}</span>
                ) : null}
              </div>
            ) : (
              <p className="hint">Tu stack se va a ver acá.</p>
            )}
          </div>

          <p className="passport-foot">Builder Challenge IID 2026 · ZEEK</p>
        </div>
      </aside>

      <form
        action={action}
        onSubmit={onSubmit}
        className="wizard-card"
        style={{
          backdropFilter: "blur(20px) saturate(140%)",
          WebkitBackdropFilter: "blur(20px) saturate(140%)",
        }}
      >
        {state.status === "error" && state.message ? (
          <div
            id="wizard-error"
            className="alert alert-error"
            role="alert"
            tabIndex={-1}
          >
            <strong>No pudimos crear tu pasaporte</strong>
            {state.message}
          </div>
        ) : null}

        <div className="wizard-progress">
          <div className="wizard-progress-bar">
            <span style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
          </div>
          <p className="kicker">
            Paso {step + 1} de {STEPS.length} · {STEPS[step].title}
          </p>
        </div>

        <div className="wizard-step" hidden={step !== 1}>
          <h2 className="wizard-title">{STEPS[1].title}</h2>
          <p className="lead">{STEPS[1].lead}</p>

          <Field
            label="Nombre"
            name="name"
            autoComplete="name"
            placeholder="Tu nombre"
            value={values.name}
            onChange={(event) => setField("name", event.target.value)}
            required
            error={state.fieldErrors?.name}
          />

          <div className="photo-picker">
            <div
              className="photo-preview"
              style={
                preview ? { backgroundImage: `url(${preview})` } : undefined
              }
              aria-hidden="true"
            />
            <div>
              <p className="list-title">Foto de perfil (opcional)</p>
              <p className="hint" id="photo-hint">
                JPG, PNG o WebP · máximo 2 MB. Podés cambiarla después.
              </p>
              <label className="btn btn-secondary btn-sm" htmlFor="photo">
                Elegir foto
              </label>
              <input
                ref={photoInputRef}
                id="photo"
                type="file"
                name="photo"
                accept={PHOTO_ACCEPT}
                className="visually-hidden"
                aria-invalid={Boolean(photoIssue || state.fieldErrors?.photo)}
                aria-describedby={
                  photoIssue || state.fieldErrors?.photo
                    ? "photo-hint photo-error"
                    : "photo-hint"
                }
                onChange={(event) =>
                  onPhotoChange(event.target.files?.[0] ?? null)
                }
              />
              {photo ? <span className="hint">{photo.name}</span> : null}
              {photoIssue || state.fieldErrors?.photo ? (
                <span id="photo-error" className="error-text" role="alert">
                  {photoIssue || state.fieldErrors?.photo}
                </span>
              ) : null}
              {photo && !photoUploadEnabled ? (
                <span className="error-text">
                  La foto no se va a guardar: la subida todavía no está
                  configurada. El perfil se crea igual.
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <div className="wizard-step" hidden={step !== 0}>
          <h2 className="wizard-title">{STEPS[0].title}</h2>
          <p className="lead">{STEPS[0].lead}</p>

          {oauth ? (
            <div className="oauth-card">
              <p className="kicker">Cuenta de Google conectada</p>
              <p className="list-title">{values.email}</p>
              <p className="hint">
                Ya creamos tu cuenta. Solo falta completar tu pasaporte.
              </p>
            </div>
          ) : (
            <>
              <Field
                label="Correo"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="tu@correo.com"
                value={values.email}
                onChange={(event) => setField("email", event.target.value)}
                required
                spellCheck={false}
                error={state.fieldErrors?.email || stepClientErrors.email}
              />
              <Field
                label="Contraseña"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={values.password}
                onChange={(event) => setField("password", event.target.value)}
                required
                hint="Mínimo 8 caracteres."
                error={state.fieldErrors?.password || stepClientErrors.password}
              />
            </>
          )}

          <Field
            label="Usuario (opcional)"
            name="username"
            autoComplete="username"
            placeholder="tuusuario"
            spellCheck={false}
            value={values.username}
            onChange={(event) => setField("username", event.target.value)}
            hint="Único. Se usa en tu perfil público."
            error={state.fieldErrors?.username}
          />

          {!oauth ? (
            <>
              <div className="login-divider" aria-hidden="true">
                <span>o</span>
              </div>
              <button
                type="submit"
                formAction={googleOnboardingAction}
                formNoValidate
                className="btn login-google"
                disabled={!googleEnabled}
                title={
                  googleEnabled
                    ? "Continuar con Google"
                    : "Google se activa cuando existan las credenciales"
                }
              >
                <GoogleIcon />
                Continuar con Google
              </button>
              {!googleEnabled ? (
                <p className="hint">
                  Google se activa cuando existan las credenciales. Mientras
                  tanto, creá la cuenta con correo y contraseña.
                </p>
              ) : null}
            </>
          ) : null}
        </div>

        <div className="wizard-step" hidden={step !== 2}>
          <h2 className="wizard-title">{STEPS[2].title}</h2>
          <p className="lead">{STEPS[2].lead}</p>

          <div className="field">
            <label htmlFor="bio">Bio</label>
            <textarea
              id="bio"
              name="bio"
              maxLength={280}
              rows={4}
              placeholder="Ejemplo: construyo productos con IA y me gusta resolver problemas de comunidad."
              value={values.bio}
              onChange={(event) => setField("bio", event.target.value)}
              aria-invalid={Boolean(state.fieldErrors?.bio)}
              aria-describedby={
                state.fieldErrors?.bio ? "bio-hint bio-error" : "bio-hint"
              }
            />
            <span className="hint" id="bio-hint">
              Respuesta corta · {values.bio.length}/280 caracteres.
            </span>
            {state.fieldErrors?.bio ? (
              <span id="bio-error" className="error-text">
                {state.fieldErrors.bio}
              </span>
            ) : null}
          </div>
        </div>

        <div className="wizard-step" hidden={step !== 3}>
          <h2 className="wizard-title">{STEPS[3].title}</h2>
          <p className="lead">{STEPS[3].lead}</p>

          <div className="level-grid">
            {EXPERIENCE_LEVELS.map((level) => (
              <label
                key={level.value}
                className={`level-card ${
                  values.experience === level.value ? "is-selected" : ""
                }`}
                onClick={(event) => {
                  if (
                    level.value === "expert" &&
                    values.experience === "expert"
                  ) {
                    event.preventDefault();
                    setQuizOpen((value) => !value);
                  }
                }}
              >
                <input
                  type="radio"
                  name="experience"
                  value={level.value}
                  checked={values.experience === level.value}
                  onChange={() => {
                    setField("experience", level.value);
                    if (level.value === "expert") setQuizOpen(true);
                  }}
                  className="visually-hidden"
                />
                <span className="level-radio" aria-hidden="true" />
                <span>
                  <span className="level-name">{level.label}</span>
                  <span className="level-desc">{level.description}</span>
                </span>
              </label>
            ))}
          </div>
          {state.fieldErrors?.experience ? (
            <span id="experience-error" className="error-text" role="alert">
              {state.fieldErrors.experience}
            </span>
          ) : null}

          {values.experience === "expert" && quizOpen ? (
            <div className="quiz-box">
              <div className="quiz-head">
                <span className="quiz-dots" aria-hidden="true">
                  {DEV_QUESTIONS.map((question, index) => (
                    <span
                      key={question.id}
                      className={`quiz-dot ${
                        index < correctCount
                          ? "is-done"
                          : index === currentIndex
                            ? "is-current"
                            : ""
                      }`}
                    />
                  ))}
                </span>

                <span className="visually-hidden">
                  {currentQuestion
                    ? `Pregunta ${currentIndex + 1} de ${DEV_QUESTIONS.length}`
                    : ""}
                </span>
              </div>

              {currentQuestion ? (
                <div key={currentQuestion.id} className="quiz-question">
                  <div className="field quiz-field">
                    <div className="quiz-question-head">
                      {currentIndex === 0 ? (
                        <span
                          className={`info-tip ${infoOpen ? "is-open" : ""}`}
                        >
                          <button
                            type="button"
                            className="info-tip-button"
                            aria-expanded={infoOpen}
                            aria-label={QUIZ_INFO}
                            onClick={() => setInfoOpen((value) => !value)}
                          >
                            i
                          </button>
                          <span className="info-tip-text" role="tooltip">
                            {QUIZ_INFO}
                          </span>
                        </span>
                      ) : null}
                      <label htmlFor={`dev-${currentQuestion.id}`}>
                        <QuizQuestionText id={currentQuestion.id} />
                      </label>
                    </div>
                    <div className="quiz-input">
                      <input
                        id={`dev-${currentQuestion.id}`}
                        type="text"
                        placeholder={currentQuestion.placeholder}
                        value={answers[currentQuestion.id]}
                        aria-invalid={
                          answers[currentQuestion.id].trim().length >= 2 &&
                          !isDevAnswerCorrect(
                            currentQuestion.id,
                            answers[currentQuestion.id],
                          )
                        }
                        aria-describedby={
                          answers[currentQuestion.id].trim().length >= 2 &&
                          !isDevAnswerCorrect(
                            currentQuestion.id,
                            answers[currentQuestion.id],
                          )
                            ? `dev-${currentQuestion.id}-error`
                            : undefined
                        }
                        onChange={(event) => {
                          setInfoOpen(false);
                          setAnswers((current) => ({
                            ...current,
                            [currentQuestion.id]: event.target.value,
                          }));
                        }}
                      />
                    </div>
                    {answers[currentQuestion.id].trim().length >= 2 &&
                    !isDevAnswerCorrect(
                      currentQuestion.id,
                      answers[currentQuestion.id],
                    ) ? (
                      <span
                        id={`dev-${currentQuestion.id}-error`}
                        className="error-text"
                      >
                        Casi. Probá otra vez.
                      </span>
                    ) : null}
                  </div>
                </div>
              ) : (
                <div className="quiz-success">
                  <DevBadge interactive={false} />
                  <span>Insignia obtenida</span>
                </div>
              )}

              {DEV_QUESTIONS.map((question) => (
                <input
                  key={question.id}
                  type="hidden"
                  name={`dev_${question.id}`}
                  value={answers[question.id]}
                />
              ))}
            </div>
          ) : null}
        </div>

        <div className="wizard-step" hidden={step !== 4}>
          <h2 className="wizard-title">{STEPS[4].title}</h2>
          <p className="lead">{STEPS[4].lead}</p>

          <div className="field">
            <label htmlFor="stack-search">Buscar en la lista</label>
            <input
              id="stack-search"
              type="search"
              value={stackQuery}
              onChange={(event) => setStackQuery(event.target.value)}
              placeholder="React, Python, Figma…"
            />
          </div>

          <p className="meter">
            Elegidas: {skills.length} de {MAX_STACK}
          </p>

          <div className="stack-groups">
            {filteredGroups.map((group) => (
              <div key={group.name} className="stack-group">
                <p className="kicker">{group.name}</p>
                <div className="stack-chips">
                  {group.skills.map((skill) => {
                    const selected = skills.includes(skill);
                    return (
                      <button
                        key={skill}
                        type="button"
                        className={`stack-chip ${selected ? "is-selected" : ""}`}
                        aria-pressed={selected}
                        onClick={() => toggleSkill(skill)}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {filteredGroups.length === 0 ? (
            <p className="hint">
              No encontramos esa habilidad. Probá con otra.
            </p>
          ) : null}

          <input type="hidden" name="skills" value={skills.join(",")} />

          <div className="check">
            <input
              id="consent"
              type="checkbox"
              name="consent"
              checked={values.consent}
              onChange={(event) => setField("consent", event.target.checked)}
            />
            <label htmlFor="consent">
              Acepto que ZEEK comparta mis datos de perfil con patrocinadores
              del challenge. Esto se puede cambiar después en el perfil.
            </label>
          </div>
          <p className="hint">
            Al crear tu cuenta aceptás los{" "}
            <Link href="/terminos" target="_blank" rel="noreferrer noopener">
              Términos de uso
            </Link>{" "}
            y la{" "}
            <Link href="/privacidad" target="_blank" rel="noreferrer noopener">
              Política de privacidad
            </Link>
            .
          </p>
        </div>

        <div className="wizard-nav">
          {step > 0 ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => goTo(step - 1)}
            >
              Atrás
            </button>
          ) : (
            <span />
          )}

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              className="btn btn-primary"
              disabled={step !== 0 && !stepValid}
              onClick={() => goTo(step + 1)}
            >
              Continuar
            </button>
          ) : (
            <SubmitButton pendingText="Creando tu pasaporte…">
              Crear mi pasaporte
            </SubmitButton>
          )}
        </div>
      </form>
    </div>
  );
}
