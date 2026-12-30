import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <div className="page-narrow">
        <h1 className="page-title">No encontramos esa página</h1>
        <p className="lead">Revisá la dirección o volvé al inicio.</p>
        <Link className="btn btn-primary" href="/">
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
