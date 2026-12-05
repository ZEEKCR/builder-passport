import type { Metadata } from "next";
import { RegistroScreen } from "@/components/screens/auth-screens";

export const metadata: Metadata = { title: "Registro" };

export default function Page() {
  return <RegistroScreen />;
}
