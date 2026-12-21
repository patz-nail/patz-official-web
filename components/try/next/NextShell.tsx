import type { CSSProperties, ReactNode } from "react";
import ChatHelper from "@/components/site/ChatHelper";
import SiteFooter from "@/components/site/SiteFooter";
import Gate from "@/components/who/Gate";
import Apply from "@/components/who/Apply";
import { LOGO_WORDMARK_WHITE } from "@/lib/constants";
import Faq from "./Faq";
import { IndexPill, Nav } from "./kit";
import { Sky } from "./More";
import "./base.css";
import "./next.css";
import "./more.css";

// Frame of the main page: splash, question, then one side's page. app/page.tsx brings the sections.
type Props = {
  theme: { bg: string; fg: string; ac: string };
  splash: ReactNode;
  after: number;
  guest: ReactNode;
  owner: ReactNode;
  end: { guest: ReactNode; owner: ReactNode };
  index: { guest: [string, string][]; owner: [string, string][] };
};

export default function NextShell({ theme, splash, after, guest, owner, end, index }: Props) {
  const v = { "--b0": theme.bg, "--f0": theme.fg, "--ac": theme.ac } as CSSProperties;
  return (
    <div className={"rs nx nx-q"} style={v}>
      <Gate bg={theme.bg} fg={theme.fg} after={after} ask="once" />
      <div className={"spl spl-q"} aria-hidden="true">{splash}</div>
      <Nav />
      <main>
        <div data-for="guest">{guest}</div>
        <div data-for="owner">
          {owner}
          <div data-bg="night"><Apply /></div>
        </div>
        <div data-for="guest" data-bg="day"><Faq who="guest" /></div>
        <div data-for="owner" data-bg="night"><Faq who="owner" /></div>
        <div data-for="guest" data-bg="day">{end.guest}</div>
        <div data-for="owner" data-bg="night">{end.owner}</div>
        <Sky />
        <IndexPill who="guest" items={index.guest} />
        <IndexPill who="owner" items={index.owner} />
      </main>
      <SiteFooter />
      <ChatHelper />
      <div className="nx-mark" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO_WORDMARK_WHITE} alt="" />
      </div>
    </div>
  );
}
