"use client";

import {
  useSyncExternalStore,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { regenerateCodeAction } from "@/app/equipo/actions";

const NOTICES: Record<string, string> = {
  leave: "Saliste del equipo.",
  remove: "Sacaste a la persona del equipo.",
  regenerate: "Código regenerado. El link anterior ya no funciona.",
};

let teamNotice: string | null = null;
let teamNoticeRead = false;
const teamNoticeListeners = new Set<() => void>();

function publishTeamNotice(key: string) {
  sessionStorage.setItem("zeek-team-notice", key);
  teamNotice = NOTICES[key] ?? null;
  teamNoticeRead = true;
  teamNoticeListeners.forEach((listener) => listener());
}

function subscribeTeamNotice(listener: () => void) {
  teamNoticeListeners.add(listener);
  const timer = window.setTimeout(() => {
    const key = sessionStorage.getItem("zeek-team-notice");
    if (!key) return;
    sessionStorage.removeItem("zeek-team-notice");
    teamNotice = NOTICES[key] ?? null;
    teamNoticeRead = true;
    listener();
  }, 0);
  return () => {
    window.clearTimeout(timer);
    teamNoticeListeners.delete(listener);
  };
}

export function TeamNotice() {
  const message = useSyncExternalStore(
    subscribeTeamNotice,
    () => (teamNoticeRead ? teamNotice : null),
    () => null,
  );
  if (!message) return null;
  return (
    <p className="hint" role="status">
      {message}
    </p>
  );
}

export function ConfirmSubmit({
  action,
  confirmText,
  notice,
  children,
}: {
  action: (formData: FormData) => unknown;
  confirmText: string;
  notice: keyof typeof NOTICES;
  children: ReactNode;
}) {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    if (!window.confirm(confirmText)) {
      event.preventDefault();
      return;
    }
    publishTeamNotice(notice);
  }

  return (
    <form
      action={async (formData) => {
        await action(formData);
      }}
      onSubmit={onSubmit}
    >
      {children}
    </form>
  );
}

export function InviteCode({
  code,
  canRegenerate = false,
}: {
  code: string;
  canRegenerate?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const link = `${window.location.origin}/equipo/unirse/${code}`;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-box">
      <div>
        <p className="kicker" style={{ margin: "0 0 0.25rem" }}>
          Código de invitación
        </p>
        <code>{code}</code>
      </div>
      <div className="btn-row">
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={copy}
          aria-live="polite"
        >
          {copied ? "Copiado" : "Copiá el link"}
        </button>
        {canRegenerate ? (
          <ConfirmSubmit
            action={regenerateCodeAction}
            confirmText="¿Regenerar el código? El link de invitación anterior deja de funcionar."
            notice="regenerate"
          >
            <button className="btn btn-ghost btn-sm" type="submit">
              Regenerar código
            </button>
          </ConfirmSubmit>
        ) : null}
      </div>
    </div>
  );
}
