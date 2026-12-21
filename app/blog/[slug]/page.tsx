import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Frame, JsonLd } from "@/components/SubpageShell";
import { Article, fromPost } from "@/components/blog/BlogParts";
import { BLOG_AUTHOR, POSTS, getPost, relatedPosts } from "@/lib/blog";
import { LOGO_MARK, SITE_NAME, SITE_URL } from "@/lib/constants";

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

export default async function PostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;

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
      <Article
        entry={fromPost(post)}
        back={{ href: "/blog", label: "파츠 블로그" }}
        answer={post.answer}
        sections={post.sections.map((x, i) => ({ ...x, id: `s${i + 1}` }))}
        faq={post.faq}
        more={{ title: "관련 글", list: relatedPosts(post).map(fromPost) }}
      />
    </Frame>
  );
}
