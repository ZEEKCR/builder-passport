import { env } from "@/lib/env";

/**
 * URL canónica del sitio. En producción sale de APP_URL; si todavía no está
 * configurada, usa la URL del deployment de Vercel como respaldo.
 */
const vercelUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : null;

export const siteUrl = (
  env.APP_URL === "http://localhost:3000" && vercelUrl ? vercelUrl : env.APP_URL
).replace(/\/$/, "");

export function absoluteUrl(path = "/"): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export const zeek = {
  name: "ZEEK",
  legalName: "ZEEK",
  url: "https://www.zeek.es/",
  description:
    "Comunidad sin fines de lucro de Costa Rica que impulsa a builders con educación, comunidad y oportunidades.",
  sameAs: [
    "https://www.linkedin.com/company/zeekcr",
    "https://www.instagram.com/zeek_cr/",
    "https://x.com/ZEEK_CR",
    "https://luma.com/user/zeek_cr",
    "https://linktr.ee/zeek_cr",
  ],
  address: {
    "@type": "PostalAddress" as const,
    addressLocality: "Cartago",
    addressCountry: "CR",
  },
} as const;
