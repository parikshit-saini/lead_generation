import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default Open Graph image, generated at build time (inherited by every page). */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #ffffff 0%, #eef2ff 60%, #dfe8ff 100%)",
          color: "#0b1b33",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "#0b1b33", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 26, height: 26, borderRadius: 13, border: "6px solid #3c6df0" }} />
          </div>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -2 }}>{site.name.toLowerCase()}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -3, lineHeight: 1.02, maxWidth: 960 }}>{site.tagline}</div>
          <div style={{ fontSize: 30, color: "#5b6577" }}>Exclusive · Verified · Consent-based leads and appointments</div>
        </div>
      </div>
    ),
    size,
  );
}

export const dynamic = "force-static";
