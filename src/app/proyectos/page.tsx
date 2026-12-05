import type { Metadata } from "next";
import { Suspense } from "react";
import { GaleriaScreen } from "@/components/screens/galeria-screen";

export const metadata: Metadata = { title: "Proyectos" };

export default function Page() {
  return (
    <Suspense fallback={<p className="page wrap">Cargando…</p>}>
      <GaleriaScreen />
    </Suspense>
  );
}
