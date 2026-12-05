import { ResetForm } from "./reset-form";
import { noindex } from "@/lib/seo/metadata";

export const metadata = { title: "Restablecer contraseña", robots: noindex };
export const instant = false;

export default async function ResetPage({
  params,
}: PageProps<"/restablecer/[token]">) {
  const { token } = await params;

  return (
    <div className="page-narrow">
      <p className="kicker">Builder Passport</p>
      <h1 className="page-title">Creá una contraseña nueva</h1>
      <p className="lead">
        El link se puede usar una sola vez. La contraseña debe tener al menos 8
        caracteres.
      </p>

      <ResetForm token={token} />
    </div>
  );
}
