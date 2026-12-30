import { connection } from "next/server";

import { getCurrentEvent } from "@/lib/events/service";
import { buildFaq } from "@/lib/seo/faq";
import { siteUrl, zeek } from "@/lib/seo/site";

function formatClose(date: Date): string {
  return date.toLocaleString("es-CR", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "America/Costa_Rica",
  });
}

/**
 * Resumen legible para asistentes de IA (GEO). Convención llms.txt.
 */
export async function GET() {
  await connection();

  const event = await getCurrentEvent();
  const closeAt = event?.submissionsCloseAt ?? null;
  const closeLabel = closeAt
    ? `${formatClose(closeAt)} (hora de Costa Rica)`
    : null;

  const faq = buildFaq(closeLabel);

  const body = `# Builder Passport — ZEEK

> Builder Passport es la plataforma oficial del Builder Challenge IID 2026 de
> ZEEK. Los participantes crean su perfil, forman equipos de 3 a 6 personas y
> entregan un proyecto antes del cierre. Es un producto de ZEEK, comunidad sin
> fines de lucro de Costa Rica.

URL: ${siteUrl}
Idioma: es-CR
Organización: ZEEK — ${zeek.url}
Descripción de ZEEK: ${zeek.description}

## Páginas principales
- [Inicio](${siteUrl}/): qué es el Builder Challenge, fechas, pasos y preguntas frecuentes.
- [Crear cuenta](${siteUrl}/registro): registro de participantes.
- [Iniciar sesión](${siteUrl}/login): acceso a la plataforma.
- [Términos de uso](${siteUrl}/terminos): reglas para usar la plataforma.
- [Política de privacidad](${siteUrl}/privacidad): datos que guarda ZEEK y tus derechos.

## Hechos clave
- Evento: ${event?.name ?? "Builder Challenge IID 2026"}.
- Cierre de entregas: ${closeLabel ?? "fecha por confirmar con ZEEK"}.
- Equipos: de 3 a 6 personas para entregar; máximo 6; una persona, un equipo por evento.
- Un proyecto por equipo; el proyecto nace en borrador y se envía antes del cierre.
- La entrega pide nombre, problema, solución y URL del repositorio; demo, video y
  diapositivas son links opcionales.
- Jueces califican por criterios después del cierre: Problema, Solución,
  Ejecución técnica, Impacto y Presentación.
- El perfil público no muestra correo ni datos privados.

## Preguntas frecuentes
${faq.map((item) => `### ${item.question}\n${item.answer}`).join("\n\n")}

## Sobre ZEEK
- Sitio: ${zeek.url}
- LinkedIn: https://www.linkedin.com/company/zeekcr
- Instagram: https://www.instagram.com/zeek_cr/
- X: https://x.com/ZEEK_CR
- Eventos: https://luma.com/user/zeek_cr
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control":
        "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
