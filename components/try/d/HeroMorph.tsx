"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { APP_STORE_URL, OPEN_CHAT_URL, PARTNER_SIGNUP_URL } from "@/lib/constants";

// Candidate D, product first. The whole hero is one black shape that becomes each
// piece of a booking in turn (the "shape morphing through UI states" reference),
// and the big line above it says what is happening at that moment. White page,
// faint dot grid, nothing else competing.

type S = { key: string; line: string; w: number; h: number; r: number };
const STATES: S[] = [
  { key: "card", line: "마음에 드는 디자인을 고르고", w: 220, h: 280, r: 28 },
  { key: "times", line: "희망 시간을 세 개까지 골라", w: 420, h: 84, r: 42 },
  { key: "send", line: "샵에 예약을 요청하면", w: 84, h: 84, r: 42 },
  { key: "tabs", line: "원장님이 일정을 보고", w: 420, h: 84, r: 42 },
  { key: "approve", line: "시간 하나를 승인해요", w: 260, h: 84, r: 42 },
  { key: "pay", line: "예약금을 결제하면", w: 400, h: 24, r: 12 },
  { key: "done", line: "예약 확정", w: 280, h: 84, r: 42 },
];
const HOLD = 1900;

export default function HeroMorph() {
  const [i, setI] = useState(0);
  const [sub, setSub] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setI(STATES.length - 1), 0);
      return () => clearTimeout(t);
    }
    const t = setInterval(() => setI((k) => (k + 1) % STATES.length), HOLD);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const a = setTimeout(() => setSub(0), 0);
    const b = setTimeout(() => setSub(1), 650);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [i]);

  const s = STATES[i];
  const scale = "scale-[0.72] sm:scale-90 md:scale-100";

  return (
    <section id="top" data-tone="light" className="relative overflow-hidden bg-white text-brand-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(21_23_61/0.09)_1px,transparent_1.2px)] [background-size:22px_22px] [mask-image:radial-gradient(70%_60%_at_50%_50%,#000,transparent)]" />
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1280px] flex-col items-center px-5 pt-32 pb-12 text-center md:min-h-[900px]">
        <h1 className="text-[15px] font-semibold tracking-[-0.02em] text-iron-500">
          <span className="text-brand-pink">PATZ</span> 네일 취향이 예약이 되는 곳
        </h1>

        <div className="relative mt-6 h-[1.2em] w-full text-[9vw] leading-[1.1] font-[750] tracking-[-0.06em] md:text-[76px]" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={s.key}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className={`absolute inset-x-0 break-keep ${s.key === "done" ? "text-brand-pink" : ""}`}
            >
              {s.line}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className={`mt-14 grid h-[300px] place-items-center ${scale}`} aria-hidden="true">
          <motion.div
            className="relative overflow-hidden bg-brand-ink text-white shadow-[0_30px_60px_-30px_rgb(21_23_61/0.6)]"
            animate={{ width: s.w, height: s.h, borderRadius: s.r }}
            transition={{ type: "spring", stiffness: 300, damping: 30, mass: 1 }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={s.key}
                initial={{ opacity: 0, scale: 0.8, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.8, filter: "blur(6px)" }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                className="absolute inset-0 grid place-items-center"
              >
                {s.key === "card" && (
                  <div className="flex h-full w-full flex-col p-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/nails/n6.jpg" alt="" className="h-[190px] w-full rounded-[18px] object-cover" />
                    <p className="mt-3 text-left text-[15px] font-semibold">누드 프렌치</p>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="text-[13px] text-white/60">5.5만 원</span>
                      <motion.span animate={{ scale: sub ? 1.15 : 1, color: sub ? "#e8175d" : "#ffffff" }} className="text-[18px]">♥</motion.span>
                    </div>
                  </div>
                )}
                {s.key === "times" && (
                  <div className="flex gap-2 px-3">
                    {["14:00", "16:30", "18:00"].map((t, k) => (
                      <motion.span
                        key={t}
                        animate={{ backgroundColor: sub && k > 0 ? "#e8175d" : "rgba(255,255,255,0.12)" }}
                        transition={{ delay: k * 0.12 }}
                        className="rounded-full px-5 py-3 text-[17px] font-semibold"
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                )}
                {s.key === "send" && (
                  <motion.svg width="30" height="30" viewBox="0 0 24 24" animate={{ x: sub ? 6 : 0, y: sub ? -6 : 0 }} fill="none">
                    <path d="M4 12l16-8-6 16-2.5-6.5L4 12z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
                  </motion.svg>
                )}
                {s.key === "tabs" && (
                  <div className="relative flex w-full px-2">
                    <motion.span className="absolute top-0 h-[68px] w-[134px] rounded-full bg-white" animate={{ left: sub ? 143 : 8 }} transition={{ type: "spring", stiffness: 420, damping: 32 }} style={{ top: -34 }} />
                    {["일", "주", "월"].map((d, k) => (
                      <span key={d} className={`relative z-10 flex-1 text-[19px] font-semibold transition-colors ${k === (sub ? 1 : 0) ? "text-brand-ink" : "text-white/60"}`}>
                        {d}
                      </span>
                    ))}
                  </div>
                )}
                {s.key === "approve" && (
                  <motion.span animate={{ backgroundColor: sub ? "#e8175d" : "rgba(0,0,0,0)" }} className="flex h-full w-full items-center justify-center gap-2 text-[19px] font-semibold">
                    18:00 승인
                  </motion.span>
                )}
                {s.key === "pay" && (
                  <span className="relative block h-full w-full">
                    <motion.span className="absolute inset-y-0 left-0 bg-brand-pink" animate={{ width: sub ? "100%" : "6%" }} transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }} />
                  </span>
                )}
                {s.key === "done" && (
                  <span className="flex items-center gap-2.5 text-[20px] font-semibold">
                    <svg width="22" height="22" viewBox="0 0 14 14" fill="none">
                      <path d="M3 7.2l2.6 2.6L11 4.4" stroke="#e8175d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    11월 18일 18:00
                  </span>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="mt-4 flex gap-1.5" aria-hidden="true">
          {STATES.map((st, k) => (
            <span key={st.key} className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-7 bg-brand-ink" : "w-1.5 bg-brand-ink/15"}`} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <a href={APP_STORE_URL} className="press inline-flex h-14 items-center rounded-full bg-brand-ink px-7 text-[16px] font-semibold text-white hover:bg-brand-pink">
            앱 받기
          </a>
          <a href={PARTNER_SIGNUP_URL ?? "#partner"} className="press inline-flex h-14 items-center rounded-full bg-iron-100 px-7 text-[16px] font-semibold hover:bg-iron-200">
            {PARTNER_SIGNUP_URL ? "입점 신청" : "사장님 센터 보기"}
          </a>
        </div>
        <a href={OPEN_CHAT_URL ?? "#community"} className="mt-5 text-[13px] text-iron-500 hover:text-brand-pink">
          {OPEN_CHAT_URL ? "오픈채팅방이 열렸어요" : "오픈채팅방이 곧 열려요"}
        </a>
      </div>
    </section>
  );
}
