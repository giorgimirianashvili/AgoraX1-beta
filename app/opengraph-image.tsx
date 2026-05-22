import { ImageResponse } from "next/og";
import { siteConfig } from "./seo";

// SEO: Dynamic Open Graph image used when AgoraX links are shared on social platforms.
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#ffffff",
          color: "#111827",
          padding: "72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 800, color: "#dc2626" }}>
          {siteConfig.name}
        </div>
        <div style={{ marginTop: 28, fontSize: 52, fontWeight: 700 }}>
          თავისუფალი სიტყვის პლატფორმა
        </div>
        <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.35, maxWidth: 940 }}>
          პოლიტიკური დისკუსიები, მედიის წყაროები და ცივილური საზოგადოებრივი საუბარი.
        </div>
      </div>
    ),
    size,
  );
}

