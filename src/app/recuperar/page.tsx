import type { Metadata } from "next";
import { RecuperarScreen } from "@/components/screens/auth-screens";

export const metadata: Metadata = { title: "Recuperar contraseña" };

export default function Page() {
  return <RecuperarScreen />;
}
