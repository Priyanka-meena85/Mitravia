import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

export function ogImage({ eyebrow, title, colors = ["#8b5cf6", "#22d3ee"] }: { eyebrow: string; title: string; colors?: [string, string] }) {
  const [a, b] = colors;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: `radial-gradient(800px 500px at 90% 0%, ${a}66, transparent), radial-gradient(700px 500px at 0% 100%, ${b}44, transparent), #05050a`,
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, border: `2px solid ${a}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: 700, color: "#c4b5fd" }}>M</div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>Mitravia</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 24, textTransform: "uppercase", letterSpacing: 6, color: "#a1a1b5" }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 60 ? 58 : 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, marginTop: 20, maxWidth: 1000 }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#a1a1b5" }}>
          <div>Next.js · Node.js · SEO · Performance</div>
          <div style={{ color: "#e9c46a" }}>Book a free demo →</div>
        </div>
      </div>
    ),
    ogSize
  );
}
