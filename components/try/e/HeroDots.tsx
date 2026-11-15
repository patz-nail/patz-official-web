"use client";

import { useEffect, useRef, useState } from "react";
import { APP_STORE_URL, OPEN_CHAT_URL, PARTNER_SIGNUP_URL } from "@/lib/constants";
import { nailPoint } from "@/lib/nailGeometry";

// Candidate E, the motion reel. ~1,600 dots on a cream slate keep re-forming:
// a sphere (the crowd of guests), a nail tip (the design), a calendar grid (the
// request), the word PATZ (the booking lands). Dots ease to their new places on a
// stagger, the slate's HUD counts scenes and time like a reel.

const N = 1600;
const SCENES = ["취향", "디자인", "요청", "예약"];
const HOLD = 3200;

type P = [number, number];

function sphere(): P[] {
  return Array.from({ length: N }, (_, i) => {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = i * Math.PI * (3 - Math.sqrt(5));
    return [Math.cos(th) * r * 0.9, y * 0.9];
  });
}
const nailTip: boolean[] = [];
function nail(): P[] {
  nailTip.length = 0;
  return Array.from({ length: N }, () => {
    const u = Math.random() * 2 - 1;
    const v = Math.random();
    nailTip.push(v > 0.78); // the french smile line
    const [x, y] = nailPoint(u, v);
    return [x * 1.25 - 0.05, -y * 1.05 + 0.02];
  });
}
const calHot: boolean[] = [];
function calendar(): P[] {
  const pts: P[] = [];
  calHot.length = 0;
  const cols = 7;
  const rows = 5;
  for (let k = 0; k < N; k++) {
    const c = k % cols;
    const r = Math.floor(k / cols) % rows;
    const jx = (Math.random() - 0.5) * 0.15;
    const jy = (Math.random() - 0.5) * 0.15;
    calHot.push(c === 3 && r === 2); // the picked day
    pts.push([-0.78 + c * 0.26 + jx, -0.52 + r * 0.26 + jy]);
  }
  return pts;
}
function word(text: string): P[] {
  const c = document.createElement("canvas");
  c.width = 600;
  c.height = 240;
  const g = c.getContext("2d")!;
  g.fillStyle = "#000";
  g.font = "900 210px 'Pretendard Variable', Pretendard, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 300, 128);
  const data = g.getImageData(0, 0, 600, 240).data;
  const on: P[] = [];
  for (let y = 0; y < 240; y += 3) for (let x = 0; x < 600; x += 3) if (data[(y * 600 + x) * 4 + 3] > 128) on.push([(x - 300) / 300, (y - 120) / 300]);
  return Array.from({ length: N }, () => on[Math.floor(Math.random() * on.length)] ?? [0, 0]);
}

export default function HeroDots() {
  const cv = useRef<HTMLCanvasElement>(null);
  const [scene, setScene] = useState(0);
  const sceneRef = useRef(0);
  const [clock, setClock] = useState("00:00:00");

  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let shapes: P[][] = [];
    const build = () => (shapes = [sphere(), nail(), calendar(), word("PATZ")]);
    build();
    document.fonts?.ready.then(() => (shapes[3] = word("PATZ")));
    const cur = shapes[0].map((p) => [...p] as P);
    const from = shapes[0].map((p) => [...p] as P);
    const delay = Array.from({ length: N }, () => Math.random() * 0.45);
    const hot = Array.from({ length: N }, () => Math.random() < 0.18);
    let changeAt = performance.now();
    let last = 0;
    let raf = 0;
    let running = true;
    const t0 = performance.now();

    const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

    const frame = (now: number) => {
      const dpr = Math.min(devicePixelRatio, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (c.width !== Math.round(w * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const s = sceneRef.current;
      if (s !== last) {
        for (let i = 0; i < N; i++) {
          from[i][0] = cur[i][0];
          from[i][1] = cur[i][1];
        }
        changeAt = now;
        last = s;
      }
      const target = shapes[s];
      const R = Math.min(w, h) * 0.42;
      const t = (now - t0) / 1000;
      for (let i = 0; i < N; i++) {
        const k = reduce ? 1 : Math.min(1, Math.max(0, ((now - changeAt) / 1000 - delay[i]) / 1.1));
        const e = ease(k);
        const tx = target[i][0];
        const ty = target[i][1];
        cur[i][0] = from[i][0] + (tx - from[i][0]) * e;
        cur[i][1] = from[i][1] + (ty - from[i][1]) * e;
        const x = w / 2 + cur[i][0] * R;
        const y = h / 2 + cur[i][1] * R + Math.sin(t * 2 + i) * (k < 1 ? 1.5 : 0.6);
        const isHot = s === 1 ? nailTip[i] : s === 2 ? calHot[i] : hot[i];
        ctx.fillStyle = isHot ? "#e8175d" : "#15173d";
        ctx.globalAlpha = isHot ? 0.95 : 0.7;
        ctx.beginPath();
        ctx.arc(x, y, isHot ? 2.2 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (running) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(frame);
    });
    io.observe(c);
    const tick = setInterval(() => {
      if (reduce) return;
      sceneRef.current = (sceneRef.current + 1) % SCENES.length;
      setScene(sceneRef.current);
    }, HOLD);
    const clk = setInterval(() => {
      const sec = Math.floor((performance.now() - t0) / 1000);
      setClock(`00:${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`);
    }, 1000);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      clearInterval(tick);
      clearInterval(clk);
    };
  }, []);

  return (
    <section id="top" data-tone="light" className="relative overflow-hidden bg-[#f3efe8] text-brand-ink">
      <div className="relative mx-auto grid min-h-[100svh] max-w-[1440px] grid-rows-[auto_1fr_auto] px-5 pt-28 pb-8 md:min-h-[900px] md:px-10">
        <div className="flex items-start justify-between border-t border-brand-ink/15 pt-3 font-mono text-[11px] tracking-[0.16em] text-brand-ink/55">
          <span>PATZ BOOKING REEL 2026</span>
          <span className="hidden sm:block">
            SCENE {String(scene + 1).padStart(2, "0")}/{String(SCENES.length).padStart(2, "0")} · {SCENES[scene]}
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-pink" /> REC
          </span>
        </div>

        <div className="relative grid items-center gap-6 md:grid-cols-[1fr_1.3fr]">
          <div className="relative z-10 pt-8 md:pt-0">
            <h1 className="text-[12vw] leading-[1.02] font-[750] tracking-[-0.065em] break-keep md:text-[84px]">
              네일 취향이
              <br />
              예약이 되는 곳
            </h1>
            <p className="mt-6 max-w-[380px] text-[17px] leading-[1.6] break-keep text-iron-600">손님은 마음에 드는 디자인을 고르고, 샵은 그 예약을 받아요.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={APP_STORE_URL} className="press inline-flex h-13 items-center rounded-full bg-brand-pink px-7 py-4 text-[16px] font-semibold text-white">
                앱 받기
              </a>
              <a href={PARTNER_SIGNUP_URL ?? "#partner"} className="press inline-flex items-center rounded-full border border-brand-ink/20 px-6 py-4 text-[16px] font-semibold hover:border-brand-ink">
                {PARTNER_SIGNUP_URL ? "입점 신청" : "사장님 센터 보기"}
              </a>
            </div>
          </div>
          <div className="relative aspect-square w-full md:aspect-[1.1]">
            <canvas ref={cv} aria-hidden="true" className="absolute inset-0 h-full w-full" />
            {["left-0 top-0 border-t border-l", "right-0 top-0 border-t border-r", "left-0 bottom-0 border-b border-l", "right-0 bottom-0 border-b border-r"].map((c) => (
              <span key={c} aria-hidden="true" className={`absolute h-5 w-5 border-brand-ink/40 ${c}`} />
            ))}
            <span className="absolute bottom-2 left-7 font-mono text-[11px] tracking-[0.16em] text-brand-ink/50">{SCENES[scene]}</span>
          </div>
        </div>

        <div className="flex items-end justify-between border-b border-brand-ink/15 pb-3 font-mono text-[11px] tracking-[0.16em] text-brand-ink/55">
          <a href={OPEN_CHAT_URL ?? "#community"} className="hover:text-brand-pink">
            {OPEN_CHAT_URL ? "오픈채팅 열림 →" : "오픈채팅 곧 열림"}
          </a>
          <span className="tabular-nums">{clock}</span>
        </div>
      </div>
    </section>
  );
}
