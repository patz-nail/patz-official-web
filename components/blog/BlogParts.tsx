import Link from "next/link";
import { type BlogPost, fmtDate } from "@/lib/blog";
import "./blog.css";

// 글 표지: 메인과 같은 하늘빛 그라데이션 위에 3D 아이콘 하나. 손님 글은 분홍, 사장님 글은 남색.
export function BlogCover({ post }: { post: BlogPost }) {
  return (
    <div className="bl-cover" data-cat={post.category} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/3d/${post.icon}.webp`} alt="" />
    </div>
  );
}

export function PostCard({ post, lead }: { post: BlogPost; lead?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className={`bl-card${lead ? " is-lead" : ""}`}>
      <BlogCover post={post} />
      <div>
        <h3>{post.title}</h3>
        <p>{post.description}</p>
        <span>{fmtDate(post.date)}, 읽는 데 {post.minutes}분</span>
      </div>
    </Link>
  );
}
