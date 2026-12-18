import { ImageResponse } from "next/og";

/**
 * Social preview image (1200 x 630) for every page: /og?title=...&eyebrow=...
 * Built from the page title in the site colours, so shared links never show a cropped logo.
 */
export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || "Craft and Code").slice(0, 90);
  const eyebrow = searchParams.get("eyebrow")?.slice(0, 30);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "white",
          backgroundColor: "#050c20",
          backgroundImage:
            "radial-gradient(circle at 88% 0%, rgba(22,115,184,0.55) 0%, rgba(5,12,32,0) 55%), radial-gradient(circle at 0% 100%, rgba(60,200,245,0.16) 0%, rgba(5,12,32,0) 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: "#3cc8f5" }} />
          Craft and Code
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {eyebrow ? (
            <div style={{ fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#8fe3ff" }}>
              {eyebrow}
            </div>
          ) : null}
          <div style={{ fontSize: title.length > 40 ? 64 : 80, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            {title}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#94a3b8" }}>
          <span>AI, ERP, web, mobile and cloud software</span>
          <span>craftandcode.in</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
