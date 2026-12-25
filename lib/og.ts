import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared pieces for the generated share pictures (see articleCard.tsx).

// Pretendard (same family the site ships) so Korean text renders. Read from the repo:
// a copy downloaded at build time was cached corrupted twice and broke the build.
export async function loadOgFont(): Promise<Buffer | null> {
  try {
    return await readFile(join(process.cwd(), "assets/fonts/Pretendard-Bold.otf"));
  } catch {
    return null;
  }
}

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_INK = "#15173d";
