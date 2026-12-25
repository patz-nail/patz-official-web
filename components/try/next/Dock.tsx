"use client";

import { useEffect, useRef } from "react";
import { APP_STORE_URL, PARTNER_SIGNUP_URL } from "@/lib/constants";
import { Apple, ShopPlus } from "./kit";

// Phones only: the main button stays by the thumb. It waits until the first screen's own button has gone,
// and leaves again when the closing block brings its own.
export default function Dock() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const page = ref.current?.closest<HTMLElement>(".nx");
    if (!page) return;
    const busy = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? busy.add(e.target) : busy.delete(e.target)));
      page.toggleAttribute("data-dock", !busy.size);
    }, { rootMargin: "-72px 0px 0px" }); // the menu bar covers this much
    page.querySelectorAll(".q-hero .nx-cta, .q-end, .ap, footer, .nx-mark").forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="dk">
      <a data-for="guest" className="press" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer"><Apple />앱 받기</a>
      <a data-for="owner" className="press" href={PARTNER_SIGNUP_URL} target="_blank" rel="noopener noreferrer"><ShopPlus />입점 바로가기</a>
    </div>
  );
}
