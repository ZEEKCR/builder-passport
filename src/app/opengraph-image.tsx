import { ImageResponse } from "next/og";

export const alt =
  "Builder Passport · ZEEK · The future is built together. Builder Challenge IID 2026.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#F7F7F7",
        color: "#161616",
        padding: 72,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontFamily: "monospace",
          fontSize: 24,
          letterSpacing: 3,
        }}
      >
        <span style={{ fontWeight: 700 }}>ZEEK</span>
        <span style={{ color: "#6335ED" }}>·</span>
        <span>BUILDER PASSPORT</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        <div
          style={{
            fontSize: 78,
            fontWeight: 700,
            letterSpacing: -3.5,
            lineHeight: 1.02,
            maxWidth: 920,
          }}
        >
          The future is built together.
        </div>
        <div style={{ fontSize: 30, color: "#5C5C5C" }}>
          Builder Challenge IID 2026 · Costa Rica
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "2px solid #161616",
          paddingTop: 24,
          fontSize: 22,
        }}
      >
        <span>Perfil · Equipos · Proyectos</span>
        <span style={{ color: "#6335ED", fontWeight: 600 }}>
          Builder Passport
        </span>
      </div>
    </div>,
    size,
  );
}
