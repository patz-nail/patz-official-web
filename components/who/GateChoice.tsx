"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { LOGO_MARK, LOGO_WORDMARK } from "@/lib/constants";
import WhoIcon from "./WhoIcon";
import { readWho, setWho, switchWho, type Who } from "./who";

const WAYS: { who: Who; t: string; b: string; cur: string }[] = [
  { who: "guest", t: "손님이에요", b: "네일을 찾고 예약해요", cur: "네일 찾기" },
  { who: "owner", t: "사장님이에요", b: "샵 예약을 관리해요", cur: "샵 관리" },
];

export default function GateChoice({ style, remember }: { style: CSSProperties; remember: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<"ask" | "out" | "gone">("ask");

  // While the question is up, the page behind it can't be reached by keyboard or scroll.
  useLayoutEffect(() => {
    const known = document.documentElement.dataset.who ?? readWho(remember);
    const behind = [...(root.current?.parentElement?.querySelectorAll<HTMLElement>("main, header, footer") ?? [])];
    if (!known) behind.forEach((e) => (e.inert = true));
    return () => behind.forEach((e) => (e.inert = false));
  }, [remember]);

  // A link to the other side's section (사장님 센터 보기) switches sides first.
  useEffect(() => {
    const on = () => {
      const h = location.hash;
      const w: Who | null = /^#(partner|apply|join|feat|flow|gather|fit|.+-owner)$/.test(h) ? "owner" : h.length > 1 && document.getElementById(h.slice(1))?.closest<HTMLElement>("[data-for]")?.dataset.for === "guest" ? "guest" : null;
      if (w && document.documentElement.dataset.who !== w) switchWho(w, h === "#partner" ? undefined : h);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  const pick = (e: MouseEvent<HTMLAnchorElement>, who: Who) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (open !== "ask") return;
    const el = root.current!;
    setWho(who);
    window.scrollTo({ top: 0, behavior: "instant" });
    el.parentElement?.querySelectorAll<HTMLElement>("main, header, footer").forEach((x) => (x.inert = false));
    setOpen("out");
    setTimeout(() => setOpen("gone"), 450);
  };

  if (open === "gone") return null;
  return (
    <div ref={root} className="gate" data-out={open === "out" || undefined} style={style} role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <div className="gate-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO_MARK} alt="" />
        <span role="img" aria-label="PATZ 파츠" style={{ maskImage: `url("${LOGO_WORDMARK}")`, WebkitMaskImage: `url("${LOGO_WORDMARK}")` }} />
      </div>
      <p id="gate-q" className="gate-q">
        어떤 분이신가요?
      </p>
      <div className="gate-ways">
        {WAYS.map((w) => (
          <a key={w.who} href={`?who=${w.who}`} data-way={w.who} data-cur={w.cur} onClick={(e) => pick(e, w.who)}>
            <WhoIcon who={w.who} />
            <b>{w.t}</b>
            <span>{w.b}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
