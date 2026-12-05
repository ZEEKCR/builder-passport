import type { Metadata } from "next";
import { UnirseScreen } from "@/components/screens/unirse-screen";

export const metadata: Metadata = { title: "Unirse al equipo" };

export default async function Page({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  return <UnirseScreen codigo={decodeURIComponent(codigo)} />;
}
