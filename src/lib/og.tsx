import { ImageResponse } from "next/og";
import { brandAsset } from "@/lib/brand";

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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={brandAsset("mark.png")} width={132} height={65} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={brandAsset("wordmark.png")} width={170} height={30} alt="Mitravya" />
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
