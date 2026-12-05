import type { Metadata } from "next";
import { Suspense } from "react";
import { EquipoScreen } from "@/components/screens/equipo-screen";

export const metadata: Metadata = { title: "Mi equipo" };

export default function Page() {
  return (
    <Suspense fallback={<p className="page wrap">Cargando…</p>}>
      <EquipoScreen />
    </Suspense>
  );
}
