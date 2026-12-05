import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";

import { SiteHeader } from "@/components/site-header";
import { zeek, siteUrl } from "@/lib/seo/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Builder Passport · Builder Challenge IID 2026 · ZEEK",
    template: "%s · Builder Passport",
  },
  description:
    "Creá tu perfil, formá un equipo de 3 a 6 personas y entregá tu proyecto en el Builder Challenge IID 2026 de ZEEK, Costa Rica.",
  applicationName: "Builder Passport",
  authors: [{ name: zeek.name, url: zeek.url }],
  creator: zeek.name,
  publisher: zeek.name,
  category: "technology",
  keywords: [
    "Builder Passport",
    "Builder Challenge IID 2026",
    "ZEEK",
    "Innovation & Impact Day",
    "hackathon Costa Rica",
    "equipos de builders",
    "proyectos",
    "Costa Rica",
  ],
  openGraph: {
    type: "website",
    locale: "es_CR",
    url: "/",
    siteName: "Builder Passport",
    title: "Builder Passport · Builder Challenge IID 2026 · ZEEK",
    description:
      "Creá tu perfil, formá un equipo de 3 a 6 personas y entregá tu proyecto en el Builder Challenge IID 2026 de ZEEK, Costa Rica.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Builder Passport · ZEEK · The future is built together.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ZEEK_CR",
    creator: "@ZEEK_CR",
    title: "Builder Passport · Builder Challenge IID 2026 · ZEEK",
    description:
      "Perfil, equipos y entrega de proyectos para el Builder Challenge IID 2026 de ZEEK en Costa Rica.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  appleWebApp: {
    capable: true,
    title: "Builder Passport",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F7" },
    { media: "(prefers-color-scheme: dark)", color: "#161616" },
  ],
};

/**
 * La app depende de la sesión y de la base en casi todas las rutas.
 * Next 16 con Cache Components exige declarar que la ruta puede bloquear
 * mientras se resuelven esos datos.
 */
export const instant = false;

const themeScript = `
(function () {
  try {
    var t = localStorage.getItem("zeek-theme");
    if (t !== "light" && t !== "dark") {
      t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CR" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/geist-latin-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/geist-latin-600.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/ibm-plex-mono-latin-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="Builder Passport para asistentes de IA (llms.txt)"
        />
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
        <style>{`html{background:#F7F7F7}html[data-theme="dark"]{background:#161616}`}</style>
      </head>
      <body>
        <a className="skip" href="#contenido">
          Saltar al contenido
        </a>
        <SiteHeader />
        <main id="contenido" className="page">
          {children}
        </main>
        <footer className="site-footer">
          <div className="wrap">
            <p>
              Builder Passport ·{" "}
              <a href={zeek.url} target="_blank" rel="noreferrer noopener">
                ZEEK
              </a>
            </p>
            <p>Builder Challenge IID 2026 · Costa Rica</p>
            <p>
              <Link href="/terminos">Términos de uso</Link>
              {" · "}
              <Link href="/privacidad">Política de privacidad</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
