import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Frame, JsonLd } from "@/components/SubpageShell";
import { BlogCover, PostCard } from "@/components/blog/BlogParts";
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
    <Frame here="/blog" read>
      <JsonLd data={jsonLd} />
      <main>
        <article className="bp">
          <Link href="/blog" className="bp-back">파츠 노트</Link>
          <h1>{post.title}</h1>
          <p className="bp-by">
            {BLOG_AUTHOR}, <time dateTime={post.date}>{fmtDate(post.date)}</time>, 읽는 데 {post.minutes}분
          </p>
          <BlogCover post={post} />

          {/* 한 줄 답: 검색·AI 답변에서 가장 먼저 인용되는 부분 */}
          <p className="bp-short">{post.answer}</p>

          <nav aria-label="목차" className="bp-toc">
            <b>목차</b>
            <ol>
              {post.sections.map((s, i) => <li key={s.h2}><a href={`#${anchor(i)}`}>{s.h2}</a></li>)}
              <li><a href="#faq">자주 묻는 질문</a></li>
            </ol>
          </nav>

          {post.sections.map((s, i) => (
            <section key={s.h2} id={anchor(i)}>
              <h2>{s.h2}</h2>
              {s.paras?.map((p) => <p key={p}>{p}</p>)}
              {s.table && (
                <div className="bp-table">
                  <table>
                    <thead><tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                    <tbody>
                      {s.table.rows.map((r) => (
                        <tr key={r.join()}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.list && <ul className="bp-dots">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              {s.steps && <ol className="bp-steps">{s.steps.map((st) => <li key={st.title}>{st.title}<span>{st.body}</span></li>)}</ol>}
              {s.tip && <aside className="bp-tip"><b>파츠에서는</b>{s.tip}</aside>}
            </section>
          ))}

          <section id="faq">
            <h2>자주 묻는 질문</h2>
            {post.faq.map((f) => (
              <details key={f.q} open>
                <summary><h3>{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </section>

          <aside className="bp-cta">
            <div>
              <b>{forPartner ? "예약 받기부터 정산까지, 파츠 하나로" : "내 취향 네일, 파츠에서 찾고 바로 예약 요청해요"}</b>
              <p>{forPartner ? "사업자등록번호와 미용업 신고증이면 신청할 수 있어요." : "앱은 무료예요. 취향을 고르면 비슷한 디자인을 추천해 줘요."}</p>
            </div>
            {forPartner ? <a href={PARTNER_SIGNUP_URL} target="_blank" rel="noopener noreferrer">입점 바로가기</a> : <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">앱 받기</a>}
          </aside>
        </article>

        <div className="bl is-more">
          <section>
            <h2>함께 읽으면 좋은 글</h2>
            <div className="bl-grid">{relatedPosts(post).map((p) => <PostCard key={p.slug} post={p} />)}</div>
          </section>
        </div>
      </main>
    </Frame>
  );
}
