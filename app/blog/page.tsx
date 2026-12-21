import type { Metadata } from "next";
import Link from "next/link";
import { Frame, JsonLd } from "@/components/SubpageShell";
import { PostCard } from "@/components/blog/BlogParts";
import { POSTS, type BlogCategory } from "@/lib/blog";
import { GUIDES } from "@/lib/guides";
import { SITE_URL, SITE_NAME } from "@/lib/constants";

const TITLE = "파츠 노트 — 네일 고르기 & 네일샵 운영 가이드";
const DESC = "젤네일 유지 기간, 타샵 제거, 사진으로 예약하기처럼 네일 받기 전에 궁금한 것과, 예약 관리처럼 네일샵 운영에 필요한 것을 정리한 파츠 블로그예요.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title: TITLE, description: DESC, siteName: SITE_NAME, locale: "ko_KR" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const GROUPS: { cat: BlogCategory; title: string; sub: string }[] = [
  { cat: "손님", title: "네일 받기 전에", sub: "디자인 고르기부터 예약까지" },
  { cat: "사장님", title: "네일샵 운영", sub: "예약 관리, 스케줄" },
];

export default function BlogIndex() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE_URL}/blog#blog`,
        name: "파츠 노트",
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
          <h1>파츠 노트</h1>
          <p>네일 받기 전에 궁금한 것, 네일샵을 운영하며 막히는 것을 짧고 정확하게 정리해요.</p>
        </header>
        {GROUPS.map((g) => (
          <section key={g.cat} data-group={g.cat}>
            <h2>{g.title}</h2>
            <p>{g.sub}</p>
            <div className="bl-grid">
              {POSTS.filter((p) => p.category === g.cat).map((p, i) => <PostCard key={p.slug} post={p} lead={i === 0} />)}
            </div>
          </section>
        ))}
        <section>
          <h2>네일 가이드</h2>
          <p>네일 종류와 손톱 모양, 용어 정리</p>
          <ul className="bl-list">
            {GUIDES.map((g) => <li key={g.slug}><Link href={`/guide/${g.slug}`}>{g.title}</Link></li>)}
          </ul>
        </section>
      </main>
    </Frame>
  );
}
