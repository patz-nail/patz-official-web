"use client";

import { useEffect, useState } from "react";
import { prefersReduced, usePlayInView } from "./usePlayInView";

// PATZ's own flat illustration: the owner sign-up in three steps. The business
// number types itself, 인증하기 is pressed, the six-digit code fills, and the
// application lands in review. Same --illos-* colour variables as the Illos pieces.

const BIZ = "583-12-0****";
const CODE = "482913";
const v = (name: string, fallback: string) => `var(--illos-${name},${fallback})`;

export default function OwnSignup({ className }: { className?: string }) {
  const { ref, run, setBusy } = usePlayInView<HTMLDivElement>();
  const [t, setT] = useState(0); // 0..BIZ.length typing, then phases
  const [phase, setPhase] = useState(0); // 0 type · 1 press · 2 code · 3 review
  const [code, setCode] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (prefersReduced()) {
      const x = setTimeout(() => {
        setT(BIZ.length);
        setCode(6);
        setPhase(3);
      }, 0);
      return () => clearTimeout(x);
    }
    setBusy(true);
    const ts: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => ts.push(setTimeout(fn, ms));
    at(0, () => {
      setT(0);
      setPhase(0);
      setCode(0);
    });
    for (let i = 1; i <= BIZ.length; i++) at(300 + i * 70, () => setT(i));
    const typed = 300 + BIZ.length * 70;
    at(typed + 250, () => setPhase(1));
    at(typed + 520, () => setPhase(2));
    for (let i = 1; i <= 6; i++) at(typed + 700 + i * 110, () => setCode(i));
    at(typed + 700 + 6 * 110 + 350, () => setPhase(3));
    at(typed + 700 + 6 * 110 + 900, () => setBusy(false));
    return () => ts.forEach(clearTimeout);
  }, [run, setBusy]);

  const step = phase < 2 ? 0 : phase === 2 ? 1 : 2;
  const steps = ["사업자 정보", "본인 인증", "심사"];

  return (
    <div ref={ref} className={className}>
      <svg viewBox="0 0 720 460" role="img" aria-label="사업자 정보를 입력하고 본인 인증을 마치면 입점 심사가 시작되는 화면" className="h-auto w-full" style={{ fontFamily: '"Wanted Sans Variable","Pretendard Variable",system-ui,sans-serif', letterSpacing: "-0.02em" }}>
        <rect x="84" y="34" width="552" height="392" rx="50" fill={v("if-raised", "#fff")} stroke={v("if-line", "#d6d6d9")} strokeWidth="2" />
        {/* stepper */}
        {steps.map((s, i) => {
          const x = 150 + i * 210;
          const on = i <= step;
          const past = i < step || (i === 2 && phase === 3);
          return (
            <g key={s}>
              {i < 2 && <line x1={x + 20} x2={x + 190} y1="86" y2="86" stroke={i < step ? v("accent", "#e8175d") : v("if-bar", "#e6e6e8")} strokeWidth="3" style={{ transition: "stroke 300ms" }} />}
              <circle cx={x} cy="86" r="16" fill={on ? v("accent", "#e8175d") : v("if-raised", "#fff")} stroke={on ? v("accent", "#e8175d") : v("if-line", "#d6d6d9")} strokeWidth="2" style={{ transition: "fill 250ms, stroke 250ms" }} />
              {past ? (
                <path d={`M${x - 6} ${86.5}l4 4 8-9`} fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <text x={x} y="92" fontSize="16" fontWeight="700" textAnchor="middle" fill={on ? "#fff" : v("if-muted", "#9a9aa0")}>{i + 1}</text>
              )}
              <text x={x} y="128" fontSize="18" fontWeight="600" textAnchor="middle" fill={on ? v("ink", "#2a2a2a") : v("if-muted", "#9a9aa0")}>{s}</text>
            </g>
          );
        })}

        {phase < 2 && (
          <g>
            <text x="128" y="186" fontSize="19" fontWeight="500" fill={v("if-muted", "#9a9aa0")}>사업자등록번호</text>
            <rect x="128" y="200" width="464" height="62" rx="16" fill={v("if-surface", "#f7f7f8")} stroke={phase === 0 ? v("accent", "#e8175d") : v("if-line", "#d6d6d9")} strokeWidth="2" />
            <text x="150" y="240" fontSize="24" fontWeight="600" fill={v("ink", "#2a2a2a")} style={{ fontVariantNumeric: "tabular-nums" }}>
              {BIZ.slice(0, t)}
              {phase === 0 && <tspan fill={v("accent", "#e8175d")}>|</tspan>}
            </text>
            <g style={{ transformOrigin: "360px 340px", transform: phase === 1 ? "scale(0.96)" : "none", transition: "transform 160ms cubic-bezier(0.23,1,0.32,1)" }}>
              <rect x="128" y="310" width="464" height="62" rx="31" fill={t === BIZ.length ? v("accent", "#e8175d") : v("if-bar", "#e6e6e8")} style={{ transition: "fill 200ms" }} />
              <text x="360" y="349" fontSize="22" fontWeight="700" textAnchor="middle" fill={t === BIZ.length ? "#fff" : v("if-muted", "#9a9aa0")}>인증하기</text>
            </g>
          </g>
        )}

        {phase === 2 && (
          <g style={{ animation: "test-in 260ms cubic-bezier(0.23,1,0.32,1) both" }}>
            <text x="128" y="186" fontSize="19" fontWeight="500" fill={v("if-muted", "#9a9aa0")}>문자로 받은 6자리</text>
            {Array.from({ length: 6 }).map((_, i) => (
              <g key={i}>
                <rect x={128 + i * 79} y="204" width="68" height="78" rx="16" fill={v("if-surface", "#f7f7f8")} stroke={i === code ? v("accent", "#e8175d") : v("if-line", "#d6d6d9")} strokeWidth="2" />
                <text x={162 + i * 79} y="255" fontSize="30" fontWeight="700" textAnchor="middle" fill={v("ink", "#2a2a2a")}>{i < code ? CODE[i] : ""}</text>
              </g>
            ))}
          </g>
        )}

        {phase === 3 && (
          <g style={{ animation: "test-in 300ms cubic-bezier(0.23,1,0.32,1) both" }}>
            <circle cx="360" cy="236" r="40" fill={v("if-accent-fill", "#fde4ee")} />
            <path d="M343 237l12 12 22-25" fill="none" stroke={v("accent", "#e8175d")} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="360" y="320" fontSize="26" fontWeight="700" textAnchor="middle" fill={v("ink", "#2a2a2a")}>신청을 받았어요</text>
            <text x="360" y="356" fontSize="20" fontWeight="500" textAnchor="middle" fill={v("if-muted", "#9a9aa0")}>심사는 영업일 3일 안에 끝나요</text>
          </g>
        )}
      </svg>
    </div>
  );
}
