import type { Metadata } from "next";
import Link from "next/link";
import { Frame, JsonLd } from "@/components/SubpageShell";
import { PostCard, ReadCta, fromPost } from "@/components/blog/BlogParts";
import { GuideTile } from "@/components/blog/GuideParts";
import { POSTS, type BlogCategory } from "@/lib/blog";
import { GUIDES } from "@/lib/guides";
import { SITE_URL, SITE_NAME, SHARE_IMAGE } from "@/lib/constants";

const TITLE = "파츠 블로그 | 네일 정보와 네일샵 운영";
const DESC = "젤네일 유지 기간, 타샵 제거, 사진 예약 방법과 네일샵 예약 관리 방법을 소개해요.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title: TITLE, description: DESC, siteName: SITE_NAME, locale: "ko_KR", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [SHARE_IMAGE] },
};

const GROUPS: { cat: BlogCategory; title: string; sub: string }[] = [
  { cat: "손님", title: "네일 받기 전에", sub: "디자인 고르기부터 예약까지" },
  { cat: "원장님", title: "네일샵 운영", sub: "예약과 일정 관리" },
];

export default function BlogIndex() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        name: "파츠 블로그",
        url: `${SITE_URL}/blog`,
        description: DESC,
        inLanguage: "ko-KR",
        publisher: { "@id": `${SITE_URL}/#organization` },
        blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE_URL}/blog/${p.slug}`, datePublished: p.date })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "블로그", item: `${SITE_URL}/blog` },
        ],
      },
    ],
  };

  return (
    <Frame here="/blog" read>
      <JsonLd data={jsonLd} />
      <main className="bl">
        <header>
          <h1>파츠 블로그</h1>
          <p>네일 받기 전에 알아 둘 내용과 네일샵 운영 방법을 소개해요.</p>
        </header>
        {GROUPS.map((g) => (
          <section key={g.cat} data-group={g.cat}>
            <h2>{g.title}</h2>
            <p>{g.sub}</p>
            <div className="bl-grid">
              {POSTS.filter((p) => p.category === g.cat).map((p, i) => <PostCard key={p.slug} entry={fromPost(p)} lead={i === 0} />)}
            </div>
          </section>
        ))}
        <section>
          <h2><Link href="/guide">네일 가이드</Link></h2>
          <p>네일 종류와 손톱 모양, 용어 정리</p>
          <div className="gd-tiles">{GUIDES.filter((g) => g.group === "디자인").map((g) => <GuideTile key={g.slug} guide={g} />)}</div>
          <div className="gd-tiles is-wide">{GUIDES.filter((g) => g.group === "기본 정보").map((g) => <GuideTile key={g.slug} guide={g} />)}</div>
        </section>
        <div data-for="guest"><ReadCta /></div>
        <div data-for="owner"><ReadCta owner /></div>
      </main>
    </Frame>
  );
}
