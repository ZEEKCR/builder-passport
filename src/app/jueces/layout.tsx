import { requireRole } from "@/lib/auth/guards";

export default async function JudgeLayout({
  children,
}: LayoutProps<"/jueces">) {
  await requireRole("judge");
  return children;
}
