"use client";

import Movie from "./Movie";
import { SCREENS, STEPS, type Side } from "./content";
import { AppIcon, Cta, Glow, Screen, css, useScrub, useSeen } from "./kit";

// R 화면: the product itself is the hero, its screens standing side by side.
export function HeroR({ who }: { who: Side }) {
  const ref = useScrub();
  return (
    <section ref={ref} id={who === "guest" ? "top" : "partner"} data-tone="light" className="r-hero">
      <div>
        <Glow as="h1" text={who === "guest" ? "네일 고르고 예약하기,\n앱 하나로 끝내요" : "예약 받고 정산하기,\n앱 하나로 끝내요"} />
        <p>{who === "guest" ? "취향에 맞는 디자인을 찾고, 그 네일을 하는 샵에 바로 예약을 요청해요." : "디자인과 시간이 정해진 요청을 받고, 누르기만 하면 일정과 매출이 정리돼요."}</p>
        <Cta who={who} />
      </div>
      <ul aria-hidden="true">{SCREENS[who].map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <li key={src} style={css({ "--o": Math.abs(i - (SCREENS[who].length - 1) / 2) })}><img className="ow-clip" src={src} alt="" /></li>
      ))}</ul>
    </section>
  );
}

// Read the line, keep scrolling, and the wide board slides over.
export function SlideR({ who }: { who: Side }) {
  const ref = useScrub();
  return (
    <section ref={ref} id={who === "guest" ? "guest" : "feat"} className="r-slide">
      <div className="r-slide-pin">
        <div className="r-slide-row">
          <div className="r-slide-t">
            <h2>{who === "guest" ? "취향부터 예약까지 쭉 이어져요" : "승인부터 정산까지 쭉 이어져요"}</h2>
            <p>{who === "guest" ? "앱을 옮겨 다니지 않아도 돼요." : "수첩도 계산기도 내려놓으세요."}</p>
          </div>
          <ol className="r-board">
            {STEPS[who].map((s, i) => (
              <li key={s.k} style={css({ "--i": i })}>
                <div><h3>{s.k}</h3><p>{s.t}</p></div>
                <Screen who={who} i={i} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

// A pause in the middle of the page.
export function ShoutR({ text }: { text: string }) {
  return (
    <section className="r-shout">
      <h2><span className="sr-only">{text}</span><span aria-hidden="true">{text.split(" ").map((w, j) => <span key={j}>{[...w].map((c, i) => <i key={i}>{c}</i>)}</span>)}</span></h2>
    </section>
  );
}

// For owners: the two that save the most time. The full list is in Every.tsx.
const BIG = [
  { v: "propose", t: "안 되는 시간엔 다른 시간을 보내요", b: "긴 설명 없이 되는 시간만 골라 제안하면, 손님이 앱에서 답해요.", alt: "달력에서 다른 시간을 골라 손님에게 제안하는 화면" },
  { v: "visit", t: "손님 메모가 예약에 붙어요", b: "시술하며 알게 된 점을 남겨 두면, 다음 예약 때 다시 보여요.", alt: "예약 상세에서 손님 메모를 남기는 화면" },
];
export function FeatR() {
  return (
    <section id="feat-owner" className="r-feat">
      <Glow text={"긴 답장은\n이제 필요 없어요"} />
      <div className="r-big">{BIG.map((x) => <article key={x.v}><h3>{x.t}</h3><p>{x.b}</p><Movie name={x.v} alt={x.alt} /></article>)}</div>
    </section>
  );
}

export function EndR({ who }: { who: Side }) {
  const ref = useSeen<HTMLElement>(0.4);
  return (
    <section ref={ref} className="r-end">
      <AppIcon />
      <h2>{who === "guest" ? "미루던 네일, 파츠로 예약해요" : "원장님 손은 시술에만"}</h2>
      <Cta who={who} />
    </section>
  );
}
