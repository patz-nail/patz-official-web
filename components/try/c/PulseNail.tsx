"use client";

import { useEffect, useRef } from "react";
import { nailPoint } from "@/lib/nailGeometry";

// PATZ's own "UI video" in the cybernetic style: a wireframe nail tip drawn as a
// lattice of blue lines, slowly turning, with pink pulses running down its length
// (each one a booking request) and thin fibres streaming off the edge. Canvas 2D.

export default function PulseNail({ className }: { className?: string }) {
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = cv.current;
    if (!c) return;
    const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const U = 14;
    const V = 26;
    const grid: [number, number, number][][] = [];
    for (let j = 0; j <= V; j++) {
      const row: [number, number, number][] = [];
      for (let i = 0; i <= U; i++) row.push(nailPoint((i / U) * 2 - 1, j / V));
      grid.push(row);
    }
    const fibres = Array.from({ length: 70 }, () => ({ v: Math.random(), side: Math.random() < 0.5 ? -1 : 1, len: 0.2 + Math.random() * 0.7, ph: Math.random() * 6.28 }));
    const pulses = Array.from({ length: 7 }, (_, k) => ({ i: Math.floor(Math.random() * (U + 1)), off: k / 7, speed: 0.18 + Math.random() * 0.15 }));
    let raf = 0;
    let running = true;
    const t0 = performance.now();

    const draw = (now: number) => {
      const dpr = Math.min(devicePixelRatio, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (c.width !== Math.round(w * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const t = reduce ? 0.8 : (now - t0) / 1000;
      const S = Math.min(w, h) * 0.52;
      const a = Math.sin(t * 0.4) * 0.7;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const tilt = -0.35;
      const proj = ([x, y, z]: [number, number, number]): [number, number, number] => {
        const x1 = x * ca + z * sa;
        const z1 = -x * sa + z * ca;
        const xr = x1 * Math.cos(tilt) - y * Math.sin(tilt);
        const yr = x1 * Math.sin(tilt) + y * Math.cos(tilt);
        return [w / 2 + xr * S, h / 2 - yr * S, z1];
      };
      const P = grid.map((row) => row.map(proj));

      // fibres off the edges
      ctx.lineWidth = 0.7;
      for (const f of fibres) {
        const j = Math.round(f.v * V);
        const edge = P[j][f.side < 0 ? 0 : U];
        const len = S * f.len * (0.7 + 0.3 * Math.sin(t * 1.4 + f.ph));
        const ang = Math.atan2(edge[1] - h / 2, edge[0] - w / 2) + Math.sin(t * 0.6 + f.ph) * 0.15;
        const g = ctx.createLinearGradient(edge[0], edge[1], edge[0] + Math.cos(ang) * len, edge[1] + Math.sin(ang) * len);
        g.addColorStop(0, "rgba(255,61,127,0.55)");
        g.addColorStop(1, "rgba(255,61,127,0)");
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(edge[0], edge[1]);
        ctx.lineTo(edge[0] + Math.cos(ang) * len, edge[1] + Math.sin(ang) * len);
        ctx.stroke();
      }

      // lattice
      ctx.lineWidth = 1;
      for (let j = 0; j <= V; j++) {
        ctx.strokeStyle = `rgba(110,128,255,${0.25 + 0.35 * (j / V)})`;
        ctx.beginPath();
        P[j].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
      }
      for (let i = 0; i <= U; i++) {
        ctx.strokeStyle = "rgba(110,128,255,0.38)";
        ctx.beginPath();
        for (let j = 0; j <= V; j++) (j ? ctx.lineTo : ctx.moveTo).call(ctx, P[j][i][0], P[j][i][1]);
        ctx.stroke();
      }
      // nodes
      ctx.fillStyle = "rgba(180,190,255,0.7)";
      for (let j = 0; j <= V; j += 2) for (let i = 0; i <= U; i += 2) ctx.fillRect(P[j][i][0] - 1, P[j][i][1] - 1, 2, 2);

      // pulses running from base to tip
      for (const p of pulses) {
        const prog = (t * p.speed + p.off) % 1;
        const jf = prog * V;
        for (let k = 0; k < 6; k++) {
          const jj = Math.max(0, Math.floor(jf) - k);
          const pt = P[jj][p.i];
          ctx.fillStyle = `rgba(255,61,127,${(1 - k / 6) * 0.95})`;
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], 3.2 - k * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
        if (prog > 0.96) p.i = Math.floor(Math.random() * (U + 1));
      }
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

  return <canvas ref={cv} aria-hidden="true" className={className} />;
}
