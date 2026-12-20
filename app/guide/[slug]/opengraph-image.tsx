import { ImageResponse } from "next/og";
import { GUIDES, getGuide } from "@/lib/guides";
import { loadOgFont, OG_BACKGROUND, OG_MUTED, OG_PINK, OG_SIZE } from "@/lib/og";

// Per-guide social card: the guide title on the brand background, so shared links
// and search/AI previews show what the article is about.
export const alt = "PATZ 네일 가이드";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  const font = await loadOgFont();
  const korean = font !== null && guide !== undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: OG_BACKGROUND,
          padding: "88px",
          color: "#ffffff",
          fontFamily: korean ? "Pretendard" : "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div style={{ width: "28px", height: "28px", borderRadius: "9999px", background: OG_PINK }} />
          <div style={{ fontSize: "40px", fontWeight: 700, letterSpacing: "2px" }}>patz</div>
          <div style={{ fontSize: "32px", color: OG_MUTED, marginLeft: "12px" }}>
            {korean ? "네일 가이드" : "Nail guide"}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: "68px", fontWeight: 700, lineHeight: 1.3, wordBreak: "keep-all" }}>
          {korean ? guide.title : "PATZ Nail Guide"}
        </div>
        <div style={{ fontSize: "30px", color: OG_MUTED }}>patz.kr/guide</div>
      </div>
    ),
    font
      ? { ...size, fonts: [{ name: "Pretendard", data: font, weight: 700 as const, style: "normal" as const }] }
      : { ...size },
  );
}
