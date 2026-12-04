"use client";

import { useState } from "react";

export function InviteCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <code className="border-border bg-background rounded-lg border px-3 py-2 font-mono text-lg tracking-[0.3em]">
        {code}
      </code>
      <button
        type="button"
        onClick={copy}
        className="border-border hover:border-zeek-violet rounded-lg border px-3 py-2 text-sm font-semibold"
      >
        {copied ? "Copiado" : "Copiar código"}
      </button>
    </div>
  );
}
