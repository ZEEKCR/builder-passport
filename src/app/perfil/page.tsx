import type { Metadata } from "next";
import { PerfilScreen } from "@/components/screens/perfil-screen";

export const metadata: Metadata = { title: "Mi perfil" };

export default function Page() {
  return <PerfilScreen />;
}
