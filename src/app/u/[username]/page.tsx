import type { Metadata } from "next";
import { PublicProfileScreen } from "@/components/screens/perfil-publico-screen";

export const metadata: Metadata = { title: "Perfil público" };

export default async function Page({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  return <PublicProfileScreen username={username} />;
}
