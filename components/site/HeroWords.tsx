"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

// Headline whose middle word rolls through nail styles, each word wearing that style's
// finish as a text fill (french tip, chrome sheen, aurora, marble, syrup gel). The
// particle rolls with the word (가/이 follows the last syllable). The real <h1> text is
// static for crawlers and screen readers; the roll is decoration.

const WORDS = [
  { text: "프렌치가", tx: "tx-french" },
  { text: "크롬이", tx: "tx-chrome" },
  { text: "오로라가", tx: "tx-aurora" },
  { text: "마블이", tx: "tx-marble" },
  { text: "시럽 젤이", tx: "tx-syrup" },
];
const HOLD_MS = 2300;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function HeroWords({ className }: { className: string }) {
  const [i, setI] = useState(0);
  const items = useRef<(HTMLSpanElement | null)[]>([]);
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((k) => (k + 1) % WORDS.length), HOLD_MS);
    return () => clearInterval(t);
  }, []);

  // the slot eases to the width of the word it is showing
  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = items.current[i];
      if (el) setWidth(el.offsetWidth);
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [i]);

  return (
    <h1 className={className}>
      <span className="sr-only">내 취향 네일이 예약이 되는 곳</span>
      <span aria-hidden="true">
        <span className="text-white/60">내 취향 </span>
        <span
          className="inline-block h-[1.12em] overflow-hidden align-bottom transition-[width] duration-500 ease-[var(--ease-in-out)] max-md:block max-md:mx-auto"
          style={{ width: width ?? undefined }}
        >
          <span
            className="flex flex-col transition-transform duration-[650ms] ease-[var(--ease-in-out)]"
            style={{ transform: `translateY(${-i * 1.12}em)` }}
          >
            {WORDS.map((w, k) => (
              <span
                key={w.text}
                ref={(n) => {
                  items.current[k] = n;
                }}
                className={`${w.tx} block h-[1.12em] w-max pr-[0.04em] leading-[1.12em] whitespace-nowrap`}
              >
                {w.text}
              </span>
            ))}
          </span>
        </span>
        <br className="max-md:hidden" />
        예약이 되는 곳
      </span>
    </h1>
  );
}
