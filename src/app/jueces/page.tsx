import { requireRole } from "@/lib/auth/guards";

export const metadata = { title: "Jueces" };
export const instant = false;

export default async function JudgePage() {
  await requireRole("judge");

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <h1 className="text-3xl font-semibold tracking-tight">
        Proyectos para calificar
      </h1>
      <p className="text-muted text-sm">
        Cuando empiecen las entregas vas a ver acá los proyectos enviados del
        evento que tengas asignado.
      </p>
    </div>
  );
}
