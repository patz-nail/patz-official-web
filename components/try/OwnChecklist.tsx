"use client";

import { useEffect, useState } from "react";
import { prefersReduced, usePlayInView } from "./usePlayInView";

// PATZ's own flat illustration in the Illos card language: the owner's setup
// checklist ticks itself off one row at a time, the ring fills, "준비 완료" lights.
// Colours come from the same --illos-* variables as the licensed Illos pieces.

const ROWS = ["샵 기본 정보", "영업시간", "첫 상품 등록", "예약 안내", "정산 계좌"];
const STEP = 520;

const v = (name: string, fallback: string) => `var(--illos-${name},${fallback})`;

export default function OwnChecklist({ className }: { className?: string }) {
  const { ref, run, setBusy } = usePlayInView<HTMLDivElement>();
  const [done, setDone] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (prefersReduced()) {
      const t = setTimeout(() => setDone(ROWS.length), 0);
      return () => clearTimeout(t);
    }
    setBusy(true);
    const ts = [setTimeout(() => setDone(0), 0)];
    ROWS.forEach((_, i) => ts.push(setTimeout(() => setDone(i + 1), 400 + i * STEP)));
    ts.push(setTimeout(() => setBusy(false), 400 + ROWS.length * STEP + 300));
    return () => ts.forEach(clearTimeout);
  }, [run, setBusy]);

  const pct = done / ROWS.length;
  const C = 2 * Math.PI * 22;
  const all = done === ROWS.length;

  return (
    <div ref={ref} className={className}>
      <svg viewBox="0 0 720 460" role="img" aria-label="입점 준비 체크리스트 다섯 단계가 차례로 완료되는 화면" className="h-auto w-full" style={{ fontFamily: '"Wanted Sans Variable","Pretendard Variable",system-ui,sans-serif', letterSpacing: "-0.02em" }}>
        <rect x="84" y="34" width="552" height="392" rx="50" fill={v("if-raised", "#fff")} stroke={v("if-line", "#d6d6d9")} strokeWidth="2" />
        <text x="128" y="96" fontSize="29" fontWeight="650" fill={v("ink", "#2a2a2a")}>입점 준비</text>
        <text x="128" y="126" fontSize="21" fontWeight="500" fill={v("if-muted", "#9a9aa0")}>
          {all ? "모두 끝났어요" : `${ROWS.length - done}단계 남았어요`}
        </text>
        {/* ring */}
        <circle cx="566" cy="100" r="22" fill="none" stroke={v("if-bar", "#e6e6e8")} strokeWidth="6" />
        <circle
          cx="566" cy="100" r="22" fill="none" stroke={v("accent", "#e8175d")} strokeWidth="6" strokeLinecap="round"
          strokeDasharray={C} strokeDashoffset={C * (1 - pct)} transform="rotate(-90 566 100)"
          style={{ transition: "stroke-dashoffset 420ms cubic-bezier(0.23,1,0.32,1)" }}
        />
        <text x="566" y="107" fontSize="17" fontWeight="700" textAnchor="middle" fill={v("ink", "#2a2a2a")}>{done}/5</text>

        {ROWS.map((label, i) => {
          const y = 160 + i * 46;
          const on = i < done;
          return (
            <g key={label}>
              <circle cx="146" cy={y + 14} r="13" fill={on ? v("accent", "#e8175d") : "none"} stroke={on ? v("accent", "#e8175d") : v("if-line", "#d6d6d9")} strokeWidth="2" style={{ transition: "fill 200ms, stroke 200ms" }} />
              <path
                d={`M139 ${y + 14.5}l5 5 9-10`} fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray="22" strokeDashoffset={on ? 0 : 22} style={{ transition: "stroke-dashoffset 260ms cubic-bezier(0.23,1,0.32,1) 80ms" }}
              />
              <text x="176" y={y + 22} fontSize="23" fontWeight={on ? 500 : 600} fill={on ? v("if-muted", "#9a9aa0") : v("ink", "#2a2a2a")} style={{ transition: "fill 200ms" }}>
                {label}
              </text>
              <line x1="176" x2={176 + label.length * 20} y1={y + 14} y2={y + 14} stroke={v("if-muted", "#9a9aa0")} strokeWidth="1.6" strokeDasharray="240" strokeDashoffset={on ? 0 : 240} style={{ transition: "stroke-dashoffset 300ms cubic-bezier(0.23,1,0.32,1) 120ms" }} />
            </g>
          );
        })}
        <g style={{ opacity: all ? 1 : 0, transform: all ? "none" : "translateY(6px)", transition: "opacity 260ms, transform 260ms cubic-bezier(0.23,1,0.32,1)" }}>
          <rect x="448" y="352" width="148" height="46" rx="23" fill={v("if-accent-fill", "#fde4ee")} />
          <text x="522" y="382" fontSize="20" fontWeight="700" textAnchor="middle" fill={v("accent", "#e8175d")}>준비 완료</text>
        </g>
      </svg>
    </div>
  );
}
