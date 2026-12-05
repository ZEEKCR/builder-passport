import { notFound } from "next/navigation";

import { ResetForm } from "@/components/forms/auth-forms";
import { noindex } from "@/lib/seo/metadata";
import { safeDecodeSegment } from "@/lib/validation";

export const metadata = { title: "Restablecer contraseña", robots: noindex };
export const instant = false;

export default async function Page({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const decoded = safeDecodeSegment(token);
  if (!decoded) notFound();
  return (
    <div className="page">
      <div className="page-narrow">
        <h1 className="page-title">Elegí una contraseña nueva</h1>
        <p className="lead">
          Este link es de un solo uso. La contraseña nueva tiene que tener al
          menos 8 caracteres.
        </p>
        <ResetForm token={decoded} />
      </div>
    </div>
  );
}
