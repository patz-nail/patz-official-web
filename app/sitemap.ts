import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { GUIDES } from "@/lib/guides";

// Fixed dates, not `new Date()`: a lastModified that changes on every build tells
// crawlers every page changed and gets ignored. Bump these when content changes.
const HOME_UPDATED = "2026-12-19";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestGuide = GUIDES.map((g) => g.updated).sort().at(-1) ?? HOME_UPDATED;

  return [
    { url: SITE_URL, lastModified: HOME_UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/guide`, lastModified: latestGuide, changeFrequency: "weekly", priority: 0.8 },
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}/guide/${g.slug}`,
      lastModified: g.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/team`, lastModified: "2026-12-19", changeFrequency: "yearly", priority: 0.5 },
    // Nail MBTI quiz (proxied from its own Vercel project; canonical is patz.kr).
    { url: `${SITE_URL}/nail-mbti`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
