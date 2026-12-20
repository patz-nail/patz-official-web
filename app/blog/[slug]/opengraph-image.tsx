import { ImageResponse } from "next/og";
import { POSTS, TONES, getPost } from "@/lib/blog";

// 글마다 다른 1200×630 공유 이미지 (카톡·인스타·검색 미리보기). 화면의 표지와 같은 색 결.
export const alt = "파츠 노트";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

const FONT_URL = "https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/public/static/Pretendard-Bold.otf";

async function loadFont(): Promise<ArrayBuffer | null> {
  try {
    const res = await fetch(FONT_URL);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  const font = await loadFont();
  const t = TONES[post?.tone ?? "ink"];
  const title = font && post ? post.title : "PATZ Blog";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: t.bg,
          color: t.fg,
          padding: "80px",
          fontFamily: font ? "Pretendard" : "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", fontSize: "30px", fontWeight: 700, color: t.accent }}>
          {font ? `파츠 노트 · ${post?.category ?? ""}` : "patz note"}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 30 ? "62px" : "72px", fontWeight: 700, lineHeight: 1.3, maxWidth: "980px" }}>
          {title}
        </div>
        <div style={{ display: "flex", fontSize: "34px", fontWeight: 700, letterSpacing: "2px" }}>patz</div>
        <div style={{ position: "absolute", right: "-60px", bottom: "-80px", width: "320px", height: "320px", borderRadius: "9999px", background: t.accent, opacity: 0.25 }} />
      </div>
    ),
    font ? { ...size, fonts: [{ name: "Pretendard", data: font, weight: 700 as const, style: "normal" as const }] } : { ...size },
  );
}
