import type { Metadata } from "next";
import { Frame, JsonLd } from "@/components/SubpageShell";
import { ReadCta } from "@/components/blog/BlogParts";
import { fmtDate } from "@/lib/blog";
import { INSTAGRAM_URL, SITE_NAME, SITE_URL, SHARE_IMAGE } from "@/lib/constants";
import { NEWS } from "@/lib/news";

const TITLE = "소식";
const DESCRIPTION = "파츠 앱의 새 기능과 업데이트 소식, 네일 취향 테스트를 안내합니다.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/news" },
  openGraph: { type: "website", url: "/news", title: TITLE, description: DESCRIPTION, siteName: SITE_NAME, locale: "ko_KR", images: [SHARE_IMAGE] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/news#page`,
  url: `${SITE_URL}/news`,
  name: TITLE,
  description: DESCRIPTION,
  inLanguage: "ko-KR",
  isPartOf: { "@id": `${SITE_URL}/#website` },
};

const out = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

export default function NewsPage() {
  return (
    <Frame here="/news" read>
      <JsonLd data={jsonLd} />
      <main className="bl nw">
        <header>
          <h1>파츠 소식</h1>
          <p>파츠의 새 기능과 업데이트 소식을 전해 드립니다.</p>
        </header>

        {/* The quiz is its own project, served under /nail-mbti (see next.config.ts). */}
        <a className="nw-test" href="/nail-mbti">
          <div>
            <h2>네일로 알아보는<br />내 취향 테스트</h2>
            <p>마음에 드는 네일을 고르면 멘헤라력과 모에력을 알려 드려요. 2분 정도 걸려요.</p>
            <span>테스트 시작하기</span>
          </div>
          <div className="nw-hands" aria-hidden="true">
            {["hand-plum", "hand-cherry", "hand-chrome"].map((h) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={h} src={`/3d/${h}.webp`} alt="" />
            ))}
          </div>
        </a>

        <section>
          <h2>새 소식</h2>
          <ul className="nw-list">
            {NEWS.map((n) => (
              <li key={n.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/3d/${n.icon}.webp`} alt="" />
                <div>
                  <h3>{n.title}</h3>
                  <p>{n.body}</p>
                  {n.link && <a href={n.link.href} {...out(n.link.href)}>{n.link.label}</a>}
                </div>
                {n.date ? <time dateTime={n.date}>{fmtDate(n.date)}</time> : <em>준비 중</em>}
              </li>
            ))}
          </ul>
          <p className="nw-more">더 많은 소식은 <a href={INSTAGRAM_URL} {...out(INSTAGRAM_URL)}>인스타그램</a>에서 확인하세요.</p>
        </section>
        <div data-for="guest"><ReadCta /></div>
        <div data-for="owner"><ReadCta owner /></div>
      </main>
    </Frame>
  );
}
