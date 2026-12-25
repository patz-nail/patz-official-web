import Link from "next/link";
import type { Metadata } from "next";
import { Frame, JsonLd } from "@/components/SubpageShell";
import { ReadCta } from "@/components/blog/BlogParts";
import { GuideTile } from "@/components/blog/GuideParts";
import { GUIDES } from "@/lib/guides";
import { SITE_URL, SHARE_IMAGE } from "@/lib/constants";

const TITLE = "네일 가이드";
const DESCRIPTION =
  "젤네일, 프렌치, 마블, 오로라 네일의 특징과 손톱 모양 고르는 법, 네일 용어, 네일샵 선택 체크리스트를 소개해요.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guide",
    types: { "application/rss+xml": [{ url: "/rss.xml", title: "PATZ 네일 가이드" }] },
  },
  openGraph: { type: "website", url: "/guide", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/guide#page`,
      url: `${SITE_URL}/guide`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "ko-KR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      hasPart: GUIDES.map((g) => ({
        "@type": "Article",
        headline: g.title,
        url: `${SITE_URL}/guide/${g.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: TITLE, item: `${SITE_URL}/guide` },
      ],
    },
  ],
};

const GROUPS = [
  { group: "디자인", title: "디자인별 가이드" },
  { group: "기본 정보", title: "네일 받기 전에 볼 가이드" },
];

export default function GuideIndexPage() {
  return (
    <Frame here="/blog" read>
      <JsonLd data={jsonLd} />
      <main className="bl">
        <header>
          <Link href="/blog" className="bp-back">파츠 블로그</Link>
          <h1>{TITLE}</h1>
          <p>{DESCRIPTION}</p>
        </header>
        {GROUPS.map((g) => (
          <section key={g.group}>
            <h2>{g.title}</h2>
            <div className={`gd-tiles${g.group === "기본 정보" ? " is-wide" : ""}`}>{GUIDES.filter((x) => x.group === g.group).map((x) => <GuideTile key={x.slug} guide={x} />)}</div>
          </section>
        ))}
        <ReadCta />
      </main>
    </Frame>
  );
}
