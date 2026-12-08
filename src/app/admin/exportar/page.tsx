import Link from "next/link";
import { connection } from "next/server";

import { requireRole } from "@/lib/auth/guards";
import { noindex } from "@/lib/seo/metadata";

export const metadata = { title: "Exportar · Admin", robots: noindex };
export const instant = false;

export default async function ExportPage() {
  await connection();
  await requireRole("admin");

  return (
    <div className="wrap">
      <p className="kicker">
        <Link href="/admin">Panel de admin</Link>
      </p>
      <h1 className="page-title">Exportar</h1>
      <p className="lead">
        Descargá los datos en CSV para abrirlos en Excel. El nombre del archivo
        lleva la fecha de hoy.
      </p>

      <form className="card" method="get">
        <div>
          <div className="list-row">
            <span aria-hidden="true">↓</span>
            <div>
              <p className="list-title">Participantes</p>
              <p className="list-sub">
                Nombre, correo, usuario, ciudad, organización, habilidades,
                links, equipo y consentimiento.
              </p>
            </div>
          </div>
          <div className="list-row">
            <span aria-hidden="true">↓</span>
            <div>
              <p className="list-title">Equipos</p>
              <p className="list-sub">
                Nombre, integrantes con correo, cantidad y estado del proyecto.
              </p>
            </div>
          </div>
          <div className="list-row">
            <span aria-hidden="true">↓</span>
            <div>
              <p className="list-title">Proyectos</p>
              <p className="list-sub">
                Nombre, equipo, integrantes, problema, solución, links y
                promedio de jueces.
              </p>
            </div>
          </div>
          <div className="list-row">
            <span aria-hidden="true">↓</span>
            <div>
              <p className="list-title">Notas de jueces</p>
              <p className="list-sub">
                Proyecto, juez, criterio, nota, comentario y promedio.
              </p>
            </div>
          </div>
        </div>

        <div className="check">
          <input
            id="solo-consentimiento"
            type="checkbox"
            name="consentimiento"
            value="si"
          />
          <label htmlFor="solo-consentimiento">
            Solo con consentimiento: deja fuera a quien no aceptó compartir sus
            datos con patrocinadores.
          </label>
        </div>

        <div className="btn-row">
          <button
            className="btn btn-primary"
            type="submit"
            formAction="/admin/exportar/participantes"
          >
            Descargar participantes
          </button>
          <button
            className="btn btn-secondary"
            type="submit"
            formAction="/admin/exportar/equipos"
          >
            Descargar equipos
          </button>
          <button
            className="btn btn-secondary"
            type="submit"
            formAction="/admin/exportar/proyectos"
          >
            Descargar proyectos
          </button>
          <button
            className="btn btn-secondary"
            type="submit"
            formAction="/admin/exportar/notas"
          >
            Descargar notas de jueces
          </button>
        </div>
      </form>
    </div>
  );
}
