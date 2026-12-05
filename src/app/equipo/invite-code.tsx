"use client";

import { useState } from "react";

export function InviteCode({ code }: { code: string }) {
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
      <button type="button" className="btn btn-secondary btn-sm" onClick={copy}>
        {copied ? "Copiado" : "Copiá el link"}
      </button>
    </div>
  );
}
