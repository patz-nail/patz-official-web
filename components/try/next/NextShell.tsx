import type { CSSProperties, ReactNode } from "react";
import SiteFooter from "@/components/site/SiteFooter";
import Gate from "@/components/who/Gate";
import Apply from "@/components/who/Apply";
import { LOGO_WORDMARK_WHITE } from "@/lib/constants";
import { Team } from "./Every";
import Faq from "./Faq";
import { IndexPill, Nav } from "./kit";
import { Sky } from "./More";
import "./base.css";
import "./next.css";
import "./more.css";

// Frame for Q–T: splash, question, then one side's page. Each candidate brings its own
// menu, sections and ending; the facts (FAQ, application, business info) stay shared.
type Props = {
  id: "q" | "r" | "s" | "t";
  theme: { bg: string; fg: string; ac: string };
  splash: ReactNode;
  after: number;
  faq: "split" | "tabs" | "cards";
  guest: ReactNode;
  owner: ReactNode;
  end: { guest: ReactNode; owner: ReactNode };
  index?: { guest: [string, string][]; owner: [string, string][] };
  children?: ReactNode;
};

const INDEX: NonNullable<Props["index"]> = {
  guest: [["top", "처음"], ["guest", "이용 방법"], ["ask", "예약 요청"], ["faq", "질문"]],
  owner: [["partner", "처음"], ["feat", "기능"], ["gather", "예약 모으기"], ["fit", "우리 샵에 맞을까"], ["join", "입점 방법"], ["faq-owner", "질문"]],
};

export default function NextShell({ id, theme, splash, after, faq, guest, owner, end, index = INDEX, children }: Props) {
  const v = { "--b0": theme.bg, "--f0": theme.fg, "--ac": theme.ac } as CSSProperties;
  return (
    <div className={`rs nx nx-${id}`} style={v}>
      <Gate bg={theme.bg} fg={theme.fg} after={after} />
      <div className={`spl spl-${id}`} aria-hidden="true">{splash}</div>
      <Nav />
      <main>
        <div data-for="guest">{guest}</div>
        <div data-for="owner">
          {owner}
          <div data-bg="night"><Apply /></div>
        </div>
        <div data-for="guest" data-bg="day"><Faq look={faq} who="guest" /></div>
        <div data-for="owner" data-bg="night"><Faq look={faq} who="owner" /></div>
        <div data-for="guest" data-bg="day"><Team who="guest" /></div>
        <div data-for="owner" data-bg="night"><Team who="owner" /></div>
        <div data-for="guest" data-bg={id === "s" ? "night" : "day"}>{end.guest}</div>
        <div data-for="owner" data-bg="night">{end.owner}</div>
        <Sky />
        <IndexPill who="guest" items={index.guest} />
        <IndexPill who="owner" items={index.owner} />
        {children}
      </main>
      <SiteFooter />
      <div className="nx-mark" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO_WORDMARK_WHITE} alt="" />
      </div>
    </div>
  );
}
