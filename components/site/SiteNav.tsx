"use client";

import { useEffect, useState } from "react";
import WhoToggle from "@/components/who/WhoToggle";
import {
  APP_STORE_URL,
  LOGO_MARK,
  LOGO_WORDMARK,
  LOGO_WORDMARK_WHITE,
  OPEN_CHAT_URL,
  PARTNER_SIGNUP_URL,
} from "@/lib/constants";

// Both menus are in the HTML; data-for shows the visitor's own.
const MENUS = [
  {
    who: "guest" as const,
    links: [
      { label: "이용 방법", href: "#guest" },
      { label: "자주 묻는 질문", href: "#faq" },
      { label: "블로그", href: "/blog" },
      { label: "오픈채팅", href: OPEN_CHAT_URL ?? "#community" },
    ],
  },
  {
    who: "owner" as const,
    links: [
      { label: "사장님 센터", href: "#partner" },
      { label: "자주 묻는 질문", href: "#faq" },
      { label: "블로그", href: "/blog" },
    ],
  },
];

// Floating glass pill. Over the dark lacquer hero it is white-on-glass; once the
// hero scrolls away it turns into a light pill so it stays legible on pearl.
export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [onHero, setOnHero] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    // a light hero (data-tone="light") keeps the light pill from the start
    const lightHero = hero.dataset.tone === "light";
    const io = new IntersectionObserver(([e]) => setOnHero(e.isIntersecting && !lightHero), { rootMargin: "-72px 0px 0px 0px", threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const dark = onHero && !open;

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-6">
      <div
        className={`mx-auto flex h-14 max-w-[1120px] items-center justify-between rounded-full pr-1.5 pl-3 md:pl-5 backdrop-blur-xl transition-colors duration-300 ${
          dark ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-white/80 text-brand-ink shadow-[0_8px_30px_-12px_rgb(21_23_61/0.25)] ring-1 ring-brand-ink/5"
        }`}
      >
        <a href="#top" aria-label="파츠 홈" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_MARK} alt="" aria-hidden="true" className="h-7 w-7 rounded-[7px]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dark ? LOGO_WORDMARK_WHITE : LOGO_WORDMARK} alt="PATZ" className="hidden h-[18px] w-auto sm:block" />
        </a>

        <nav aria-label="주요 메뉴" className="hidden md:block">
          {MENUS.map((m) => (
            <ul key={m.who} data-for={m.who} className={`flex items-center gap-8 text-[15px] ${dark ? "text-white/75" : "text-iron-600"}`}>
              {m.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={`transition-colors ${dark ? "hover:text-white" : "hover:text-brand-ink"}`}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <WhoToggle className="md:mr-2" onDone={() => setOpen(false)} />
          <a
            data-for="owner"
            href={PARTNER_SIGNUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`press inline-flex h-11 items-center rounded-full px-5 text-[14px] font-semibold ${dark ? "bg-white text-brand-ink" : "bg-brand-ink text-white"}`}
          >
            입점 바로가기
          </a>
          <a
            data-for="guest"
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`press inline-flex h-11 items-center rounded-full px-5 text-[14px] font-semibold ${dark ? "bg-white text-brand-ink" : "bg-brand-ink text-white"}`}
          >
            앱 받기
          </a>
          <button
            type="button"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {open ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M2.5 6.5h13M2.5 11.5h13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-[1120px] rounded-[28px] bg-white p-2 shadow-[0_20px_50px_-20px_rgb(21_23_61/0.35)] md:hidden">
          {MENUS.map((m) => (
            <div key={m.who} data-for={m.who}>
              {m.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-5 py-3.5 text-[17px] text-brand-ink hover:bg-pearl"
                >
                  {l.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
