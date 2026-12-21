"use client";

import Movie from "./Movie";
import { Glow } from "./kit";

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
