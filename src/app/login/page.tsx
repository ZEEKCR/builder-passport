import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginScreen } from "@/components/screens/auth-screens";

export const metadata: Metadata = { title: "Iniciar sesión" };

export default function Page() {
  return (
    <Suspense fallback={<p className="page wrap">Cargando…</p>}>
      <LoginScreen />
    </Suspense>
  );
}
