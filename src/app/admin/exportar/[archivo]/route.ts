import {
  exportFileName,
  isExportKind,
  participantsCsv,
  projectsCsv,
  scoresCsv,
  teamsCsv,
} from "@/lib/admin/export";
import { getSession } from "@/lib/auth/guards";
import { getCurrentEvent } from "@/lib/events/service";

/** Descarga de CSV. Solo admin; a los demás roles se les responde 404. */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ archivo: string }> },
) {
  const session = await getSession();
  if (!session) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", "/admin/exportar");
    return Response.redirect(login, 307);
  }

  const { archivo } = await params;
  if (session.user.role !== "admin" || !isExportKind(archivo)) {
    return new Response("No encontrado", { status: 404 });
  }

  const onlyConsent =
    new URL(request.url).searchParams.get("consentimiento") === "si";
  const event = await getCurrentEvent();
  const eventId = event?.id ?? null;
  const csv =
    archivo === "participantes"
      ? await participantsCsv(eventId, { onlyConsent })
      : archivo === "equipos"
        ? await teamsCsv(eventId, { onlyConsent })
        : archivo === "proyectos"
          ? await projectsCsv(eventId, { onlyConsent })
          : await scoresCsv(eventId);

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${exportFileName(archivo, onlyConsent)}"`,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
