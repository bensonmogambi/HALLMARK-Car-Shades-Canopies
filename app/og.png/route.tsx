import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

// Default Open Graph / WhatsApp link-preview image (1200×630 PNG), generated at build time.
// [PLACEHOLDER] For best results, replace with a real project photo: put og.jpg in /public and
// change OG_IMAGE in lib/seo.ts to "/og.jpg".
export const dynamic = "force-static";

const LOGO = `data:image/svg+xml;base64,${Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#1f5fbf"/><path d="M20 6 L35 31 H29 L20 15 L11 31 H5Z" fill="#fff"/><path d="M6 31 Q14 24 24 25 Q31 26 35 31Z" fill="#c9a55a"/></svg>').toString("base64")}`;

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0e1726", padding: 72, color: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={LOGO} width={72} height={72} alt="" />
          <div style={{ fontSize: 36, fontWeight: 700 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 950 }}>Car Parking Shades Built for Kenyan Sun and Rain</div>
          <div style={{ marginTop: 24, fontSize: 32, color: "#c9a55a" }}>Car shades · Shade nets · Carports · Shade sails</div>
        </div>
        <div style={{ display: "flex", height: 18, width: "100%", background: "#1f5fbf", borderRadius: 9 }} />
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
