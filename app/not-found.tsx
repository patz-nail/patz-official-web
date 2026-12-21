import Link from "next/link";
import SubpageShell from "@/components/SubpageShell";
import { HOME_PATH } from "@/lib/constants";
import { GUIDES } from "@/lib/guides";

// Friendly 404: keeps visitors (and crawlers) on the site with links to live pages.
export default function NotFound() {
  return (
    <SubpageShell>
      <h1 className="text-[1.75rem] font-bold text-iron-900 md:text-[2.5rem]">페이지를 찾을 수 없어요</h1>
      <p className="mt-4 break-keep text-[1rem] leading-[1.7] text-iron-600 md:text-[1.125rem]">
        주소가 바뀌었거나 삭제된 페이지예요. 아래 링크에서 원하는 내용을 찾아보세요.
      </p>
      <ul className="mt-8 flex flex-col gap-2 text-[1rem]">
        <li>
          <Link href={HOME_PATH} className="font-semibold text-brand-pink hover:underline">파츠 홈으로 가기</Link>
        </li>
        <li>
          <Link href="/blog" className="text-iron-700 hover:underline">블로그 전체 보기</Link>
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
