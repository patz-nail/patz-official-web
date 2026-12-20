import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared pieces for the generated Open Graph cards (home + guides).

// Pretendard (same family the site ships) so Korean text renders. Read from the repo:
// a copy downloaded at build time was cached corrupted twice and broke the build.
// Callers fall back to Latin-only copy when this returns null.
export async function loadOgFont(): Promise<Buffer | null> {
  try {
    return await readFile(join(process.cwd(), "assets/fonts/Pretendard-Bold.otf"));
  } catch {
    return null;
  }
}

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_INK = "#15173d";
export const OG_PINK = "#e8175d";
export const OG_MUTED = "#b9c0d4";
export const OG_BACKGROUND = `linear-gradient(135deg, ${OG_INK} 0%, #1e1547 60%, #2a0f3a 100%)`;
