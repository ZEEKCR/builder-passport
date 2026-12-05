import type { Metadata } from "next";
import { Suspense } from "react";
import { ProyectoScreen } from "@/components/screens/proyecto-screen";

export const metadata: Metadata = { title: "Mi proyecto" };

export default function Page() {
  return (
    <Suspense fallback={<p className="page wrap">Cargando…</p>}>
      <ProyectoScreen />
    </Suspense>
  );
}
