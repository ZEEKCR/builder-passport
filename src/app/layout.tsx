import Script from "next/script";

import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata = {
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
            <p>Builder Passport · ZEEK</p>
            <p>Builder Challenge IID 2026</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
