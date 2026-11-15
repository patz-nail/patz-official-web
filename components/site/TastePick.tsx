"use client";

import { useEffect, useRef, useState } from "react";
import { NAILS } from "@/lib/nails";

// The guest-side twin of the owner's booking illustration: a pick-five card from the
// app's onboarding. A cursor checks five designs, the counter fills, and "취향 완성"
// lights. Plays once when half in view, replays on hover, holds the final frame.

const GRID = [0, 5, 2, 3, 8, 6, 1, 9]; // indices into NAILS, 4 × 2
const ORDER = [5, 0, 7, 2, 4]; // which tiles get picked, in order
const STEP_MS = 520;

export default function TastePick() {
  const host = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<number[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const [press, setPress] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const playing = useRef(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clear = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));

    const play = () => {
      if (playing.current) return;
      if (reduce) {
        setPicked(ORDER);
        return;
      }
      playing.current = true;
      clear();
      setPicked([]);
      setCursor(null);
      ORDER.forEach((tile, i) => {
        const t = 300 + i * STEP_MS;
        at(t, () => setCursor(tile));
        at(t + 260, () => setPress(true));
        at(t + 360, () => {
          setPress(false);
          setPicked((p) => [...p, tile]);
        });
      });
      at(300 + ORDER.length * STEP_MS + 200, () => {
        setCursor(-1); // parks on the button
        playing.current = false;
      });
    };

    const io = new IntersectionObserver(([e]) => e.isIntersecting && play(), { threshold: 0.5 });
    io.observe(el);
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (hover) el.addEventListener("mouseenter", play);
    return () => {
      clear();
      io.disconnect();
      if (hover) el.removeEventListener("mouseenter", play);
    };
  }, []);

  const done = picked.length === ORDER.length;
  // cursor position as % of the card's grid area
  const pos = cursor === null ? { left: "70%", top: "96%" } : cursor === -1 ? { left: "60%", top: "88%" } : { left: `${(cursor % 4) * 25 + 14}%`, top: `${Math.floor(cursor / 4) * 37 + 18}%` };

  return (
    <div ref={host} role="img" aria-label="좋아하는 네일 디자인 5개를 고르면 취향이 완성되는 화면" className="rounded-[24px] bg-white p-5 ring-1 ring-brand-ink/5 md:p-7">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[17px] font-semibold tracking-[-0.02em] text-brand-ink md:text-[19px]">좋아하는 디자인을 골라 주세요</p>
          <p className="mt-0.5 text-[13px] text-iron-500 md:text-[14px]">5개면 취향을 찾을 수 있어요</p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-[13px] font-semibold tabular-nums transition-colors ${done ? "bg-brand-pink text-white" : "bg-pearl text-iron-600"}`}>
          {picked.length} / 5
        </span>
      </div>

      <div className="relative mt-5">
        <div className="grid grid-cols-4 gap-2 md:gap-2.5">
          {GRID.map((n, i) => {
            const on = picked.includes(i);
            return (
              <div
                key={i}
                className={`relative aspect-square overflow-hidden rounded-[12px] transition-[transform,box-shadow] duration-200 ease-[var(--ease-out)] ${
                  on ? "scale-[0.96] shadow-[0_0_0_2.5px_#e8175d]" : ""
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={NAILS[n].src} alt="" loading="lazy" className="h-full w-full object-cover" />
                <span
                  className={`absolute top-1.5 right-1.5 grid h-5 w-5 place-items-center rounded-full bg-brand-pink text-white transition-[opacity,transform] duration-200 ease-[var(--ease-out)] ${
                    on ? "scale-100 opacity-100" : "scale-75 opacity-0"
                  }`}
                >
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2.5 6.2l2.3 2.3L9.5 3.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            );
          })}
        </div>

        <div
          className={`mt-4 flex h-12 items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition-colors duration-300 ${
            done ? "bg-brand-ink text-white" : "bg-pearl text-iron-400"
          }`}
        >
          {done ? "취향 완성" : "다음"}
        </div>

        {/* cursor */}
        <svg
          aria-hidden="true"
          width="26"
          height="26"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute transition-[left,top] duration-[420ms] ease-[var(--ease-in-out)]"
          style={{ ...pos, transform: `scale(${press ? 0.86 : 1})` }}
        >
          <path d="M5.1 14.4l.5-6.5c.1-1.3 1.6-1.9 2.6-1.1l9.5 7.3c1 .8.5 2.4-.8 2.5l-3.3.3 2 4.2c.3.6 0 1.3-.6 1.6l-.9.4c-.6.3-1.3 0-1.6-.6l-2-4.2-2.4 2.3c-.9.9-2.5.2-2.4-1.1z" fill="#fff" stroke="#15173d" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
