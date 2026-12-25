import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { POSTS } from "@/lib/blog";
import { GUIDES } from "@/lib/guides";
import { LEGAL_DOCS } from "@/lib/legal";

// Fixed dates, not `new Date()`: a lastModified that changes on every build tells
// crawlers every page changed and gets ignored. Bump these when content changes.
const HOME_UPDATED = "2026-12-21";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestGuide = GUIDES.map((g) => g.updated).sort().at(-1) ?? HOME_UPDATED;
  const latestPost = POSTS.map((p) => p.updated ?? p.date).sort().at(-1) ?? HOME_UPDATED;

  return [
    { url: SITE_URL, lastModified: HOME_UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/guide`, lastModified: latestGuide, changeFrequency: "weekly", priority: 0.8 },
    ...GUIDES.map((g) => ({
      url: `${SITE_URL}/guide/${g.slug}`,
      lastModified: g.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/blog`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 },
    ...POSTS.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.updated ?? p.date,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/news`, lastModified: "2026-12-21", changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE_URL}/team`, lastModified: "2026-12-19", changeFrequency: "yearly", priority: 0.5 },
    ...LEGAL_DOCS.map((d) => ({
      url: `${SITE_URL}/legal/${d.slug}`,
      lastModified: d.updated,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    // Nail MBTI quiz (proxied from its own Vercel project; canonical is patz.kr).
    { url: `${SITE_URL}/nail-mbti`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
