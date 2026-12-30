import type { ReactNode } from "react";

export function EmptyState({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="card">
      <p className="list-title">{title}</p>
      {children ? <p className="list-sub">{children}</p> : null}
    </div>
  );
}
