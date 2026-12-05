import type { Metadata } from "next";
import { BuscarEquipoScreen } from "@/components/screens/buscar-screen";

export const metadata: Metadata = { title: "Buscar equipo" };

export default function Page() {
  return <BuscarEquipoScreen />;
}
