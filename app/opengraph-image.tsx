import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "DJ Jimmy Tabz — Portland Maine & Boston Event DJ";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 20% 20%, #3b0764 0%, #08080a 45%), #08080a",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 6,
            marginBottom: 40,
          }}
        >
          {[38, 70, 52, 90, 64, 110, 80, 56, 96, 44, 72, 58].map((h, i) => (
            <div
              key={i}
              style={{
                width: 14,
                height: h,
                borderRadius: 4,
                background: i % 3 === 0 ? "#e11d48" : i % 3 === 1 ? "#8b5cf6" : "#22d3ee",
              }}
            />
          ))}
        </div>
        <div style={{ fontSize: 96, fontWeight: 900, letterSpacing: 6, display: "flex" }}>
          DJ JIMMY <span style={{ color: "#e11d48", marginLeft: 24 }}>TABZ</span>
        </div>
        <div style={{ fontSize: 30, color: "#c3c7d1", marginTop: 24, display: "flex" }}>
          Turning every celebration into an unforgettable experience
        </div>
        <div style={{ fontSize: 22, color: "#71717a", marginTop: 18, letterSpacing: 4, display: "flex" }}>
          PORTLAND, ME · BOSTON, MA · NEW ENGLAND
        </div>
      </div>
    ),
    { ...size }
  );
}
