import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { loadOgFont, OG_INK, OG_SIZE } from "@/lib/og";

// The picture that comes with a shared article, drawn from the article itself: its title, its label and its own
// picture on the site's sky. A new entry in lib/blog.ts or lib/guides.ts gets one at build time by itself.
type Card = {
  label: string; // "블로그", "네일 가이드"
  title: string;
  picture: string; // under public/
  photo?: boolean; // a photo fills the right side; a 3D object stands free
  night?: boolean; // the owners' side of the site is dark
};

// Read while building only, so the files need not travel with the server.
const file = (...p: string[]) => readFile(join(/* turbopackIgnore: true */ process.cwd(), ...p));
const uri = (type: string, b: Buffer) => `data:image/${type};base64,${b.toString("base64")}`;

// Breaks a title between words into the fewest lines that fit, as even as they can be.
// (The renderer's own wrapping puts a comma at the start of a line.)
const wide = (t: string) => [...t].reduce((n, c) => n + (/[가-힣]/.test(c) ? 0.87 : /[A-Z]/.test(c) ? 0.68 : c === " " ? 0.24 : 0.5), 0);
function split(title: string, max: number): string[] {
  const words = title.split(" ");
  const cut = (from: number, n: number): string[] => {
    if (n === 1) return [words.slice(from).join(" ")];
    let best: string[] = [];
    for (let i = from + 1; i <= words.length - n + 1; i++) {
      const got = [words.slice(from, i).join(" "), ...cut(i, n - 1)];
      if (!best.length || Math.max(...got.map(wide)) < Math.max(...best.map(wide))) best = got;
    }
    return best;
  };
  for (let n = 1; n < Math.min(4, words.length); n++) {
    const got = cut(0, n);
    if (Math.max(...got.map(wide)) <= max) return got;
  }
  return cut(0, Math.min(4, words.length));
}

export async function articleCard({ label, title, picture, photo, night }: Card) {
  const size = title.length > 26 ? 60 : 68;
  const ink = night ? "#ffffff" : OG_INK;
  const [font, sky, mark, word, art] = await Promise.all([
    loadOgFont(),
    file("assets/og", night ? "night.jpg" : "day.jpg"),
    file("public/brand/patz-mark.svg"),
    file("public/brand", night ? "patz-wordmark-white.svg" : "patz-wordmark.svg"),
    file("public", picture).then((b) => (photo ? sharp(b).resize(470, 630, { fit: "cover" }).jpeg({ quality: 90 }) : sharp(b).resize(420, 420, { fit: "inside" }).png()).toBuffer()), // the renderer cannot read webp
  ]);
  if (!font) throw new Error("assets/fonts/Pretendard-Bold.otf is missing");

  /* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text */
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", position: "relative", color: ink, fontFamily: "Pretendard", letterSpacing: "-0.02em" }}>
        <img src={uri("jpeg", sky)} width={1200} height={630} style={{ position: "absolute", left: 0, top: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 760, height: "100%", paddingLeft: 80 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <img src={uri("svg+xml", mark)} width={52} height={52} style={{ borderRadius: 13 }} />
            <img src={uri("svg+xml", word)} width={104} height={34} style={{ marginLeft: 13 }} />
            <div style={{ display: "flex", marginLeft: 20, padding: "9px 18px", borderRadius: 99, fontSize: 25, background: night ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.7)" }}>{label}</div>
          </div>
          <div style={{ display: "flex", marginTop: 34, flexDirection: "column", fontSize: size, lineHeight: 1.28 }}>{split(title, 640 / size).map((l) => <div key={l} style={{ display: "flex", whiteSpace: "nowrap" }}>{l}</div>)}</div>
        </div>
        {photo ? (
          <img src={uri("jpeg", art)} width={470} height={630} style={{ position: "absolute", right: 0, top: 0, borderRadius: "44px 0 0 44px" }} />
        ) : (
          <div style={{ display: "flex", position: "absolute", right: 40, top: 115, width: 400, height: 400, alignItems: "center", justifyContent: "center" }}>
            <img src={uri("png", art)} width={400} height={400} style={{ objectFit: "contain" }} />
          </div>
        )}
      </div>
    ),
    { ...OG_SIZE, fonts: [{ name: "Pretendard", data: font, weight: 700 as const, style: "normal" as const }] },
  );
}
