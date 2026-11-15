"use client";

import { useEffect, useRef, useState } from "react";
import { ThinkingOrb } from "thinking-orbs";
import NailCard from "./NailCard";
import { APP_STORE_URL } from "@/lib/constants";
import { NAILS } from "@/lib/nails";

// Three rounds of "which one do you like more?" — a tiny version of the app's
// onboarding. Round 1 and 2 pit two styles against each other; the winners meet in
// round 3, and that pick is the result. Cards never fly: the chosen one dips, the pair
// blurs out, the next pair blurs in.

type StyleKey = "nude" | "chrome" | "syrup" | "art";
const STYLES: Record<StyleKey, { label: string; line: string; picks: number[] }> = {
  nude: { label: "누드", line: "손끝이 깔끔해 보이는 은은한 디자인을 좋아해요.", picks: [5, 6, 9] },
  chrome: { label: "크롬", line: "빛을 받으면 반짝이는 메탈 포인트를 좋아해요.", picks: [1, 0, 4] },
  syrup: { label: "시럽 젤", line: "투명하게 비치는 맑은 컬러를 좋아해요.", picks: [2, 10, 11] },
  art: { label: "아트", line: "손톱마다 이야기가 담긴 그림을 좋아해요.", picks: [8, 3, 7] },
};

export default function TasteTest() {
  const [round, setRound] = useState(0); // 0..2, 3 = thinking, 4 = result
  const [winners, setWinners] = useState<StyleKey[]>([]);
  const [chosen, setChosen] = useState<0 | 1 | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));

  const pair: [StyleKey, StyleKey] | null =
    round === 0 ? ["nude", "chrome"] : round === 1 ? ["syrup", "art"] : round === 2 ? [winners[0], winners[1]] : null;
  // round 3 shows each winner's second photo so nothing repeats
  const photo = (k: StyleKey) => NAILS[STYLES[k].picks[round === 2 ? 1 : 0]];

  const choose = (side: 0 | 1) => {
    if (!pair || chosen !== null) return;
    setChosen(side);
    const w = pair[side];
    later(320, () => {
      setChosen(null);
      if (round < 2) {
        setWinners((ws) => [...ws, w]);
        setRound(round + 1);
      } else {
        setWinners((ws) => [...ws, w]);
        setRound(3);
        later(900, () => setRound(4));
      }
    });
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    setWinners([]);
    setChosen(null);
    setRound(0);
  };

  const result = round === 4 ? STYLES[winners[2]] : null;

  return (
    <section aria-labelledby="test-title" className="px-2 pb-24 md:px-4 md:pb-40">
      <div className="mx-auto grid max-w-[1408px] items-center gap-10 rounded-[32px] bg-nude px-6 py-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14 md:rounded-[48px] md:px-14 md:py-20">
        <div>
          <h2 id="test-title" className="text-[32px] leading-[1.15] font-[450] tracking-[-0.045em] break-keep text-brand-ink md:text-[56px]">
            {result ? (
              <>
                당신은
                <br />
                {result.label} 무드예요
              </>
            ) : (
              <>
                둘 중에 더<br />
                마음에 드는 쪽은?
              </>
            )}
          </h2>
          <p className="mt-4 max-w-[380px] text-[16px] leading-[1.65] break-keep text-iron-600 md:text-[18px]">
            {result ? result.line : "세 번만 고르면 파츠가 취향을 알려 드려요."}
          </p>

          {round <= 2 && (
            <div className="mt-8 flex items-center gap-2" aria-label={`${round + 1} / 3`}>
              {[0, 1, 2].map((i) => (
                <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i < round ? "w-6 bg-brand-ink" : i === round ? "w-10 bg-brand-pink" : "w-6 bg-brand-ink/15"}`} />
              ))}
              <span className="ml-2 text-[14px] font-medium text-iron-500 tabular-nums">{round + 1} / 3</span>
            </div>
          )}

          {round === 3 && (
            <p aria-live="polite" className="mt-8 flex items-center gap-2.5 text-[15px] font-medium text-brand-ink">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-ink">
                <ThinkingOrb state="shaping" size={20} theme="dark" aria-label="취향을 찾고 있어요" />
              </span>
              취향을 찾고 있어요
            </p>
          )}

          {result && (
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="press inline-flex h-12 items-center rounded-full bg-brand-ink px-6 text-[15px] font-semibold text-white">
                앱에서 내 취향 더 찾기
              </a>
              <button type="button" onClick={reset} className="press h-12 rounded-full px-5 text-[15px] font-semibold text-iron-600 hover:text-brand-ink">
                다시 하기
              </button>
            </div>
          )}
        </div>

        <div aria-live="polite">
          {pair && (
            <div key={round} className="grid grid-cols-2 gap-3 [animation:test-in_320ms_var(--ease-out)_both] md:gap-5">
              {pair.map((k, side) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => choose(side as 0 | 1)}
                  aria-label={`${STYLES[k].label} 고르기`}
                  className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-pink"
                >
                  <NailCard
                    nail={{ ...photo(k), label: STYLES[k].label }}
                    className={`aspect-[3/4] rounded-[20px] transition-[transform,opacity,box-shadow] duration-200 ease-[var(--ease-out)] md:rounded-[28px] ${
                      chosen === side ? "scale-[0.97] shadow-[0_0_0_3px_#e8175d]" : chosen !== null ? "opacity-40" : "group-hover:-translate-y-1"
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
          {round === 3 && <div className="grid aspect-[3/2] place-items-center rounded-[28px] bg-white/50" />}
          {result && (
            <div className="grid grid-cols-3 gap-2.5 [animation:test-in_320ms_var(--ease-out)_both] md:gap-4">
              {result.picks.map((n, i) => (
                <div key={n} style={{ animationDelay: `${[0, 50, 90][i]}ms` }} className="[animation:test-in_320ms_var(--ease-out)_both]">
                  <NailCard nail={NAILS[n]} size="sm" className="aspect-[3/4] rounded-[16px] md:rounded-[22px]" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
