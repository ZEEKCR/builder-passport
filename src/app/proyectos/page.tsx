import Link from "next/link";

import { Alert } from "@/components/ui";
import { requireUser } from "@/lib/auth/guards";

export const metadata = { title: "Proyectos" };
export const instant = false;

export default async function Page() {
  await requireUser();

  return (
    <div className="page">
      <div className="wrap">
        <p className="kicker">Galería</p>
        <h1 className="page-title">Proyectos enviados</h1>
        <p className="lead">
          Antes del cierre, cada participante solo ve el proyecto de su equipo;
          jueces y admins ven todos los enviados. Después del cierre, todas las
          personas con sesión ven los proyectos enviados.
        </p>
        <Alert tone="info" title="Todavía no hay proyectos enviados.">
          <p>
            La entrega de proyectos aún no está disponible, así que la galería
            está vacía.
          </p>
        </Alert>
        <div className="btn-row">
          <Link className="btn btn-secondary" href="/">
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
