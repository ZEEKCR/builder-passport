import { notFound } from "next/navigation";

import { requireUser } from "@/lib/auth/guards";
import { noindex } from "@/lib/seo/metadata";

export const metadata = { title: "No encontrado", robots: noindex };
export const instant = false;

/**
 * Todavía no hay tabla de proyectos, así que ningún proyecto existe.
 * Cuando se conecte la entrega, esta ruta lee el proyecto real.
 */
export default async function Page() {
  await requireUser();
  notFound();
}
