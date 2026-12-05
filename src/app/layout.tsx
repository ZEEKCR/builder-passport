import type { Metadata, Viewport } from "next";
import Script from "next/script";

import { SiteFooter, SiteHeader } from "@/components/site-header";
import { siteUrl, zeek } from "@/lib/seo/site";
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
  openGraph: {
    type: "website",
    locale: "es_CR",
    url: "/",
    siteName: "Builder Passport",
    title: "Builder Passport · Builder Challenge IID 2026 · ZEEK",
    description:
      "Creá tu perfil, formá un equipo de 3 a 6 personas y entregá tu proyecto en el Builder Challenge IID 2026 de ZEEK, Costa Rica.",
  },
  robots: { index: true, follow: true },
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

export const instant = false;

const themeScript = `(function(){try{var t=localStorage.getItem("zeek-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CR" suppressHydrationWarning>
      <head>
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
        <main id="contenido" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
