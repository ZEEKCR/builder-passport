import { ProyectoScreen } from "@/components/screens/proyecto-screen";
import { DemoProvider } from "@/components/demo-provider";
import { requireRole } from "@/lib/auth/guards";

export const metadata = { title: "Mi proyecto" };
export const instant = false;

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ ejemplo?: string }>;
}) {
  await requireRole("participant");
  const params = await searchParams;
  return (
    <DemoProvider>
      <p className="wrap hint" style={{ paddingTop: "1.5rem" }}>
        Datos de ejemplo. El proyecto todavía no se guarda en el servidor: la
        lógica de borrador y envío es de José Julián.
      </p>
      <ProyectoScreen ejemplo={params.ejemplo ?? null} />
    </DemoProvider>
  );
}
