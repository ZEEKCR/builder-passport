import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Builder Passport · ZEEK",
    short_name: "Builder Passport",
    description:
      "Perfil, equipos y entrega de proyectos del Builder Challenge IID 2026 de ZEEK.",
    start_url: "/",
    display: "standalone",
    background_color: "#F7F7F7",
    theme_color: "#6335ED",
    lang: "es-CR",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
