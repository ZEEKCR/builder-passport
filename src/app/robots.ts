import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/seo/site";

/**
 * Las rutas privadas quedan fuera del índice y también bloqueadas para los
 * crawlers. Los bots de IA pueden leer la landing, el registro y el login.
 */
const privatePaths = [
  "/api/",
  "/admin/",
  "/jueces/",
  "/perfil",
  "/equipo",
  "/buscar-equipo",
  "/u/",
  "/restablecer/",
];

const aiCrawlers = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "PerplexityBot",
  "Google-Extended",
  "CCBot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths,
      },
      ...aiCrawlers.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: privatePaths,
      })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
