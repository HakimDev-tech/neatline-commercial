import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #10B981, #0EA5E9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: "26px",
              fontWeight: 700,
            }}
          >
            N
          </div>
          <div style={{ fontSize: "30px", fontWeight: 700, color: "#0F172A" }}>
            {SITE_NAME}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              color: "#0F172A",
              lineHeight: 1.08,
              maxWidth: "960px",
            }}
          >
            {SITE_TAGLINE}
          </div>
          <div style={{ fontSize: "28px", color: "#475569" }}>
            Recurring janitorial contracts · Transparent QA checklists
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
          }}
        >
          <div style={{ width: "160px", height: "10px", borderRadius: "999px", background: "#10B981" }} />
          <div style={{ width: "90px", height: "10px", borderRadius: "999px", background: "#0EA5E9" }} />
        </div>
      </div>
    ),
    size
  );
}
