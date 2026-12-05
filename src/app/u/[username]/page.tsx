import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicProfileScreen } from "@/components/screens/perfil-publico-screen";
import { safeDecodeSegment } from "@/lib/validation";

export const metadata: Metadata = { title: "Perfil público" };

export default async function Page({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const decoded = safeDecodeSegment(username);
  if (decoded == null) notFound();
  return <PublicProfileScreen username={decoded} />;
}
