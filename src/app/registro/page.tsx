import { redirect } from "next/navigation";
import Link from "next/link";

import { getSession } from "@/lib/auth/guards";
import { RegisterForm } from "./register-form";

export const metadata = { title: "Crear cuenta" };
export const instant = false;

export default async function RegisterPage() {
  const session = await getSession();
  if (session) redirect("/perfil");

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="text-3xl font-semibold tracking-tight">Creá tu cuenta</h1>
      <p className="text-muted mt-2 text-sm">
        Con tu cuenta podés armar tu perfil, unirte a un equipo y entregar tu
        proyecto.
      </p>

      <RegisterForm />

      <p className="text-muted mt-6 text-sm">
        ¿Ya tenés cuenta?{" "}
        <Link
          href="/login"
          className="text-zeek-violet font-semibold underline"
        >
          Ingresá
        </Link>
      </p>
    </div>
  );
}
