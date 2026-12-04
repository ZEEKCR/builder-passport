import { ResetForm } from "./reset-form";

export const metadata = { title: "Restablecer contraseña" };
export const instant = false;

export default async function ResetPage({
  params,
}: PageProps<"/restablecer/[token]">) {
  const { token } = await params;

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="text-3xl font-semibold tracking-tight">
        Creá una contraseña nueva
      </h1>
      <p className="text-muted mt-2 text-sm">
        El link se puede usar una sola vez. La contraseña debe tener al menos 8
        caracteres.
      </p>

      <ResetForm token={token} />
    </div>
  );
}
