import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };

/** Social preview card. Colors mirror the light theme in globals.css (CSS variables don't work here). */
export function ogCard({ kicker, emoji, title, body }: { kicker: string; emoji?: string; title: string; body: string }) {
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
          background: "#fffaf3",
          color: "#1d1a16",
          borderBottom: "20px solid #e4482a",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: "#6b6359" }}>{kicker}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
          {emoji && <div style={{ display: "flex", fontSize: 170 }}>{emoji}</div>}
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", fontSize: 88, lineHeight: 1.05, letterSpacing: -3 }}>{title}</div>
            <div style={{ display: "flex", marginTop: 24, fontSize: 38, lineHeight: 1.3, color: "#6b6359" }}>{body}</div>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 32 }}>
          <div style={{ display: "flex" }}>{SITE_NAME}</div>
          <div style={{ display: "flex", color: "#c93a1e" }}>{new URL(SITE_URL).host.replace(/^www\./, "")}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
