"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { still } from "./kit";

// A row of cards. On phones it is swiped sideways, so dots and two arrows under it say how many there are and where you are.
export default function Rail({ className, n, label, children }: { className: string; n: number; label: string; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const cards = () => [...(row.current?.children ?? [])] as HTMLElement[];
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const on = () => {
      const c = [...el.children] as HTMLElement[];
      const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 4;
      setAt(end && el.scrollLeft > 0 ? c.length - 1 : Math.round(el.scrollLeft / (c[1].offsetLeft - c[0].offsetLeft || 1)));
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);
  const go = (i: number) => {
    const c = cards();
    row.current?.scrollTo({ left: c[i].offsetLeft - c[0].offsetLeft, behavior: still() ? "instant" : "smooth" });
  };
  return (
    <div className="rl">
      <div ref={row} className={className}>{children}</div>
      <div className="rl-nav" role="group" aria-label={`${label} 넘기기`}>
        <span aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} data-on={i === at || undefined} />)}</span>
        <button type="button" aria-label="이전 카드" disabled={at === 0} onClick={() => go(at - 1)}><Arrow /></button>
        <button type="button" aria-label="다음 카드" disabled={at === n - 1} onClick={() => go(at + 1)}><Arrow /></button>
      </div>
    </div>
  );
}
const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>;
