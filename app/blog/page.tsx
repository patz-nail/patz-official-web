import type { Metadata } from "next";
import { BlogHeader, PostCard } from "@/components/blog/BlogParts";
import SiteFooter from "@/components/site/SiteFooter";
import { POSTS, type BlogCategory } from "@/lib/blog";
import { SITE_URL, SITE_NAME } from "@/lib/constants";

const TITLE = "파츠 노트 — 네일 고르기 & 네일샵 운영 가이드";
const DESC = "젤네일 유지 기간, 타샵 제거, 예약금 환불처럼 네일 받기 전에 궁금한 것과, 노쇼·예약 관리처럼 네일샵 운영에 필요한 것을 정리한 파츠 블로그예요.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title: TITLE, description: DESC, siteName: SITE_NAME, locale: "ko_KR" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const GROUPS: { cat: BlogCategory; title: string; sub: string }[] = [
  { cat: "손님", title: "네일 받기 전에", sub: "디자인 고르기부터 예약·환불까지" },
  { cat: "사장님", title: "네일샵 운영", sub: "노쇼, 예약 관리, 스케줄" },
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
    <>
      <BlogHeader />
      <main className="mx-auto max-w-[1120px] px-5 pt-14 pb-24 md:px-8 md:pt-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <p className="text-[13px] font-bold tracking-[0.12em] text-brand-pink">BLOG</p>
        <h1 className="mt-3 text-[34px] leading-[1.2] font-bold tracking-[-0.03em] md:text-[48px]">파츠 노트</h1>
        <p className="mt-4 max-w-[560px] text-[16px] leading-[1.7] text-iron-600" style={{ wordBreak: "keep-all" }}>
          네일 받기 전에 궁금한 것, 네일샵을 운영하며 막히는 것을 짧고 정확하게 정리해요.
        </p>

        {GROUPS.map((g) => {
          const list = POSTS.filter((p) => p.category === g.cat);
          return (
            <section key={g.cat} aria-labelledby={`g-${g.cat}`} className="mt-16">
              <div className="flex items-baseline justify-between border-b border-brand-ink/10 pb-4">
                <h2 id={`g-${g.cat}`} className="text-[22px] font-bold tracking-[-0.02em]">
                  {g.title} <span className="ml-1 text-[15px] font-medium text-iron-400">{g.sub}</span>
                </h2>
                <span className="text-[14px] text-iron-400">{list.length}개</span>
              </div>
              <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((p) => <PostCard key={p.slug} post={p} />)}
              </div>
            </section>
          );
        })}
      </main>
      <SiteFooter />
    </>
  );
}
