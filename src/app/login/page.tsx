import Link from "next/link";
import { redirect } from "next/navigation";

import { getSession } from "@/lib/auth/guards";
import { LoginForm } from "./login-form";

export const metadata = { title: "Ingresar" };
export const instant = false;

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const session = await getSession();
  if (session) redirect("/perfil");

  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : undefined;
  const reset = params.restablecida === "1";

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="text-3xl font-semibold tracking-tight">Ingresá</h1>
      <p className="text-muted mt-2 text-sm">
        Entrá con el correo y la contraseña de tu Builder Passport.
      </p>

      {reset ? (
        <p className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900">
          Tu contraseña se cambió. Ya podés ingresar.
        </p>
      ) : null}

      <LoginForm next={next} />

      <div className="text-muted mt-6 flex flex-col gap-2 text-sm">
        <Link href="/recuperar" className="underline">
          Olvidé mi contraseña
        </Link>
        <Link href="/registro" className="underline">
          Todavía no tengo cuenta
        </Link>
      </div>
    </div>
  );
}
