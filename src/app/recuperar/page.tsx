import { RecoverForm } from "@/components/forms/auth-forms";
import { noindex } from "@/lib/seo/metadata";

export const metadata = { title: "Recuperar contraseña", robots: noindex };
export const instant = false;

export default function Page() {
  return (
    <div className="page">
      <div className="page-narrow">
        <h1 className="page-title">Recuperá tu contraseña</h1>
        <p className="lead">
          Te vamos a mandar un link al correo. Si el dominio todavía no está
          conectado, el envío puede no llegar y un admin puede copiar el link.
        </p>
        <RecoverForm />
      </div>
    </div>
  );
}
