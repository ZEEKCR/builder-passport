import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UnirseScreen } from "@/components/screens/unirse-screen";
import { safeDecodeSegment } from "@/lib/validation";

export const metadata: Metadata = { title: "Unirse al equipo" };

export default async function Page({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  const decoded = safeDecodeSegment(codigo);
  if (decoded == null) notFound();
  return <UnirseScreen codigo={decoded} />;
}
