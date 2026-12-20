import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCover, BlogHeader, PostCard } from "@/components/blog/BlogParts";
import SiteFooter from "@/components/site/SiteFooter";
import { BLOG_AUTHOR, POSTS, fmtDate, getPost, relatedPosts } from "@/lib/blog";
import { APP_STORE_URL, LOGO_MARK, PARTNER_SIGNUP_URL, SITE_NAME, SITE_URL } from "@/lib/constants";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: { absolute: post.title },
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: BLOG_AUTHOR }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      siteName: SITE_NAME,
      locale: "ko_KR",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      section: post.category,
      tags: post.keywords,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

const anchor = (i: number) => `s${i + 1}`;

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const forPartner = post.category === "사장님";

  // 구조화 데이터: 글(BlogPosting) + 자주 묻는 질문(FAQPage) + 경로(BreadcrumbList).
  // 화면에 보이는 내용과 똑같이 맞춘다 (구글 정책 & AI 답변 인용용).
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        headline: post.title,
        description: post.description,
        abstract: post.answer,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        inLanguage: "ko-KR",
        keywords: post.keywords.join(", "),
        articleSection: post.category,
        author: { "@type": "Organization", name: BLOG_AUTHOR, url: `${SITE_URL}/blog` },
        publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, logo: { "@type": "ImageObject", url: `${SITE_URL}${LOGO_MARK}` } },
        mainEntityOfPage: url,
        image: `${url}/opengraph-image`,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "블로그", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <BlogHeader />
      <main className="mx-auto max-w-[760px] px-5 pt-10 pb-24 md:px-8 md:pt-14">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <nav aria-label="경로" className="text-[13px] text-iron-400">
          <Link href="/" className="hover:text-brand-ink">홈</Link>
          <span className="mx-1.5">›</span>
          <Link href="/blog" className="hover:text-brand-ink">블로그</Link>
          <span className="mx-1.5">›</span>
          <span>{post.category}</span>
        </nav>

        <article className="mt-6">
          <header>
            <h1 className="text-[28px] leading-[1.35] font-bold tracking-[-0.03em] md:text-[38px]" style={{ wordBreak: "keep-all" }}>
              {post.title}
            </h1>
            <p className="mt-4 text-[14px] text-iron-400">
              {BLOG_AUTHOR} · <time dateTime={post.date}>{fmtDate(post.date)}</time> · {post.minutes}분 읽기
            </p>
            <div className="mt-8">
              <BlogCover post={post} size="lg" />
            </div>
          </header>

          {/* 한 줄 답: 검색·AI 답변에서 가장 먼저 인용되는 부분 */}
          <section aria-label="한 줄 답" className="mt-10 rounded-2xl border border-brand-pink/20 bg-brand-blush/60 p-6">
            <p className="text-[13px] font-bold tracking-[0.06em] text-brand-pink">한 줄 답</p>
            <p className="mt-2 text-[17px] leading-[1.75] font-semibold" style={{ wordBreak: "keep-all" }}>{post.answer}</p>
          </section>

          <nav aria-label="목차" className="mt-10 rounded-2xl bg-cool-50 p-6">
            <p className="text-[14px] font-bold">목차</p>
            <ol className="mt-3 flex flex-col gap-2 text-[15px] text-iron-600">
              {post.sections.map((s, i) => (
                <li key={s.h2}><a href={`#${anchor(i)}`} className="hover:text-brand-ink hover:underline">{i + 1}. {s.h2}</a></li>
              ))}
              <li><a href="#faq" className="hover:text-brand-ink hover:underline">{post.sections.length + 1}. 자주 묻는 질문</a></li>
            </ol>
          </nav>

          <div className="mt-4">
            {post.sections.map((s, i) => (
              <section key={s.h2} id={anchor(i)} className="scroll-mt-24 pt-12">
                <h2 className="text-[22px] leading-[1.4] font-bold tracking-[-0.02em] md:text-[26px]" style={{ wordBreak: "keep-all" }}>{s.h2}</h2>
                {s.paras?.map((p) => (
                  <p key={p} className="mt-4 text-[16px] leading-[1.85] text-iron-700" style={{ wordBreak: "keep-all" }}>{p}</p>
                ))}
                {s.table && (
                  <div className="mt-5 overflow-x-auto rounded-xl border border-brand-ink/10">
                    <table className="w-full min-w-[480px] border-collapse text-left text-[14.5px] leading-[1.6]">
                      <thead className="bg-cool-50">
                        <tr>{s.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-bold">{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((r) => (
                          <tr key={r.join()} className="border-t border-brand-ink/10">
                            {r.map((c, j) => j === 0 ? <th key={j} scope="row" className="px-4 py-3 font-semibold whitespace-nowrap">{c}</th> : <td key={j} className="px-4 py-3 text-iron-700">{c}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {s.list && (
                  <ul className="mt-5 flex flex-col gap-2.5">
                    {s.list.map((l) => (
                      <li key={l} className="flex gap-3 text-[16px] leading-[1.7] text-iron-700">
                        <span className="mt-[11px] h-1.5 w-1.5 flex-none rounded-full bg-brand-pink" aria-hidden="true" />
                        <span style={{ wordBreak: "keep-all" }}>{l}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.steps && (
                  <ol className="mt-5 flex flex-col gap-4">
                    {s.steps.map((st, k) => (
                      <li key={st.title} className="flex gap-4">
                        <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand-ink text-[13px] font-bold text-white">{k + 1}</span>
                        <span className="flex flex-col gap-1">
                          <b className="text-[16px]">{st.title}</b>
                          <span className="text-[15px] leading-[1.7] text-iron-600" style={{ wordBreak: "keep-all" }}>{st.body}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
                {s.tip && (
                  <aside className="mt-6 rounded-xl border-l-4 border-brand-pink bg-white p-5 shadow-[0_8px_24px_-16px_rgb(21_23_61/0.25)]">
                    <p className="text-[13px] font-bold text-brand-pink">파츠에서는</p>
                    <p className="mt-1.5 text-[15px] leading-[1.75] text-iron-700" style={{ wordBreak: "keep-all" }}>{s.tip}</p>
                  </aside>
                )}
              </section>
            ))}

            <section id="faq" className="scroll-mt-24 pt-14">
              <h2 className="text-[22px] font-bold tracking-[-0.02em] md:text-[26px]">자주 묻는 질문</h2>
              <div className="mt-5 flex flex-col divide-y divide-brand-ink/10 rounded-2xl border border-brand-ink/10 bg-white">
                {post.faq.map((f) => (
                  <details key={f.q} className="group px-5 py-4" open>
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                      <h3 className="text-[16px] leading-[1.5] font-bold" style={{ wordBreak: "keep-all" }}>Q. {f.q}</h3>
                      <span className="mt-0.5 text-iron-400 transition-transform group-open:rotate-180" aria-hidden="true">⌄</span>
                    </summary>
                    <p className="mt-2 text-[15px] leading-[1.75] text-iron-600" style={{ wordBreak: "keep-all" }}>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </article>

        <section aria-label="파츠 안내" className="mt-16 flex flex-col items-start gap-4 rounded-3xl bg-brand-ink p-7 text-white md:flex-row md:items-center md:justify-between md:p-9">
          <div>
            <p className="text-[20px] font-bold tracking-[-0.02em]" style={{ wordBreak: "keep-all" }}>
              {forPartner ? "예약 받기부터 정산까지, 사장님 센터 하나로" : "내 취향 네일, 파츠에서 찾고 바로 예약 요청해요"}
            </p>
            <p className="mt-2 text-[14px] text-white/70">{forPartner ? "사업자등록번호와 미용업 신고증이면 신청할 수 있어요." : "앱은 무료예요. 취향을 고르면 비슷한 디자인을 추천해 줘요."}</p>
          </div>
          <a href={forPartner ? PARTNER_SIGNUP_URL ?? "/#partner" : APP_STORE_URL} className="flex-none rounded-full bg-brand-pink px-6 py-3.5 text-[15px] font-bold hover:bg-brand-pink/90">
            {forPartner ? (PARTNER_SIGNUP_URL ? "입점 신청하기" : "사장님 센터 보기") : "파츠 앱 받기"}
          </a>
        </section>

        <section aria-labelledby="more" className="mt-16">
          <h2 id="more" className="text-[20px] font-bold">함께 읽으면 좋은 글</h2>
          <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-3">
            {relatedPosts(post).map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
