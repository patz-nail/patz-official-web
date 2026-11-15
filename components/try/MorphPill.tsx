"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// One shape that keeps turning into the next piece of the booking (from the
// "shape morphing through UI states" reference): a button, a time toggle, the
// 일/주/월 schedule tabs, a waiting spinner, a deposit slider, then the confirmed
// badge. The outer shape springs between sizes; the inside cross-fades.

type State = { key: string; w: number; h: number; r: number; caption: string };
const STATES: State[] = [
  { key: "button", w: 188, h: 60, r: 30, caption: "디자인을 고르고" },
  { key: "toggle", w: 108, h: 60, r: 30, caption: "희망 시간을 켜고" },
  { key: "tabs", w: 312, h: 60, r: 30, caption: "샵은 일정을 보고" },
  { key: "loader", w: 60, h: 60, r: 30, caption: "승인을 기다리면" },
  { key: "slider", w: 280, h: 18, r: 9, caption: "예약금을 결제하고" },
  { key: "done", w: 220, h: 60, r: 30, caption: "예약 확정" },
];
const HOLD = 1500;

export default function MorphPill({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [i, setI] = useState(0);
  const host = useRef<HTMLDivElement>(null);
  const [inner, setInner] = useState(0); // sub-step inside a state (toggle on, tab moves, slider fills)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setI(STATES.length - 1), 0);
      return () => clearTimeout(t);
    }
    let timer: ReturnType<typeof setInterval> | null = null;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !timer) timer = setInterval(() => setI((k) => (k + 1) % STATES.length), HOLD);
      if (!e.isIntersecting && timer) {
        clearInterval(timer);
        timer = null;
      }
    });
    if (host.current) io.observe(host.current);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const a = setTimeout(() => setInner(0), 0);
    const b = setTimeout(() => setInner(1), 520);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [i]);

  const s = STATES[i];
  const ink = tone === "dark" ? "#ffffff" : "#15173d";
  const on = tone === "dark" ? "#15173d" : "#ffffff";

  return (
    <div ref={host} className="flex flex-col items-center gap-6" aria-hidden="true">
      <div className="grid h-[72px] place-items-center">
        <motion.div
          className="relative grid place-items-center overflow-hidden"
          style={{ background: ink, color: on }}
          animate={{ width: s.w, height: s.h, borderRadius: s.r }}
          transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.9 }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={s.key}
              initial={{ opacity: 0, scale: 0.85, filter: "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.85, filter: "blur(4px)" }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-0 grid place-items-center"
            >
              {s.key === "button" && <span className="text-[17px] font-semibold">이 디자인 예약</span>}
              {s.key === "toggle" && (
                <span className="relative block h-[60px] w-[108px]">
                  <motion.span
                    className="absolute top-[8px] h-[44px] w-[44px] rounded-full"
                    style={{ background: inner ? "#e8175d" : on }}
                    animate={{ left: inner ? 56 : 8 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </span>
              )}
              {s.key === "tabs" && (
                <span className="relative flex h-[60px] w-[312px] items-center px-[6px]">
                  <motion.span
                    className="absolute top-[6px] h-[48px] w-[100px] rounded-full"
                    style={{ background: on }}
                    animate={{ left: inner ? 106 : 6 }}
                    transition={{ type: "spring", stiffness: 450, damping: 34 }}
                  />
                  {["일", "주", "월"].map((d, k) => (
                    <span key={d} className="relative z-10 flex-1 text-center text-[17px] font-semibold transition-colors duration-200" style={{ color: k === (inner ? 1 : 0) ? ink : on, opacity: k === (inner ? 1 : 0) ? 1 : 0.6 }}>
                      {d}
                    </span>
                  ))}
                </span>
              )}
              {s.key === "loader" && (
                <svg width="30" height="30" viewBox="0 0 30 30" className="animate-spin [animation-duration:900ms]">
                  <circle cx="15" cy="15" r="11" fill="none" stroke={on} strokeOpacity="0.25" strokeWidth="3" />
                  <path d="M15 4a11 11 0 0 1 11 11" fill="none" stroke={on} strokeWidth="3" strokeLinecap="round" />
                </svg>
              )}
              {s.key === "slider" && (
                <span className="relative block h-[18px] w-[280px]">
                  <motion.span className="absolute inset-y-0 left-0 rounded-full bg-brand-pink" animate={{ width: inner ? 280 : 18 }} transition={{ duration: 0.7, ease: [0.77, 0, 0.175, 1] }} />
                </span>
              )}
              {s.key === "done" && (
                <span className="flex items-center gap-2 text-[17px] font-semibold">
                  <svg width="18" height="18" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7.2l2.6 2.6L11 4.4" stroke="#e8175d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  예약 확정
                </span>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
      <div className="flex items-center gap-2">
        {STATES.map((st, k) => (
          <span key={st.key} className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-6 bg-brand-pink" : `w-1.5 ${tone === "dark" ? "bg-white/25" : "bg-brand-ink/15"}`}`} />
        ))}
      </div>
      <p className={`text-[15px] font-medium ${tone === "dark" ? "text-white/70" : "text-iron-600"}`}>{s.caption}</p>
    </div>
  );
}
