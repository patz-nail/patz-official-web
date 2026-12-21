import Link from "next/link";
import type { Metadata } from "next";
import SubpageShell, { Breadcrumbs, JsonLd } from "@/components/SubpageShell";
import { GUIDES } from "@/lib/guides";
import { HOME_PATH, SITE_URL } from "@/lib/constants";

const TITLE = "네일 가이드";
const DESCRIPTION =
  "젤네일, 프렌치, 마블, 오로라 네일의 특징부터 손톱 모양 고르는 법, 네일 용어, 실패 없는 네일샵 선택 체크리스트까지. 파츠가 정리한 네일 가이드예요.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/guide",
    types: { "application/rss+xml": [{ url: "/rss.xml", title: "PATZ 네일 가이드" }] },
  },
  openGraph: { type: "website", url: "/guide", title: TITLE, description: DESCRIPTION },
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

export default function GuideIndexPage() {
  return (
    <SubpageShell here="/blog">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ name: "홈", href: HOME_PATH }, { name: "블로그", href: "/blog" }, { name: TITLE }]} />
      <h1 className="mt-6 text-[1.875rem] font-bold leading-[1.3] tracking-[-0.02em] text-iron-900 md:text-[2.75rem]">
        {TITLE}
      </h1>
      <p className="mt-4 break-keep text-[1rem] leading-[1.7] text-iron-600 md:text-[1.125rem]">
        {DESCRIPTION}
      </p>
      <ul className="mt-10 flex flex-col divide-y divide-iron-200 border-y border-iron-200">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link href={`/guide/${g.slug}`} className="group block py-6">
              <h2 className="break-keep text-[1.1875rem] font-bold leading-[1.4] text-iron-900 group-hover:text-brand-pink md:text-[1.375rem]">
                {g.title}
              </h2>
              <p className="mt-2 break-keep text-[0.9375rem] leading-[1.6] text-iron-500 md:text-[1rem]">
                {g.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </SubpageShell>
  );
}
