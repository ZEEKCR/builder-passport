import type { ReactNode } from "react";

const silhouette = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <circle cx="12" cy="8" r="3.2" />
    <path d="M5 19.2c0-3.3 3.1-5.7 7-5.7s7 2.4 7 5.7v.8H5v-.8z" />
  </svg>
);

/** Ícono de aviso: decorativo, el título ya dice qué pasó. */
const warningIcon = (
  <svg
    className="alert-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5" />
    <path d="M12 7.5v.01" />
  </svg>
);

export function Avatar({
  large = false,
  photo,
}: {
  large?: boolean;
  photo?: string | null;
}) {
  if (photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className={large ? "avatar avatar-lg" : "avatar"}
        src={photo}
        alt=""
        width={large ? 72 : 40}
        height={large ? 72 : 40}
      />
    );
  }
  return (
    <span
      className={
        large ? "avatar avatar-empty avatar-lg" : "avatar avatar-empty"
      }
    >
      {silhouette}
    </span>
  );
}

export function Alert({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "ok" | "error" | "warning";
  title: string;
  children?: ReactNode;
}) {
  const toneClass =
    tone === "ok"
      ? "alert-ok"
      : tone === "error"
        ? "alert-error"
        : tone === "warning"
          ? "alert-warning"
          : "alert-info";
  return (
    <div
      className={`alert ${toneClass}`}
      role={tone === "error" ? "alert" : "status"}
    >
      {tone === "warning" ? (
        <strong>
          {warningIcon}
          {title}
        </strong>
      ) : (
        <strong>{title}</strong>
      )}
      {children}
    </div>
  );
}

export function fieldErrorProps(id: string, message?: string) {
  if (!message) return {};
  return {
    "aria-invalid": true as const,
    "aria-describedby": id,
  };
}

export function ErrorText({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  if (!children) return null;
  return (
    <p className="error-text" id={id}>
      {children}
    </p>
  );
}
