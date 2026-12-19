// Shared pieces for the generated Open Graph cards (home + guides).

// Pretendard (same family the site ships) so Korean text renders. Loaded at build
// time; callers fall back to Latin-only copy when the fetch fails rather than
// breaking the build or emitting tofu glyphs.
const FONT_URL =
  "https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/public/static/Pretendard-Bold.otf";

export async function loadOgFont(): Promise<ArrayBuffer | null> {
  try {
    const res = await fetch(FONT_URL);
    if (!res.ok) return null;
    return await res.arrayBuffer();
  } catch {
    return null;
  }
}

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_INK = "#15173d";
export const OG_PINK = "#e8175d";
export const OG_MUTED = "#b9c0d4";
export const OG_BACKGROUND = `linear-gradient(135deg, ${OG_INK} 0%, #1e1547 60%, #2a0f3a 100%)`;
