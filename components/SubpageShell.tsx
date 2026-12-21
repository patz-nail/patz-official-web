import type { ReactNode } from "react";
import ChatHelper from "@/components/site/ChatHelper";
import SiteFooter from "@/components/site/SiteFooter";
import { Nav } from "@/components/try/next/kit";
import { HOME_PATH } from "@/lib/constants";
import "@/components/who/who.css";
import "@/components/try/next/base.css";
import "@/components/try/next/next.css";
import "@/components/try/next/more.css";
import "@/components/blog/blog.css";

// Uses the side picked earlier in this tab; the guests' menu for everyone else.
const SIDE = `(function(){var w;try{w=sessionStorage.getItem("patz-who")}catch(e){}w=w==="owner"?w:"guest";document.documentElement.dataset.who=w;var p=document.currentScript.parentNode;if(w==="owner"&&!p.classList.contains("nx-read"))p.dataset.sky="night"})()`;

// The main page's menu and footer around a page of its own. `here` marks the current tab.
// Reading pages (`read`) stay light for both sides; the others turn dark for owners.
export function Frame({ here, read, children }: { here?: string; read?: boolean; children: ReactNode }) {
  return (
    <div className={`rs nx nx-q${read ? " nx-read" : ""}`} data-sky="day" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: SIDE }} />
      <Nav base={HOME_PATH} here={here} />
      {children}
      <SiteFooter />
      <ChatHelper />
    </div>
  );
}

// One narrow column, for the 404 page.
export default function SubpageShell({ here, children }: { here?: string; children: ReactNode }) {
  return (
    <Frame here={here} read>
      <main className="mx-auto w-full max-w-[47.5rem] px-5 pb-24 pt-28 md:pb-32 md:pt-36">{children}</main>
    </Frame>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
