"use client";

import { useEffect, useState } from "react";
import FieldScene from "./FieldScene";
import { APP_STORE_URL, OPEN_CHAT_URL, PARTNER_SIGNUP_URL } from "@/lib/constants";

// Candidate B, cinematic field. The scene comes in from a pale haze to full colour
// (Spring); the serif headline warps into place letter by letter (Aster). A glass
// bar holds the download button the way the references hold their sign-up field.
// 낮/밤 switches the meadow between the two moods.

const LINES = ["네일 취향이", "예약이 되는 곳"];

export default function HeroField() {
  const [night, setNight] = useState(false);
  useEffect(() => {
    if (new Date().getHours() >= 19 || new Date().getHours() < 6) {
      const t = setTimeout(() => setNight(true), 0);
      return () => clearTimeout(t);
    }
  }, []);

  let k = 0;
  return (
    <section id="top" className="relative isolate h-[100svh] min-h-[640px] overflow-hidden text-white md:min-h-[820px]">
      <div className="absolute inset-0 -z-10 bg-[#f4dde4] [animation:haze-clear_2.2s_var(--ease-out)_both] motion-reduce:animate-none [.no-gl]:bg-[linear-gradient(#7fb2ec,#f9dbe4_60%,#b9dc9a_60%)]">
        <FieldScene night={night} className="absolute inset-0" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-2/3 bg-gradient-to-b from-[#1b2a6b]/30 to-transparent" />

      <div className="mx-auto flex h-full max-w-[1280px] flex-col items-center px-5 pt-32 text-center md:pt-40">
        <a
          href={OPEN_CHAT_URL ?? "#community"}
          className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 font-mono text-[11px] tracking-[0.16em] ring-1 ring-white/30 backdrop-blur-md [animation:test-in_600ms_var(--ease-out)_0.4s_both]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-pink" />
          {OPEN_CHAT_URL ? "오픈채팅방이 열렸어요" : "오픈채팅방이 곧 열려요"}
        </a>
        <h1 className="mt-8 font-serif-kr text-[12vw] leading-[1.06] font-[500] tracking-[-0.035em] break-keep [text-shadow:0_2px_30px_rgb(60_20_50/0.25)] md:text-[96px]">
          {LINES.map((line) => (
            <span key={line} className="block">
              {[...line].map((ch) => {
                const d = 300 + k++ * 45;
                return (
                  <span key={d} className="inline-block [animation:warp-in_1100ms_var(--ease-out)_both] motion-reduce:animate-none" style={{ animationDelay: `${d}ms` }}>
                    {ch === " " ? " " : ch}
                  </span>
                );
              })}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-[420px] text-[17px] leading-[1.6] break-keep text-white/90 [text-shadow:0_1px_14px_rgb(60_20_50/0.35)] md:text-[19px] [animation:test-in_700ms_var(--ease-out)_1.3s_both]">
          손님은 마음에 드는 디자인을 고르고, 샵은 그 예약을 받아요.
        </p>

        <div className="mt-8 flex w-full max-w-[460px] items-center gap-2 rounded-full bg-[#15173d]/30 p-1.5 pl-6 ring-1 ring-white/40 backdrop-blur-xl [animation:test-in_700ms_var(--ease-out)_1.45s_both]">
          <span className="flex-1 truncate text-left text-[15px] text-white/90">내 취향 네일, 앱에서 찾아보세요</span>
          <a href={APP_STORE_URL} className="press inline-flex h-12 shrink-0 items-center rounded-full bg-brand-pink px-6 text-[15px] font-semibold text-white shadow-[0_8px_24px_-8px_rgb(232_23_93/0.8)]">
            앱 받기
          </a>
        </div>
        <a href={PARTNER_SIGNUP_URL ?? "#partner"} className="mt-5 text-[14px] font-semibold text-white/85 underline decoration-white/40 underline-offset-[6px] hover:text-white [animation:test-in_700ms_var(--ease-out)_1.55s_both]">
          {PARTNER_SIGNUP_URL ? "사장님이라면 입점 신청" : "사장님이라면 사장님 센터 보기"}
        </a>
      </div>

      <div role="radiogroup" aria-label="장면 분위기" className="absolute right-5 bottom-20 flex gap-1 rounded-full bg-white/15 p-1 ring-1 ring-white/30 backdrop-blur-md md:right-10 md:bottom-10">
        {[
          { v: false, l: "낮" },
          { v: true, l: "밤" },
        ].map((o) => (
          <button
            key={o.l}
            type="button"
            role="radio"
            aria-checked={night === o.v}
            onClick={() => setNight(o.v)}
            className={`press h-9 rounded-full px-4 text-[13px] font-semibold transition-colors ${night === o.v ? "bg-white text-brand-ink" : "text-white/80"}`}
          >
            {o.l}
          </button>
        ))}
      </div>
    </section>
  );
}
