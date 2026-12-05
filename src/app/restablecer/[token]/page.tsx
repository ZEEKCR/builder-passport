import type { Metadata } from "next";
import { RestablecerScreen } from "@/components/screens/auth-screens";

export const metadata: Metadata = { title: "Restablecer contraseña" };

export default async function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <RestablecerScreen token={token} />;
}
