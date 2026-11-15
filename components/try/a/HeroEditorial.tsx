"use client";

import { useEffect, useRef, useState } from "react";
import { APP_STORE_URL, OPEN_CHAT_URL, PARTNER_SIGNUP_URL } from "@/lib/constants";
import { NAILS } from "@/lib/nails";

// Candidate A, editorial type. Two serif lines write themselves letter by letter
// (blur, rise, scale), then the wordmark PATZ lands in heavy sans with nail
// stickers popping onto it. The wordmark is live: each letter thickens as the
// pointer comes near (spring-smoothed variable weight) and a click sends a ring
// of weight through it. A thin HUD frame with corner ticks holds the page like a
// reel slate. References: Alive, Liquid Type, Cybertruck, the abstract motion reel.

const LINE1 = "네일 취향이";
const LINE2 = "예약이 되는 곳";
const WORD = "PATZ";
const STICKERS = [
  { n: NAILS[5], x: "-6%", y: "8%", r: -14, d: 1.15 },
  { n: NAILS[2], x: "93%", y: "-6%", r: 12, d: 1.3 },
  { n: NAILS[9], x: "58%", y: "52%", r: -6, d: 1.45 },
];

function Letters({ text, delay }: { text: string; delay: number }) {
  return (
    <>
      {[...text].map((ch, i) => (
        <span
          key={i}
          className="inline-block [animation:ed-in_900ms_var(--ease-out)_both] motion-reduce:animate-none"
          style={{ animationDelay: `${delay + i * 55}ms` }}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </>
  );
}

function LiveWord() {
  const host = useRef<HTMLDivElement>(null);
  const spans = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const n = WORD.length;
    const w = new Array(n).fill(820);
    const vel = new Array(n).fill(0);
    let px = -1e4;
    let py = -1e4;
    let ring: { x: number; y: number; t0: number } | null = null;
    let raf = 0;
    let visible = true;

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };
    const onLeave = () => {
      px = py = -1e4;
    };
    const onClick = (e: MouseEvent) => {
      ring = { x: e.clientX, y: e.clientY, t0: performance.now() };
    };
    const section = el.closest("section") ?? el;
    section.addEventListener("pointermove", onMove as EventListener, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    el.addEventListener("click", onClick);

    const tick = (now: number) => {
      for (let i = 0; i < n; i++) {
        const s = spans.current[i];
        if (!s) continue;
        const r = s.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const d = Math.hypot(px - cx, py - cy);
        let target = 520 + 430 * Math.exp(-((d / Math.max(220, r.width * 1.4)) ** 2));
        if (ring) {
          const age = (now - ring.t0) / 1000;
          const rad = age * 1400;
          const dd = Math.hypot(ring.x - cx, ring.y - cy);
          target += 380 * Math.exp(-(((dd - rad) / 120) ** 2)) * Math.max(0, 1 - age / 1.1);
          if (age > 1.2) ring = null;
        }
        // spring toward the target weight
        vel[i] += (Math.min(950, target) - w[i]) * 0.09;
        vel[i] *= 0.72;
        w[i] += vel[i];
        s.style.fontVariationSettings = `"wght" ${Math.max(300, Math.min(950, w[i])).toFixed(0)}`;
      }
      if (visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      section.removeEventListener("pointermove", onMove as EventListener);
      section.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div ref={host} className="relative inline-block cursor-crosshair select-none" aria-hidden="true">
      <span className="flex text-[34vw] leading-[0.8] tracking-[-0.06em] text-brand-ink md:text-[300px]" style={{ fontVariationSettings: '"wght" 820' }}>
        {[...WORD].map((ch, i) => (
          <span
            key={ch}
            ref={(s) => {
              spans.current[i] = s;
            }}
            className="inline-block [animation:ed-drop_900ms_var(--ease-out)_both] motion-reduce:animate-none"
            style={{ animationDelay: `${780 + i * 70}ms` }}
          >
            {ch}
          </span>
        ))}
      </span>
      {STICKERS.map((s, i) => (
        <span
          key={i}
          className="pointer-events-none absolute h-[18vw] w-[18vw] max-h-[124px] max-w-[124px] overflow-hidden rounded-full shadow-[0_14px_30px_-12px_rgb(21_23_61/0.45)] ring-4 ring-white [animation:ed-pop_700ms_cubic-bezier(.34,1.56,.64,1)_both] motion-reduce:animate-none"
          style={{ left: s.x, top: s.y, rotate: `${s.r}deg`, animationDelay: `${s.d}s` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.n.src} alt="" className="h-full w-full object-cover" />
        </span>
      ))}
    </div>
  );
}

function Tick({ className }: { className: string }) {
  return <span aria-hidden="true" className={`pointer-events-none absolute h-4 w-4 border-brand-ink/40 ${className}`} />;
}

export default function HeroEditorial() {
  const [clock, setClock] = useState("00:00:00");
  useEffect(() => {
    const t0 = performance.now();
    const id = setInterval(() => {
      const s = Math.floor((performance.now() - t0) / 1000);
      setClock(`00:${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" data-tone="light" className="relative overflow-hidden bg-[#f6f3ee] text-brand-ink">
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col px-5 pt-28 pb-10 md:min-h-[900px] md:px-10">
        {/* reel slate frame */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-5 top-24 bottom-6 md:inset-x-10">
          <Tick className="top-0 left-0 border-t border-l" />
          <Tick className="top-0 right-0 border-t border-r" />
          <Tick className="bottom-0 left-0 border-b border-l" />
          <Tick className="right-0 bottom-0 border-r border-b" />
          <span className="absolute top-3 left-6 font-mono text-[11px] tracking-[0.18em] text-brand-ink/50">PATZ — 취향 → 예약</span>
          <span className="absolute top-3 right-6 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-brand-ink/50">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-pink" /> LIVE · SEOUL
          </span>
          <span className="absolute bottom-3 left-6 font-mono text-[11px] tracking-[0.18em] text-brand-ink/50">2026</span>
          <span className="absolute right-6 bottom-3 font-mono text-[11px] tracking-[0.18em] text-brand-ink/50 tabular-nums">{clock}</span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <h1 className="font-serif-kr text-[13vw] leading-[1.02] font-[500] tracking-[-0.04em] break-keep md:text-[104px]">
            <span className="block">
              <Letters text={LINE1} delay={150} />
            </span>
            <span className="block">
              <Letters text={LINE2} delay={150 + LINE1.length * 55} />
            </span>
          </h1>
          <div className="mt-4 md:mt-2">
            <LiveWord />
          </div>
          <p className="mt-12 max-w-[440px] text-[17px] leading-[1.6] break-keep text-iron-600 md:text-[19px] [animation:test-in_600ms_var(--ease-out)_1.6s_both]">
            손님은 마음에 드는 디자인을 고르고, 샵은 그 예약을 받아요.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row [animation:test-in_600ms_var(--ease-out)_1.75s_both]">
            <a href={APP_STORE_URL} className="press inline-flex h-14 items-center rounded-full bg-brand-ink px-7 text-[16px] font-semibold text-white transition-colors hover:bg-brand-pink">
              앱 받기
            </a>
            <a href={PARTNER_SIGNUP_URL ?? "#partner"} className="press inline-flex h-14 items-center rounded-full px-6 text-[16px] font-semibold underline decoration-brand-ink/25 underline-offset-[6px] hover:decoration-brand-pink">
              {PARTNER_SIGNUP_URL ? "입점 신청" : "사장님 센터 보기"}
            </a>
          </div>
          <a href={OPEN_CHAT_URL ?? "#community"} className="mt-6 font-mono text-[12px] tracking-[0.12em] text-brand-ink/50 hover:text-brand-pink">
            {OPEN_CHAT_URL ? "오픈채팅방이 열렸어요 →" : "오픈채팅방이 곧 열려요"}
          </a>
        </div>
      </div>
    </section>
  );
}
