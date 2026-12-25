"use client";

import { useEffect, useRef, useState } from "react";
import Movie from "./Movie";
import Stack from "./Stack";
import { OWNER_STEPS, STEPS, type Side } from "./content";
import { AppIcon, Cta, Flow, Glow, Screen, css, useScrub, useSeen, useStops } from "./kit";

// Q 흐름, the base: one quiet gradient behind the product, and one highlight at the end.

// The first screen gets a fuller version of the same colours.
const SKY: Record<Side, [string, string, string, string]> = { guest: ["#ffffff", "#f79dbb", "#fbd3de", "#b9b6f0"], owner: ["#15173d", "#4a5ad0", "#2a2f7c", "#a8417f"] };

// One phone lying down with a real recording on it. The part of the app that matters
// is lifted off the glass, in the same plane as the phone.
const LAY: Record<Side, { clip: string; alt: string; top: string; name: string; sub: string; time: string; act: string }> = {
  guest: { clip: "art", alt: "마음에 드는 디자인과 그 네일을 하는 샵이 함께 나오는 화면", top: "마음에 든 네일", name: "시럽 그라데이션", sub: "파츠네일 연남점", time: "토요일 오후 5:00", act: "예약 요청" },
  owner: { clip: "requests", alt: "답할 시간이 적힌 예약 요청함", top: "새 예약 요청", name: "시럽 그라데이션", sub: "1시간 30분", time: "토요일 오후 5:00", act: "승인" },
};

function Lying({ who }: { who: Side }) {
  const x = LAY[who];
  return (
    <div className="q-lay" data-side={who}>
      <div className="q-slab">
        <i className="q-shade" />
        {Array.from({ length: 9 }, (_, i) => <i key={i} style={css({ "--z": i })} />)}
        <Movie name={x.clip} alt={x.alt} />
        <div className="q-cast" />
        <div className="q-lift" aria-hidden="true">
          <small>{x.top}</small>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/nails/n7.jpg" alt="" />
          <p><b>{x.name}</b><span>{x.sub}</span></p>
          <div><span>{x.time}</span><strong>{x.act}</strong></div>
        </div>
      </div>
    </div>
  );
}

export function HeroQ({ who }: { who: Side }) {
  return (
    <section id={who === "guest" ? "top" : "partner"} data-tone="light" className="q-hero">
      <Flow c={SKY[who]} />
      <div className="q-hero-in">
        <Glow as="h1" text={who === "guest" ? "마음에 드는 네일,\n사진 보고 예약하세요" : "네일샵 예약 관리,\n파츠 하나로"} />
        <p>{who === "guest" ? "디자인을 고르면 그 네일을 하는 가까운 샵을 보여 드려요. 예약 요청도 앱에서 보낼 수 있어요." : "예약 요청부터 일정, 상품, 정산까지 관리하세요."}</p>
        <Cta who={who} />
      </div>
      <Lying who={who} />
    </section>
  );
}

// Words start grey, pass through the gradient and settle as you scroll.
export function FillQ({ text }: { text: string }) {
  const ref = useScrub();
  const ws = text.split(" ");
  return (
    <section ref={ref} className="q-fill">
      <p>{ws.map((w, i) => <span key={i} style={css({ "--k": (i / ws.length).toFixed(3) })}>{w} </span>)}</p>
    </section>
  );
}

// Four frames around the phone, as matching point lists, so one can ease into the next.
// Half width, half height, squareness (2 is a circle).
const OUT = ([[0.46, 0.9, 7], [0.92, 0.92, 7], [0.98, 0.98, 2], [1.3, 0.9, 7]] as const).map(([w, h, n]) =>
  Array.from({ length: 144 }, (_, j) => {
    const a = (j / 144) * Math.PI * 2, x = Math.cos(a), y = Math.sin(a);
    return [w * Math.sign(x) * Math.abs(x) ** (2 / n), h * Math.sign(y) * Math.abs(y) ** (2 / n)] as const;
  }),
);

export function RingsQ() {
  const steps = STEPS;
  const cv = useRef<HTMLCanvasElement>(null);
  const at = useRef(0);
  const { ref, on, go } = useStops(steps.length, (p) => (at.current = p * steps.length - 0.5));
  useEffect(() => {
    const c = cv.current, g = c?.getContext("2d");
    if (!c || !g) return;
    const ink = "21 23 61";
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, live = false, s = 0, mx = 0, my = 0, x = 0, y = 0;
    const draw = (now: number) => {
      const to = Math.max(0, Math.min(3, Math.round(at.current)));
      s += (to - s) * (calm ? 1 : 0.075);
      x += (mx - x) * 0.07;
      y += (my - y) * 0.07;
      const W = c.width, H = c.height, i = Math.min(2, Math.floor(s)), f = s - i, u = Math.min(W * 0.5, H * 0.36);
      g.clearRect(0, 0, W, H);
      g.lineWidth = Math.max(1, W / 560);
      for (let r = 13; r >= 0; r--) {
        const k = 1 + r * 0.075 + Math.sin(now / 1700 + r * 0.3) * 0.006 * (calm ? 0 : 1);
        const ox = W / 2 + x * r * W * 0.006, oy = H / 2 + y * r * H * 0.005;
        g.beginPath();
        for (let n = 0; n < OUT[0].length; n++) {
          const A = OUT[i][n], B = OUT[i + 1][n];
          g.lineTo(ox + (A[0] + (B[0] - A[0]) * f) * u * k, oy + (A[1] + (B[1] - A[1]) * f) * u * k);
        }
        g.closePath();
        g.strokeStyle = `rgb(${ink} / ${0.34 - r * 0.023})`;
        if (!r) { g.fillStyle = "#fff"; g.fill(); }
        g.stroke();
      }
      if (live) raf = requestAnimationFrame(draw);
    };
    const ro = new ResizeObserver(() => {
      const d = Math.min(devicePixelRatio, 2);
      c.width = c.clientWidth * d;
      c.height = c.clientHeight * d;
    });
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      live = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (live) raf = requestAnimationFrame(draw);
    });
    io.observe(c);
    const move = (e: PointerEvent) => {
      mx = (e.clientX / innerWidth) * 2 - 1;
      my = (e.clientY / innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      live = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <section ref={ref} id="guest" className="q-rings">
      <div className="q-pin">
        <div className="q-art">
          <canvas ref={cv} aria-hidden="true" />
          {steps.map((s, i) => (
            <div key={s.k} className="q-shot" data-on={i === on || undefined} aria-hidden={i !== on}>
              <Screen i={i} on={i === on} />
              {s.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
          ))}
        </div>
        <div className="q-steps">
          <h2>디자인 찾기부터 <br />예약 요청까지</h2>
          <ol>
            {steps.map((s, i) => (
              <li key={s.k} data-on={i === on || undefined}>
                <button type="button" aria-expanded={i === on} onClick={() => go(i)}><i aria-hidden="true" />{s.k}</button>
                <div><p><b>{s.t}</b>{s.b}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Stack list={STEPS} on={on} title="디자인 찾기부터 예약 요청까지" tags />
    </section>
  );
}

// The section holds the screen for a while. Each step plays for the length of its clip, shown by the bar, then hands over.
// Scrolling only ever moves the steps the way the reader is going, so it never undoes what the clips already reached.
// However hard the scroll, it moves one step at a time and each stays for at least DWELL ms.
const DWELL = 900;
export function StepsQ() {
  const steps = OWNER_STEPS;
  const [{ on, t }, set] = useState({ on: 0, t: 0 });
  const [at, setAt] = useState(0); // the step the scroll is at: what a phone shows
  const now = useRef(0); // the step on show
  const goal = useRef(0); // where scrolling wants to be
  const stop = useRef(0);
  const rest = useRef(0); // the timer of the step on show; none may follow until it runs out
  function show(n: number) {
    now.current = n;
    set({ on: n, t: 0 });
    window.clearTimeout(rest.current);
    rest.current = window.setTimeout(() => { rest.current = 0; chase(); }, DWELL);
  }
  function chase() {
    if (!rest.current && goal.current !== now.current) show(now.current + Math.sign(goal.current - now.current));
  }
  const pick = (n: number) => { goal.current = n; if (n !== now.current) show(n); };
  const ref = useScrub((p) => {
    const to = Math.min(steps.length - 1, Math.floor(p * steps.length));
    const was = stop.current;
    if (to === was) return;
    stop.current = to;
    setAt(to);
    goal.current = to > was ? Math.max(now.current, to) : Math.min(now.current, to);
    chase();
  });
  useEffect(() => () => window.clearTimeout(rest.current), []);
  return (
    <section ref={ref} id="feat" className="q-how">
      <div className="q-how-pin">
        <h2>예약 승인부터 <br />정산까지</h2>
        <ol>{steps.map((s, i) => (
          <li key={s.k} data-on={i === on || undefined}>
            <button type="button" aria-pressed={i === on} onClick={() => pick(i)}>
              <small>{s.k}</small><b>{s.t}</b><span>{s.b}</span>
              <i className="q-time" aria-hidden="true"><i style={css({ "--t": i < on ? 1 : i === on ? t : 0 })} /></i>
            </button>
          </li>
        ))}</ol>
        <div className="q-screen">{steps.map((s, i) => (
          <div key={s.k} data-on={i === on || undefined} aria-hidden={i !== on}><Movie name={s.video} alt={s.alt} on={i === on} onEnd={() => pick((i + 1) % steps.length)} onTime={i === on ? (x) => set((o) => ({ ...o, t: x })) : undefined} /></div>
        ))}</div>
      </div>
      <Stack list={OWNER_STEPS} on={at} title="예약 승인부터 정산까지" />
    </section>
  );
}

export function EndQ() {
  const ref = useSeen<HTMLElement>(0.45);
  return (
    <section ref={ref} className="q-end">
      <Flow c={["#ffffff", "#f5d3de", "#f3e6ee", "#e9e8f4"]} />
      <AppIcon />
      <h2>받고 싶은 네일, <em>파츠에서 찾아보세요</em></h2>
      <Cta who="guest" />
    </section>
  );
}

// Two bars part, the wordmark stands between them, then they close over it.
export function SplashQ() {
  return (
    <div>
      <i />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <span><img src="/brand/patz-wordmark.svg" alt="" /></span>
      <i />
    </div>
  );
}
