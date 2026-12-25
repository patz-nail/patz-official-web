import type { ReactNode } from "react";
import Link from "next/link";
import { Apple, Insta, Kakao, ShopPlus } from "@/components/try/next/kit";
import {
  APP_STORE_URL,
  BUSINESS,
  HOME_PATH,
  KAKAO_CHAT_URL,
  INSTAGRAM_URL,
  LEGAL_LINKS,
  LOGO_MARK,
  LOGO_WORDMARK_WHITE,
  PARTNER_SIGNUP_URL,
  OPEN_CHAT_URL,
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

  const cols: { title: string; links: { label: string; href: string | null; icon?: ReactNode }[] }[] = [
    {
      title: "손님",
      links: [
        { label: "앱 다운로드", href: APP_STORE_URL, icon: <Apple /> },
        { label: "손님 기능", href: `${HOME_PATH}#guest` },
        { label: "자주 묻는 질문", href: `${HOME_PATH}#faq` },
        { label: "블로그", href: "/blog" },
      ],
    },
    {
      title: "원장님",
      links: [
        { label: "원장님 기능", href: `${HOME_PATH}#feat` },
        { label: "입점 바로가기", href: PARTNER_SIGNUP_URL, icon: <ShopPlus /> },
        { label: "자주 묻는 질문", href: `${HOME_PATH}#faq-owner` },
      ],
    },
    {
      title: "문의와 소식",
      links: [
        { label: "카카오톡 문의", href: KAKAO_CHAT_URL, icon: <Kakao /> },
        { label: "오픈채팅", href: OPEN_CHAT_URL },
        { label: "인스타그램", href: INSTAGRAM_URL, icon: <Insta /> },
        { label: "소식", href: "/news" },
        { label: "팀 소개", href: "/team" },
      ],
    },
  ];

  return (
    <footer className="bg-brand-ink px-5 pt-10 pb-6 text-white md:pb-10 md:px-10 md:pt-24">
      <div className="mx-auto max-w-[80rem]">
        <div className="grid gap-7 md:gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div className="max-md:flex max-md:items-center max-md:gap-4">
            <Link href={HOME_PATH} aria-label="파츠 홈" className="inline-flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_MARK} alt="" aria-hidden="true" className="h-8 w-8 rounded-[0.5rem] ring-1 ring-white/15" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_WORDMARK_WHITE} alt="PATZ" className="h-5 w-auto" />
            </Link>
            <p className="max-w-[17.5rem] text-[0.875rem] md:mt-4 leading-[1.7] break-keep text-white/55">
              네일 디자인 추천, 네일샵 예약
            </p>
          </div>

          <nav aria-label="하단 메뉴" className="grid grid-cols-[repeat(3,auto)] justify-between gap-3 md:grid-cols-3 md:justify-stretch md:gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="text-[0.8125rem] font-semibold text-white/40">{c.title}</p>
                <ul className="mt-3 flex flex-col gap-2.5 text-[0.875rem] whitespace-nowrap md:mt-4 md:text-[0.9375rem]">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.href ? (
                        <a
                          href={l.href}
                          {...(/^https?:/.test(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="inline-flex items-center text-white/80 transition-colors hover:text-white"
                        >
                          {l.icon}{l.label}
                        </a>
                      ) : (
                        <span className="text-white/35">
                          {l.label} <span className="text-[0.75rem]">(준비 중)</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-7 border-t border-white/10 pt-6 md:mt-14 md:pt-8">
          <dl className="flex flex-wrap gap-x-6 gap-y-1 text-[0.8125rem] md:gap-y-2 leading-[1.6] text-white/50">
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
          <ul className="mt-5 flex flex-wrap gap-x-4 md:mt-7 md:gap-x-6 gap-y-2 text-[0.875rem] text-white/80">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className={`hover:text-white ${l.label.startsWith("개인정보") ? "font-bold text-white" : ""}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[0.75rem] md:mt-6 text-white/35">© {new Date().getFullYear()} PATZ. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
