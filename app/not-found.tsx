import Link from "next/link";
import SubpageShell from "@/components/SubpageShell";
import { GUIDES } from "@/lib/guides";

// Friendly 404: keeps visitors (and crawlers) on the site with links to live pages.
export default function NotFound() {
  return (
    <SubpageShell>
      <h1 className="text-[28px] font-bold text-iron-900 md:text-[40px]">페이지를 찾을 수 없어요</h1>
      <p className="mt-4 break-keep text-[16px] leading-[1.7] text-iron-600 md:text-[18px]">
        주소가 바뀌었거나 삭제된 페이지예요. 아래 링크에서 원하는 내용을 찾아보세요.
      </p>
      <ul className="mt-8 flex flex-col gap-2 text-[16px]">
        <li>
          <Link href="/" className="font-semibold text-brand-pink hover:underline">파츠 홈으로 가기</Link>
        </li>
        <li>
          <Link href="/guide" className="text-iron-700 hover:underline">네일 가이드 전체 보기</Link>
        </li>
        {GUIDES.slice(0, 4).map((g) => (
          <li key={g.slug}>
            <Link href={`/guide/${g.slug}`} className="text-iron-700 hover:underline">{g.title}</Link>
          </li>
        ))}
      </ul>
    </SubpageShell>
  );
}
