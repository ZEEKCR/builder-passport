import { RecoveryForm } from "./recovery-form";

export const metadata = { title: "Recuperar contraseña" };
export const instant = false;

export default function RecoverPage() {
  return (
    <div className="mx-auto max-w-lg">
      <h1 className="text-3xl font-semibold tracking-tight">
        Recuperá tu contraseña
      </h1>
      <p className="text-muted mt-2 text-sm">
        Escribí el correo de tu cuenta y te mandamos un link para crear una
        contraseña nueva.
      </p>

      <RecoveryForm />
    </div>
  );
}
