"use client";

import { useEffect, useRef } from "react";

// A breathing sphere of dots on a cream slate (from the abstract motion reel):
// the front face is pink dots, the rim turns into grey radial dashes. It stands
// for Seoul's nail shops; the figure beside it is real (Seoul licence data).

export default function DotReel() {
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = 520;
    const pts: [number, number, number][] = [];
    // fibonacci sphere
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * Math.PI * (3 - Math.sqrt(5));
      pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
    }
    let raf = 0;
    let running = true;
    const t0 = performance.now();
    const draw = (now: number) => {
      const dpr = Math.min(devicePixelRatio, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (c.width !== w * dpr) {
        c.width = w * dpr;
        c.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const t = reduce ? 0 : (now - t0) / 1000;
      const beat = 1 + 0.035 * Math.pow(Math.max(0, Math.sin(t * Math.PI * (128 / 60))), 8); // 128 BPM
      const R = Math.min(w, h) * 0.38 * beat;
      const a = t * 0.25;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const tilt = -0.35;
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      for (const [x0, y0, z0] of pts) {
        const x1 = x0 * ca + z0 * sa;
        const z1 = -x0 * sa + z0 * ca;
        const y2 = y0 * ct - z1 * st;
        const z2 = y0 * st + z1 * ct;
        const sx = w / 2 + x1 * R;
        const sy = h / 2 + y2 * R;
        if (z2 > 0.25) {
          const s = 1.4 + z2 * 3.2;
          ctx.fillStyle = z2 > 0.85 ? "#15173d" : "#e8175d";
          ctx.globalAlpha = 0.45 + z2 * 0.55;
          ctx.beginPath();
          ctx.arc(sx, sy, s, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // rim and back: short dashes pointing out from the centre
          const len = 5 + (0.25 - z2) * 9;
          const dx = sx - w / 2;
          const dy = sy - h / 2;
          const m = Math.hypot(dx, dy) || 1;
          ctx.strokeStyle = "#15173d";
          ctx.globalAlpha = 0.18 + (z2 + 1) * 0.12;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + (dx / m) * len, sy + (dy / m) * len);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(draw);
    });
    io.observe(c);
    raf = requestAnimationFrame(draw);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <section id="partner" className="bg-[#f6f3ee] px-5 py-20 text-brand-ink md:px-10 md:py-28">
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 border border-brand-ink/10 p-6 md:grid-cols-[1fr_1.1fr] md:p-12">
        <span className="absolute top-3 left-4 font-mono text-[11px] tracking-[0.18em] text-brand-ink/45">PATZ FOR SHOPS</span>
        <span className="absolute top-3 right-4 font-mono text-[11px] tracking-[0.18em] text-brand-ink/45">128 BPM</span>
        <div className="pt-6 md:pt-0">
          <p className="font-mono text-[12px] tracking-[0.14em] text-brand-pink">사장님</p>
          <h2 className="mt-3 font-serif-kr text-[38px] leading-[1.12] font-[500] tracking-[-0.04em] break-keep md:text-[60px]">
            서울에서 영업 중인
            <br />
            네일샵 <span className="font-sans font-[800] tabular-nums">6,081</span>곳
          </h2>
          <p className="mt-6 max-w-[420px] text-[17px] leading-[1.65] break-keep text-iron-600">
            파츠는 원장님의 디자인을 취향이 맞는 손님 앞에 놓고, 예약 요청까지 받아 드려요.
          </p>
          <p className="mt-4 font-mono text-[11px] text-brand-ink/40">서울시 인허가 데이터, 2026년 11월 기준, 네일 관련 면허</p>
        </div>
        <canvas ref={cv} aria-hidden="true" className="aspect-square w-full" />
      </div>
    </section>
  );
}
