import type { Metadata } from "next";
import localFont from "next/font/local";
import { DemoProvider } from "@/components/demo-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geist = localFont({
  src: [
    { path: "../fonts/geist-latin-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/geist-latin-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/geist-latin-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/geist-latin-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-geist",
  display: "swap",
});

const plex = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-latin-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-mono-latin-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex",
  display: "swap",
});

const themeBoot = `(function(){try{var t=localStorage.getItem("zeek-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export const metadata: Metadata = {
  title: {
    default: "Builder Passport · ZEEK",
    template: "%s · Builder Passport",
  },
  description:
    "Perfil, equipos y proyectos del Builder Challenge IID 2026. Interfaz de ejemplo, sin servidor.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CR" className={`${geist.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <style>{`html{background:#F7F7F7}html[data-theme="dark"]{background:#161616}`}</style>
      </head>
      <body>
        <a className="skip" href="#contenido">
          Saltar al contenido
        </a>
        <DemoProvider>
          <SiteHeader />
          <main id="contenido" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </DemoProvider>
      </body>
    </html>
  );
}
