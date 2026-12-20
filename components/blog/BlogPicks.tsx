import Link from "next/link";
import { PostCard } from "@/components/blog/BlogParts";
import { POSTS } from "@/lib/blog";

// 홈 & 시안 페이지 아래쪽 '파츠 노트' 구역: 손님에게는 손님 글, 사장님에게는 사장님 글.
// 홈에서 블로그로 내부 링크가 걸려야 검색 엔진이 글을 빨리 찾는다.
export default function BlogPicks() {
  const sides = [
    { who: "guest", posts: POSTS.filter((p) => p.category === "손님").slice(0, 3) },
    { who: "owner", posts: POSTS.filter((p) => p.category === "사장님").slice(0, 3) },
  ];
  return (
    <section id="blog" aria-labelledby="blog-title" className="bg-pearl px-5 py-20 text-brand-ink md:px-8 md:py-28">
      <div className="mx-auto max-w-[1120px]">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[13px] font-bold tracking-[0.12em] text-brand-pink">BLOG</p>
            <h2 id="blog-title" className="mt-2 text-[28px] font-bold tracking-[-0.03em] md:text-[36px]">파츠 노트</h2>
            <p data-for="guest" className="mt-2 text-[15px] text-iron-600">네일 받기 전에 궁금한 것</p>
            <p data-for="owner" className="mt-2 text-[15px] text-iron-600">샵 운영에 필요한 것</p>
          </div>
          <Link href="/blog" className="flex-none text-[15px] font-semibold text-iron-600 hover:text-brand-ink">전체 글 보기 ›</Link>
        </div>
        {sides.map((s) => (
          <div key={s.who} data-for={s.who} className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-3">
            {s.posts.map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        ))}
      </div>
    </section>
  );
}
