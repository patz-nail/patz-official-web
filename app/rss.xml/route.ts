import { GUIDES } from "@/lib/guides";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/constants";

// RSS feed of the nail guides. Naver Search Advisor (요청 → RSS 제출) and feed
// readers use it to pick up new articles quickly. Built once at build time.
export const dynamic = "force-static";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Guide dates are plain days; publish them as 09:00 KST.
const rfc822 = (day: string) => new Date(`${day}T09:00:00+09:00`).toUTCString();

export function GET() {
  const guides = [...GUIDES].sort((a, b) => b.published.localeCompare(a.published));
  const lastBuild = guides.map((g) => g.updated).sort().at(-1) ?? guides[0]?.published;

  const items = guides
    .map((g) => {
      const url = `${SITE_URL}/guide/${g.slug}`;
      return `    <item>
      <title>${escape(g.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(g.summary)}</description>
      <pubDate>${rfc822(g.published)}</pubDate>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${SITE_NAME} 네일 가이드`)}</title>
    <link>${SITE_URL}/guide</link>
    <description>${escape(SITE_DESCRIPTION)}</description>
    <language>ko-KR</language>
    ${lastBuild ? `<lastBuildDate>${rfc822(lastBuild)}</lastBuildDate>` : ""}
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
