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
          <svg width="64" height="52" viewBox="0 0 48 40" fill="none">
            <defs>
              <linearGradient id="ogm" x1="4" y1="30" x2="42" y2="10" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#a855f7" />
                <stop offset="0.5" stopColor="#6366f1" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
            <path d="M6.5 29.5C3.2 26.8 6.8 20.5 16.5 15.2C26.4 9.8 37.8 6.5 41.8 9.2C45.3 11.6 40.8 17.8 31.2 23.1C21.6 28.4 10.2 32.3 6.5 29.5Z" stroke="url(#ogm)" strokeWidth="2" strokeLinecap="round" />
            <path d="M9.5 29.5L13.2 13.8C13.9 10.9 17.5 10.2 19.3 12.6L24 18.9L28.7 12.6C30.5 10.2 34.1 10.9 34.8 13.8L38.5 29.5" stroke="url(#ogm)" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="38.5" cy="7.5" r="2.7" fill="#22d3ee" />
            <path d="M24 23.6L24.95 26.05L27.4 27L24.95 27.95L24 30.4L23.05 27.95L20.6 27L23.05 26.05Z" fill="#ffffff" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>Mitravya</div>
            <div style={{ fontSize: 12, letterSpacing: 4, color: "#a1a1b5" }}>BUILD • AUTOMATE • INNOVATE</div>
          </div>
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
