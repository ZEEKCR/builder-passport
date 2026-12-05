import type { Event } from "@/lib/db/schema";
import type { FaqItem } from "./faq";
import { absoluteUrl, siteUrl, zeek } from "./site";

const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: zeek.name,
    legalName: zeek.legalName,
    url: zeek.url,
    description: zeek.description,
    foundingDate: "2025",
    address: zeek.address,
    areaServed: [
      { "@type": "Country", name: "Costa Rica" },
      { "@type": "Place", name: "Centroamérica" },
    ],
    knowsAbout: [
      "Web3",
      "blockchain",
      "inteligencia artificial",
      "hackathones",
      "educación tecnológica",
      "comunidad de builders",
    ],
    sameAs: zeek.sameAs,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/brand/logo-horizontal-ink.svg"),
    },
  };
}

function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl,
    name: "Builder Passport",
    alternateName: "Builder Passport · ZEEK",
    inLanguage: "es-CR",
    description:
      "Plataforma de ZEEK para crear tu perfil, formar un equipo y entregar tu proyecto en el Builder Challenge IID 2026.",
    publisher: { "@id": organizationId },
  };
}

function webApplicationSchema() {
  return {
    "@type": "WebApplication",
    "@id": `${siteUrl}/#app`,
    name: "Builder Passport",
    url: siteUrl,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript",
    inLanguage: "es-CR",
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
    description:
      "Aplicación web para crear el perfil, formar equipos de 3 a 6 personas y entregar proyectos del Builder Challenge IID 2026.",
  };
}

function faqSchema(items: FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

function eventSchema(event: Event) {
  return {
    "@type": "Event",
    "@id": `${siteUrl}/#evento`,
    name: event.name,
    description:
      "Builder Challenge del Innovation & Impact Day: perfiles, equipos de 3 a 6 personas y entrega de proyectos para builders de Costa Rica.",
    url: absoluteUrl("/"),
    startDate: event.startsAt?.toISOString(),
    endDate: event.submissionsCloseAt?.toISOString(),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Costa Rica",
      address: {
        "@type": "PostalAddress",
        addressCountry: "CR",
      },
    },
    organizer: { "@id": organizationId },
    image: [absoluteUrl("/opengraph-image")],
    inLanguage: "es-CR",
  };
}

/**
 * JSON-LD de la landing: organización, sitio, FAQ y, cuando ZEEK confirme la
 * fecha de inicio, el evento completo.
 */
export function buildHomeJsonLd({
  event,
  faq,
}: {
  event: Event | null;
  faq: FaqItem[];
}) {
  const graph: Record<string, unknown>[] = [
    organizationSchema(),
    websiteSchema(),
    webApplicationSchema(),
    faqSchema(faq),
  ];

  if (event?.startsAt) graph.push(eventSchema(event));

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
