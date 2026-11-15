"use client";

import { useEffect, useRef } from "react";
import { APP_STORE_URL, OPEN_CHAT_URL, PARTNER_SIGNUP_URL } from "@/lib/constants";

// Candidate C, dark tech. Circuit traces run in from both edges and carry pink
// pulses toward the headline: booking requests on their way to a shop. A white
// disc rides over the heavy headline and inverts whatever it covers (NextGen's
// lens); it follows the pointer on a spring and drifts on its own otherwise.

// deterministic traces: start at an edge, run flat, bend 45°, run flat, end in a node
function traces() {
  let seed = 7;
  const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const out: { d: string; end: [number, number]; dur: number; delay: number }[] = [];
  for (let i = 0; i < 28; i++) {
    const left = i % 2 === 0;
    const y0 = 60 + r() * 780;
    const x0 = left ? 0 : 1440;
    const run1 = 120 + r() * 260;
    const x1 = left ? x0 + run1 : x0 - run1;
    const dy = (r() < 0.5 ? -1 : 1) * (40 + r() * 120);
    const x2 = left ? x1 + Math.abs(dy) : x1 - Math.abs(dy);
    const y2 = y0 + dy;
    const run2 = 60 + r() * 200;
    const x3 = left ? x2 + run2 : x2 - run2;
    out.push({ d: `M${x0} ${y0.toFixed(0)}H${x1.toFixed(0)}L${x2.toFixed(0)} ${y2.toFixed(0)}H${x3.toFixed(0)}`, end: [x3, y2], dur: 2.4 + r() * 3, delay: -r() * 5 });
  }
  return out;
}
const TRACES = traces();

export default function HeroCircuit() {
  const wrap = useRef<HTMLDivElement>(null);
  const disc = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const d = disc.current;
    if (!w || !d) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tx = 0.62;
    let ty = 0.5;
    let x = tx;
    let y = ty;
    let vx = 0;
    let vy = 0;
    let lastMove = -1e9;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = w.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      lastMove = performance.now();
    };
    const sec = w.closest("section") ?? w;
    sec.addEventListener("pointermove", onMove as EventListener, { passive: true });
    const tick = (now: number) => {
      if (now - lastMove > 2500 && !reduce) {
        const t = now / 1000;
        tx = 0.5 + Math.sin(t * 0.45) * 0.32;
        ty = 0.5 + Math.sin(t * 0.9) * 0.25;
      }
      vx = (vx + (tx - x) * 0.06) * 0.8;
      vy = (vy + (ty - y) * 0.06) * 0.8;
      x += vx;
      y += vy;
      d.style.left = `${(x * 100).toFixed(2)}%`;
      d.style.top = `${(y * 100).toFixed(2)}%`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      sec.removeEventListener("pointermove", onMove as EventListener);
    };
  }, []);

  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#0a0b24] text-white">
      <svg aria-hidden="true" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 h-full w-full">
        <defs>
          <radialGradient id="c-fade" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#0a0b24" stopOpacity="1" />
            <stop offset="45%" stopColor="#0a0b24" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0a0b24" stopOpacity="0" />
          </radialGradient>
          <pattern id="c-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke="#ffffff" strokeOpacity="0.035" />
          </pattern>
        </defs>
        <rect width="1440" height="900" fill="url(#c-grid)" />
        {TRACES.map((t, i) => (
          <g key={i}>
            <path d={t.d} fill="none" stroke="#3a4192" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx={t.end[0]} cy={t.end[1]} r="3.5" fill="#0a0b24" stroke="#5b63c4" strokeWidth="1.2" />
            <path
              d={t.d}
              fill="none"
              stroke={i % 3 === 0 ? "#ffffff" : "#ff3d7f"}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="34 1000"
              className="motion-reduce:hidden"
              style={{ animation: `pulse-run ${t.dur}s linear ${t.delay}s infinite`, filter: "drop-shadow(0 0 4px #ff3d7f)" }}
            />
          </g>
        ))}
        <rect width="1440" height="900" fill="url(#c-fade)" />
      </svg>

      <div className="mx-auto flex min-h-[100svh] max-w-[1280px] flex-col items-center justify-center px-5 pt-24 pb-16 text-center md:min-h-[880px]">
        <a href={OPEN_CHAT_URL ?? "#community"} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[13px] text-white/80 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-brand-pink opacity-70" />
            <span className="relative h-2 w-2 rounded-full bg-brand-pink" />
          </span>
          {OPEN_CHAT_URL ? "파츠 오픈채팅방이 열렸어요" : "파츠 오픈채팅방이 곧 열려요"}
        </a>

        <div ref={wrap} className="relative mt-10 isolate px-2 py-4">
          <h1 className="relative text-[14vw] leading-[0.98] font-[800] tracking-[-0.06em] break-keep md:text-[124px]">
            <span className="block">네일 취향이</span>
            <span className="block">예약이 되는 곳</span>
          </h1>
          <span
            ref={disc}
            aria-hidden="true"
            className="pointer-events-none absolute h-[22vw] w-[22vw] max-h-[190px] max-w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
            style={{ left: "62%", top: "50%" }}
          />
        </div>

        <p className="mt-8 max-w-[440px] text-[17px] leading-[1.6] break-keep text-white/65 md:text-[19px]">
          손님은 마음에 드는 디자인을 고르고, 샵은 그 예약을 받아요.
        </p>
        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <a href={APP_STORE_URL} className="press inline-flex h-14 items-center gap-2 rounded-full bg-brand-pink px-7 text-[16px] font-semibold text-white shadow-[0_0_0_1px_rgb(255_255_255/0.15)_inset,0_10px_40px_-8px_rgb(232_23_93/0.9)]">
            앱 받기
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href={PARTNER_SIGNUP_URL ?? "#partner"} className="press inline-flex h-14 items-center rounded-full border border-white/20 px-6 text-[16px] font-semibold text-white/85 hover:border-white/50 hover:text-white">
            {PARTNER_SIGNUP_URL ? "입점 신청" : "사장님 센터 보기"}
          </a>
        </div>
      </div>
    </section>
  );
}
