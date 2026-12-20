import Link from "next/link";
import {
  APP_STORE_URL,
  BUSINESS,
  INSTAGRAM_URL,
  LOGO_MARK,
  LOGO_WORDMARK_WHITE,
  OPEN_CHAT_URL,
  PARTNER_SIGNUP_URL,
} from "@/lib/constants";

const show = (v: string | null) => v ?? "입력 예정";

export default function SiteFooter() {
  const biz: [string, string][] = [
    ["상호명", show(BUSINESS.name)],
    ["대표자명", show(BUSINESS.ceo)],
    ["사업자등록번호", show(BUSINESS.regNo)],
    ["사업장 주소", show(BUSINESS.address)],
    ["유선번호", show(BUSINESS.tel)],
  ];

  const cols: { title: string; links: { label: string; href: string | null }[] }[] = [
    {
      title: "손님",
      links: [
        { label: "앱 다운로드", href: APP_STORE_URL },
        { label: "손님 기능", href: "/#guest" },
        { label: "자주 묻는 질문", href: "/#faq" },
        { label: "블로그", href: "/blog" },
        { label: "네일 가이드", href: "/guide" },
      ],
    },
    {
      title: "사장님",
      links: [
        { label: "사장님 센터", href: "/#partner" },
        { label: "입점 신청", href: "/?who=owner#apply" },
      ],
    },
    {
      title: "커뮤니티",
      links: [
        { label: "오픈채팅", href: OPEN_CHAT_URL },
        { label: "인스타그램", href: INSTAGRAM_URL },
        { label: "팀 소개", href: "/team" },
      ],
    },
  ];

  return (
    <footer className="bg-brand-ink px-5 pt-16 pb-10 text-white md:px-10 md:pt-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div>
            <Link href="/#top" aria-label="파츠 홈" className="inline-flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_MARK} alt="" aria-hidden="true" className="h-8 w-8 rounded-[8px] ring-1 ring-white/15" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_WORDMARK_WHITE} alt="PATZ" className="h-5 w-auto" />
            </Link>
            <p className="mt-4 max-w-[280px] text-[14px] leading-[1.7] break-keep text-white/55">
              네일 취향이 예약이 되는 곳
            </p>
          </div>

          <nav aria-label="하단 메뉴" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="text-[13px] font-semibold text-white/40">{c.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5 text-[15px]">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.href ? (
                        <a
                          href={l.href}
                          {...(/^https?:/.test(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="text-white/80 transition-colors hover:text-white"
                        >
                          {l.label}
                        </a>
                      ) : (
                        <span className="text-white/35">
                          {l.label} <span className="text-[12px]">(곧 열려요)</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <dl className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] leading-[1.6] text-white/50">
            {biz.map(([k, v]) => (
              <div key={k} className="flex gap-1.5">
                <dt>{k}</dt>
                <dd className="text-white/75">
                  {k === "유선번호" && BUSINESS.tel ? (
                    <a href={`tel:${BUSINESS.tel.replace(/-/g, "")}`} className="hover:text-white">
                      {v}
                    </a>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[12px] text-white/35">© {new Date().getFullYear()} PATZ. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
