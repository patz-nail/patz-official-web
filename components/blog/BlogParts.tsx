import Link from "next/link";
import { APP_STORE_URL, LOGO_MARK, LOGO_WORDMARK } from "@/lib/constants";
import { type BlogPost, TONES, fmtDate } from "@/lib/blog";

// 블로그 전용 상단바. 홈의 SiteNav는 같은 페이지 안 앵커(#guest 등)로 움직여서,
// 블로그에서는 홈 섹션으로 돌아가는 주소(/#guest)를 쓰는 가벼운 바를 따로 둔다.
export function BlogHeader() {
  const links = [
    { label: "손님", href: "/#guest" },
    { label: "사장님", href: "/#partner" },
    { label: "블로그", href: "/blog" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-brand-ink/5 bg-pearl/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="파츠 홈" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_MARK} alt="" aria-hidden="true" className="h-7 w-7 rounded-[7px]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_WORDMARK} alt="PATZ" className="h-[18px] w-auto" />
        </Link>
        <nav aria-label="주요 메뉴" className="flex items-center gap-5 text-[15px] text-iron-600 md:gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={`hidden sm:inline hover:text-brand-ink ${l.href === "/blog" ? "font-semibold text-brand-ink" : ""}`}>
              {l.label}
            </a>
          ))}
          <a href={APP_STORE_URL} className="rounded-full bg-brand-ink px-4 py-2 text-[14px] font-semibold text-white hover:bg-brand-ink/90">
            앱 받기
          </a>
        </nav>
      </div>
    </header>
  );
}

// 글 표지: 이미지 없이 색 + 분류 + 제목으로 만든 카드 (공유 이미지와 같은 결)
export function BlogCover({ post, size = "md" }: { post: BlogPost; size?: "md" | "lg" }) {
  const t = TONES[post.tone];
  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-2xl ${size === "lg" ? "aspect-[1200/630] p-7 md:p-10" : "aspect-[16/10] p-5"}`}
      style={{ background: t.bg, color: t.fg }}
      aria-hidden="true"
    >
      <span className="text-[12px] font-bold tracking-[0.08em]" style={{ color: t.accent }}>
        파츠 노트 · {post.category}
      </span>
      <span className={`font-bold leading-[1.3] tracking-[-0.02em] ${size === "lg" ? "text-[22px] md:text-[34px]" : "text-[17px]"}`} style={{ wordBreak: "keep-all" }}>
        {post.title.split(/[:?]/)[0]}
      </span>
      <span className="absolute -right-6 -bottom-8 h-28 w-28 rounded-full opacity-25" style={{ background: t.accent }} />
    </div>
  );
}

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-3">
      <BlogCover post={post} />
      <div className="flex flex-col gap-1.5">
        <h3 className="text-[17px] leading-[1.45] font-bold tracking-[-0.01em] text-brand-ink group-hover:underline" style={{ wordBreak: "keep-all" }}>
          {post.title}
        </h3>
        <p className="line-clamp-2 text-[14px] leading-[1.6] text-iron-600">{post.description}</p>
        <span className="text-[13px] text-iron-400">
          {fmtDate(post.date)} · {post.minutes}분
        </span>
      </div>
    </Link>
  );
}
