"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDemo } from "@/components/demo-provider";
import { Alert, ErrorText } from "@/components/ui";
import { SAMPLE_INVITE_CODE, sampleJoinTeam } from "@/mocks/fixtures";

export function UnirseScreen({ codigo }: { codigo: string }) {
  const demo = useDemo();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const normalized = codigo.trim().toUpperCase();
  const known = normalized === SAMPLE_INVITE_CODE;
  const sample = known ? sampleJoinTeam() : null;

  return (
    <div className="page">
      <div className="page-narrow">
        <p className="kicker">/equipo/unirse/{codigo}</p>
        <h1 className="page-title">
          {known ? "Unite a este equipo" : "No encontramos ese código"}
        </h1>
        {known && sample ? (
          <>
            <p className="lead">
              Si el equipo tiene cupo (menos de 6 personas) y todavía no cerraron las entregas,
              podés unirte. Una persona solo puede estar en un equipo por evento.
            </p>
            <div className="card">
              <p className="list-title">{sample.name}</p>
              <p className="list-sub placeholder-text">{sample.description}</p>
              <p className="kicker">
                Lead: {sample.members.find((member) => member.role === "lead")?.name}
              </p>
            </div>
            {error ? <ErrorText>{error}</ErrorText> : null}
            <form
              method="post"
              action="#"
              style={{ marginTop: "1.25rem" }}
              onSubmit={(event) => {
                event.preventDefault();
                if (!demo.profile) {
                  router.push(`/login?next=/equipo/unirse/${normalized}`);
                  return;
                }
                const message = demo.joinWithCode(normalized);
                setError(message);
                if (!message) router.push("/equipo");
              }}
            >
              <button className="btn btn-primary" type="submit">
                Unirme a este equipo
              </button>
              <Link className="btn btn-ghost" href="/equipo">
                Cancelar
              </Link>
            </form>
          </>
        ) : (
          <>
            <Alert tone="error" title="Ese código no corresponde a un equipo.">
              El código de ejemplo es {SAMPLE_INVITE_CODE}.
            </Alert>
            <Link className="btn btn-secondary" href={`/equipo/unirse/${SAMPLE_INVITE_CODE}`}>
              Ver el equipo de ejemplo
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
