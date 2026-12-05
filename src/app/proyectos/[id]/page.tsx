import type { Metadata } from "next";
import { Suspense } from "react";
import { ProyectoDetalleScreen } from "@/components/screens/galeria-screen";

export const metadata: Metadata = { title: "Detalle de proyecto" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <Suspense fallback={<p className="page wrap">Cargando…</p>}>
      <ProyectoDetalleScreen id={id} />
    </Suspense>
  );
}
