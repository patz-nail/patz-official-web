import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubpageShell, { Breadcrumbs, JsonLd } from "@/components/SubpageShell";
import { GUIDES, getGuide } from "@/lib/guides";
import { HOME_PATH, APP_STORE_URL, SITE_NAME, SITE_URL } from "@/lib/constants";

type Props = { params: Promise<{ slug: string }> };

// Only the guides in lib/guides.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const url = `/guide/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: guide.title,
      description: guide.description,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.description },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const url = `${SITE_URL}/guide/${guide.slug}`;
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.description,
        url,
        mainEntityOfPage: url,
        inLanguage: "ko-KR",
        datePublished: guide.published,
        dateModified: guide.updated,
        keywords: guide.keywords.join(", "),
        image: `${url}/opengraph-image`,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: guide.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "네일 가이드", item: `${SITE_URL}/guide` },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      },
    ],
  };

  return (
    <SubpageShell here="/blog">
      <JsonLd data={jsonLd} />
      <article>
        <Breadcrumbs
          items={[
            { name: "홈", href: HOME_PATH }, { name: "블로그", href: "/blog" },
            { name: "네일 가이드", href: "/guide" },
            { name: guide.title },
          ]}
        />
        <h1 className="mt-6 break-keep text-[1.75rem] font-bold leading-[1.35] tracking-[-0.02em] text-iron-900 md:text-[2.5rem]">
          {guide.title}
        </h1>
        <p className="mt-3 text-[0.8125rem] text-iron-500 md:text-[0.875rem]">
          {SITE_NAME} 에디터 · 업데이트{" "}
          <time dateTime={guide.updated}>{guide.updated.replaceAll("-", ".")}</time>
        </p>

        {/* Answer-first summary: the passage search engines and AI answers quote. */}
        <p className="mt-8 break-keep rounded-2xl bg-cool-50 p-5 text-[1rem] leading-[1.8] text-iron-800 md:p-6 md:text-[1.125rem]">
          {guide.summary}
        </p>

        <nav aria-label="목차" className="mt-8 rounded-2xl border border-iron-200 p-5 md:p-6">
          <p className="text-[0.875rem] font-semibold text-iron-900 md:text-[0.9375rem]">목차</p>
          <ol className="mt-3 flex list-decimal flex-col gap-1.5 pl-5 text-[0.9375rem] text-iron-600 md:text-[1rem]">
            {guide.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="break-keep hover:text-brand-pink">
                  {section.heading}
                </a>
              </li>
            ))}
            <li>
              <a href="#faq" className="hover:text-brand-pink">
                자주 묻는 질문
              </a>
            </li>
          </ol>
        </nav>

        {guide.sections.map((section) => (
          <section key={section.id} id={section.id} className="mt-10 scroll-mt-24 md:mt-12">
            <h2 className="break-keep text-[1.3125rem] font-bold leading-[1.4] text-iron-900 md:text-[1.625rem]">
              {section.heading}
            </h2>
            {section.paragraphs?.map((p) => (
              <p key={p} className="mt-4 break-keep text-[1rem] leading-[1.8] text-iron-700 md:text-[1.0625rem]">
                {p}
              </p>
            ))}
            {section.table && (
              <div className="mt-5 overflow-x-auto rounded-xl border border-iron-200">
                <table className="w-full min-w-[30rem] border-collapse text-left text-[0.9375rem] md:text-[1rem]">
                  <thead className="bg-cool-50 text-iron-900">
                    <tr>
                      {section.table.head.map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-iron-700">
                    {section.table.rows.map((row) => (
                      <tr key={row[0]} className="border-t border-iron-200">
                        {row.map((cell, i) =>
                          i === 0 ? (
                            <th key={i} scope="row" className="whitespace-nowrap px-4 py-3 font-semibold text-iron-900">
                              {cell}
                            </th>
                          ) : (
                            <td key={i} className="break-keep px-4 py-3 leading-[1.6]">
                              {cell}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {section.bullets && (
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-[1rem] leading-[1.7] text-iron-700 marker:text-brand-pink md:text-[1.0625rem]">
                {section.bullets.map((b) => (
                  <li key={b} className="break-keep">
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section id="faq" className="mt-12 scroll-mt-24">
          <h2 className="text-[1.3125rem] font-bold text-iron-900 md:text-[1.625rem]">자주 묻는 질문</h2>
          <dl className="mt-4 flex flex-col gap-5">
            {guide.faq.map((item) => (
              <div key={item.q}>
                <dt className="break-keep text-[1rem] font-semibold text-iron-900 md:text-[1.0625rem]">
                  Q. {item.q}
                </dt>
                <dd className="mt-1.5 break-keep text-[1rem] leading-[1.7] text-iron-700 md:text-[1.0625rem]">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <aside className="mt-14 rounded-2xl bg-brand-ink p-6 text-white md:p-8">
          <p className="break-keep text-[1.125rem] font-bold md:text-[1.375rem]">
            내 취향 네일, 파츠에서 찾아보세요
          </p>
          <p className="mt-2 break-keep text-[0.9375rem] leading-[1.6] text-cool-300 md:text-[1rem]">
            취향 기반 디자인 추천부터 집 앞 네일샵까지, 무료로 시작할 수 있어요.
          </p>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-11 items-center rounded-full bg-white px-6 text-[0.9375rem] font-semibold text-brand-ink"
          >
            파츠 다운로드
          </a>
        </aside>
      </article>

      <nav aria-label="다른 네일 가이드" className="mt-14">
        <h2 className="text-[1.125rem] font-bold text-iron-900 md:text-[1.25rem]">다른 가이드</h2>
        <ul className="mt-3 flex flex-col gap-2">
          {others.map((g) => (
            <li key={g.slug}>
              <Link href={`/guide/${g.slug}`} className="break-keep text-[0.9375rem] text-iron-600 underline-offset-4 hover:text-brand-pink hover:underline md:text-[1rem]">
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </SubpageShell>
  );
}
