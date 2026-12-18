import Link from "next/link";
import type { ReactNode } from "react";

/** Fila de proyecto en una lista, con un badge opcional a la izquierda. */
export function ProjectListItem({
  href,
  name,
  teamName,
  summary,
  badge,
}: {
  href: string;
  name: string;
  teamName: string;
  summary?: string | null;
  badge?: ReactNode;
}) {
  return (
    <article className="list-row">
      {badge}
      <div>
        <h2 className="list-title">
          <Link href={href}>{name || "Proyecto sin nombre"}</Link>
        </h2>
        <p className="list-sub">{teamName}</p>
        {summary ? <p className="list-sub">{summary}</p> : null}
      </div>
    </article>
  );
}
