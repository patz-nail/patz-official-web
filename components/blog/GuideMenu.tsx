"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/** All guides in one row, so any of them is one tap away. On a phone it slides to the current one. */
export default function GuideMenu({ here, items }: { here: string; items: { slug: string; name: string; src: string }[] }) {
  const row = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = row.current;
    const on = el?.querySelector<HTMLElement>("[aria-current]");
    if (el && on) el.scrollLeft += on.getBoundingClientRect().left - el.getBoundingClientRect().left - (el.clientWidth - on.offsetWidth) / 2;
  }, [here]);
  return (
    <nav ref={row} className="gd-menu" aria-label="네일 가이드 목록">
      <ul>
        {items.map((g) => (
          // eslint-disable-next-line @next/next/no-img-element
          <li key={g.slug}><Link href={`/guide/${g.slug}`} aria-current={g.slug === here ? "page" : undefined}><img src={`/guide/menu-${g.src}.webp`} alt="" />{g.name}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
