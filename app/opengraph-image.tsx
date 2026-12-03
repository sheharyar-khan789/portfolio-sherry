import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const runtime = "edge";
export const alt =`${profile.name} — ${profile.role}, ${profile.brand}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0F1C",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 10,
              background: "#2F54EB",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            SK
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 600 }}>{profile.name}</div>
            <div style={{ display: "flex", fontSize: 22, color: "#AEB8C7" }}>{`${profile.role} · ${profile.brand}`}</div>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 72, fontWeight: 600, lineHeight: 1.12, letterSpacing: -1.5, maxWidth: 1000 }}>
          I build web platforms your business can run on.
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#AEB8C7", borderTop: "2px solid rgba(255,255,255,0.12)", paddingTop: 24 }}>
          <div style={{ display: "flex" }}>Next.js · TypeScript · Firebase · Python</div>
          <div style={{ display: "flex" }}>{profile.location}</div>
        </div>
      </div>
    ),
    size
  );
}
