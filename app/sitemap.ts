import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { POSTS } from "@/lib/blog";

// 홈 + 블로그 목록 + 글마다 한 줄. 글은 lib/blog.ts에 추가하면 여기 자동으로 들어간다.
export default function sitemap(): MetadataRoute.Sitemap {
  const latest = POSTS.map((p) => p.updated ?? p.date).sort().at(-1);
  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/blog`, lastModified: latest ? new Date(latest) : new Date(), changeFrequency: "weekly", priority: 0.8 },
    ...POSTS.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.updated ?? p.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
