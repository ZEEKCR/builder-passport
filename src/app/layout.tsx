import type { Metadata } from "next";

import { SiteHeader } from "@/components/site-header";
import { geistSans, plexMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Builder Passport — Builder Challenge IID 2026",
    template: "%s · Builder Passport",
  },
  description:
    "Creá tu perfil, formá tu equipo y entregá tu proyecto para el Builder Challenge de ZEEK.",
};

/**
 * La app depende de la sesión y de la base en casi todas las rutas.
 * Next 16 con Cache Components exige declarar que la ruta puede bloquear
 * mientras se resuelven esos datos.
 */
export const instant = false;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-CR"
      className={`${geistSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>
        <footer className="border-border text-muted border-t px-4 py-6 text-center font-mono text-xs">
          ZEEK · Builder Passport
        </footer>
      </body>
    </html>
  );
}
