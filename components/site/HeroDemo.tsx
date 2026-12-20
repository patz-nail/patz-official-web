"use client";

import { useEffect, useRef, useState } from "react";
import { ThinkingOrb } from "thinking-orbs";
import { NAILS } from "@/lib/nails";

// Hero product demo (n8n / illos: show the product doing its job). Two phones side by
// side: the guest picks hope times and sends a request, it travels to the owner's
// inbox, the owner approves one time, it travels back, the guest pays and the booking
// is confirmed. Every step matches the real flow (up to 3 hope times, approve one,
// pay within 30 minutes). Loops while on screen; reduced motion shows the end state.

type Phase = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
// 0 idle · 1 one time picked · 2 two picked · 3 sending · 4 owner sees request
// 5 owner picks 6pm · 6 approved, travelling back · 7 guest can pay · 8 confirmed
const STEPS: [Phase, number][] = [
  [1, 700],
  [2, 1200],
  [3, 1800],
  [4, 2700],
  [5, 3500],
  [6, 4200],
  [7, 5000],
  [8, 5900],
];
const LOOP_MS = 9200;

const NAIL = NAILS[5]; // 누드 프렌치
const TIMES = ["오후 2:00", "오후 4:30", "오후 6:00"];

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="relative z-10 flex flex-col items-center gap-3">
      <div className="relative aspect-[9/18.5] w-[150px] overflow-hidden rounded-[26px] bg-white shadow-[0_0_0_5px_#0b0c22,0_30px_60px_-24px_rgb(0_0_0/0.7)] sm:w-[190px] md:w-[230px] md:rounded-[34px]">
        <div className="absolute top-2 left-1/2 h-[14px] w-[56px] -translate-x-1/2 rounded-full bg-[#0b0c22] md:top-2.5 md:h-[18px] md:w-[72px]" />
        <div className="flex h-full flex-col px-3 pt-8 pb-3 text-brand-ink md:px-4 md:pt-11 md:pb-4">{children}</div>
      </div>
      <span className="text-[13px] font-medium text-white/60">{label}</span>
    </div>
  );
}

export default function HeroDemo() {
  const host = useRef<HTMLDivElement>(null);
  const [p, setP] = useState<Phase>(0);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setP(8), 0);
      return () => clearTimeout(t);
    }
    let timers: ReturnType<typeof setTimeout>[] = [];
    let loop: ReturnType<typeof setInterval> | null = null;
    const run = () => {
      timers.forEach(clearTimeout);
      setP(0);
      timers = STEPS.map(([ph, ms]) => setTimeout(() => setP(ph), ms));
    };
    const start = () => {
      if (loop) return;
      run();
      loop = setInterval(run, LOOP_MS);
    };
    const stop = () => {
      if (loop) clearInterval(loop);
      loop = null;
      timers.forEach(clearTimeout);
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0.3 });
    io.observe(el);
    return () => {
      stop();
      io.disconnect();
    };
  }, []);

  const picked = (t: string) => (t === "오후 4:30" && p >= 1) || (t === "오후 6:00" && p >= 2);
  const travelling = p === 3 ? "out" : p === 6 ? "back" : null;

  return (
    <div ref={host} role="img" aria-label="손님이 희망 시간을 골라 예약을 요청하면, 사장님이 그중 하나를 승인하고, 손님이 결제하면 예약이 확정되는 과정" className="relative mx-auto flex w-full max-w-[600px] items-start justify-center gap-6 sm:gap-14 md:gap-20">
      {/* guest */}
      <Frame label="손님">
        <p className="text-[11px] font-semibold md:text-[14px]">예약 요청</p>
        <div className="mt-2 overflow-hidden rounded-[10px] md:mt-3 md:rounded-[12px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={NAIL.src} alt="" className="aspect-[16/10] w-full object-cover" />
        </div>
        <p className="mt-1.5 text-[10px] font-semibold md:mt-2 md:text-[13px]">{NAIL.label}</p>
        <p className="mt-2 text-[9px] text-iron-500 md:mt-3 md:text-[11px]">희망 시간 {p >= 2 ? 2 : p}/3</p>
        <div className="mt-1 grid grid-cols-2 gap-1 md:mt-1.5 md:gap-1.5">
          {TIMES.map((t) => {
            const on = picked(t);
            const approved = p >= 7 && t === "오후 6:00";
            return (
              <span
                key={t}
                className={`rounded-[6px] py-1 text-center text-[9px] font-semibold transition-[background-color,color,transform] duration-200 ease-[var(--ease-out)] md:rounded-[8px] md:py-1.5 md:text-[11px] ${
                  approved ? "bg-brand-pink text-white" : on ? (p >= 7 ? "bg-pearl text-iron-400" : "bg-brand-pink text-white") : "bg-pearl text-iron-500"
                } ${(t === "오후 4:30" && p === 1) || (t === "오후 6:00" && p === 2) ? "scale-95" : ""}`}
              >
                {t}
              </span>
            );
          })}
        </div>

        <div className="mt-auto">
          {p <= 2 && (
            <span className={`flex h-8 items-center justify-center rounded-[9px] md:rounded-[12px] text-[10px] font-semibold transition-colors md:h-10 md:text-[13px] ${p === 2 ? "bg-brand-pink text-white" : "bg-pearl text-iron-400"}`}>
              예약 요청 보내기
            </span>
          )}
          {(p >= 3 && p <= 6) && (
            <span className="flex h-8 items-center justify-center gap-1.5 rounded-[9px] md:rounded-[12px] bg-pearl text-[9px] font-medium text-iron-600 md:h-10 md:gap-2 md:text-[12px]">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-ink md:h-6 md:w-6">
                <ThinkingOrb state="working" size={20} theme="dark" speed={1.2} aria-label="확인 기다리는 중" />
              </span>
              사장님 확인 중
            </span>
          )}
          {p === 7 && (
            <div className="[animation:test-in_260ms_var(--ease-out)_both]">
              <p className="mb-1.5 text-center text-[9px] text-iron-500 md:text-[11px]">결제하면 예약이 확정돼요</p>
              <span className="flex h-8 items-center justify-center rounded-[9px] md:rounded-[12px] bg-brand-pink text-[10px] font-semibold text-white md:h-10 md:text-[13px]">결제하기</span>
            </div>
          )}
          {p === 8 && (
            <span className="flex h-8 items-center justify-center gap-1.5 rounded-[9px] md:rounded-[12px] bg-[#e3f5eb] text-[10px] font-semibold text-[#0f8a4f] [animation:test-in_260ms_var(--ease-out)_both] md:h-10 md:text-[13px]">
              <Check /> 예약 확정
            </span>
          )}
        </div>
      </Frame>

      {/* the request / approval travelling between the phones: the dashed track sits
          behind the phones, the chip rides above them */}
      <div aria-hidden="true" className="pointer-events-none absolute top-[38%] right-[22%] left-[22%] z-0 h-px border-t border-dashed border-white/25" />
      <div aria-hidden="true" className="pointer-events-none absolute top-[38%] right-[22%] left-[22%] z-20 h-px">
        <span
          className={`absolute -top-3 rounded-full px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap shadow-[0_8px_20px_-8px_rgb(0_0_0/0.6)] transition-[left,opacity] duration-[800ms] ease-[var(--ease-in-out)] md:text-[12px] ${
            travelling === "back" ? "bg-white text-brand-ink" : "bg-brand-pink text-white"
          }`}
          style={{
            left: travelling === "out" ? "100%" : travelling === "back" ? "0%" : p < 3 ? "0%" : p < 6 ? "100%" : "0%",
            opacity: travelling ? 1 : 0,
            transform: "translateX(-50%)",
          }}
        >
          {travelling === "back" ? "승인" : "예약 요청"}
        </span>
      </div>

      {/* owner */}
      <Frame label="사장님">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold md:text-[14px]">예약 요청함</p>
          <span className={`rounded-full px-1.5 text-[9px] font-semibold tabular-nums md:text-[11px] ${p >= 4 && p < 6 ? "bg-brand-pink text-white" : "bg-pearl text-iron-500"}`}>
            {p >= 4 && p < 6 ? 1 : 0}
          </span>
        </div>

        {p >= 4 ? (
          <div className="mt-2 rounded-[12px] bg-pearl p-2 [animation:test-in_300ms_var(--ease-out)_both] md:mt-3 md:rounded-[14px] md:p-2.5">
            <div className="flex gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={NAIL.src} alt="" className="h-9 w-9 rounded-[8px] object-cover md:h-11 md:w-11" />
              <div className="min-w-0">
                <p className="text-[9px] font-semibold text-brand-pink md:text-[11px]">{p >= 6 ? (p === 8 ? "확정" : "결제 대기") : "새 요청"}</p>
                <p className="truncate text-[10px] font-semibold md:text-[12px]">이수현 님</p>
                <p className="truncate text-[9px] text-iron-500 md:text-[11px]">{NAIL.label}</p>
              </div>
            </div>
            <p className="mt-2 text-[9px] text-iron-500 md:text-[10px]">희망 시간 중 하나를 골라요</p>
            <div className="mt-1 grid grid-cols-2 gap-1 md:gap-1.5">
              {["오후 4:30", "오후 6:00"].map((t) => (
                <span
                  key={t}
                  className={`rounded-[6px] py-1 text-center text-[9px] font-semibold transition-[background-color,color,transform] duration-200 md:rounded-[8px] md:text-[11px] ${
                    t === "오후 6:00" && p >= 5 ? "bg-white text-brand-pink shadow-[inset_0_0_0_1.5px_#e8175d]" : "bg-white text-iron-500"
                  } ${t === "오후 6:00" && p === 5 ? "scale-95" : ""}`}
                >
                  {t}
                </span>
              ))}
            </div>
            <span
              className={`mt-2 flex h-7 items-center justify-center gap-1 rounded-[9px] md:rounded-[12px] text-[10px] font-semibold transition-colors md:h-8 md:text-[12px] ${
                p >= 6 ? "bg-[#e3f5eb] text-[#0f8a4f]" : p === 5 ? "bg-brand-pink text-white" : "bg-white text-iron-400"
              }`}
            >
              {p >= 6 ? (
                <>
                  <Check /> 승인 완료
                </>
              ) : (
                p === 5 ? "오후 6:00으로 승인" : "승인"
              )}
            </span>
          </div>
        ) : (
          <div className="mt-6 text-center text-[9px] text-iron-400 md:text-[11px]">새 요청을 기다리고 있어요</div>
        )}

        <div className="mt-auto rounded-[10px] bg-pearl px-2 py-1.5 text-[9px] text-iron-500 md:text-[11px]">
          오늘 예약 <b className="text-brand-ink tabular-nums">{p === 8 ? 4 : 3}</b>건
        </div>
      </Frame>
    </div>
  );
}

function Check() {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 7.2l2.6 2.6L11 4.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
