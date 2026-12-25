import { articleCard } from "@/lib/articleCard";
import { POSTS, getPost } from "@/lib/blog";
import { OG_SIZE } from "@/lib/og";

// 글마다 다른 1200×630 공유 이미지. 제목, 분류, 아이콘은 lib/blog.ts에서 가져오니 새 글도 저절로 만들어진다.
export const alt = "파츠 블로그";
export const size = OG_SIZE;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  return articleCard({ label: post ? `${post.category} 블로그` : "블로그", title: post?.title ?? "파츠 블로그", picture: `3d/${post?.icon ?? "form"}.webp`, night: post?.category === "원장님" });
}
