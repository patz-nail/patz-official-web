"use client";

import Movie from "./Movie";
import { Glow } from "./kit";

// For owners: the two that save the most time. The full list is in Every.tsx.
const BIG = [
  { v: "propose", t: "다른 시간 제안", b: "요청받은 시간이 어려우면 가능한 시간을 골라 보내세요. 손님이 앱에서 확인하고 답합니다.", alt: "달력에서 다른 시간을 골라 손님에게 제안하는 화면" },
  { v: "visit", t: "손님 메모", b: "시술하면서 알게 된 점을 적어 두면 다음 예약 때 다시 볼 수 있습니다.", alt: "예약 상세에서 손님 메모를 남기는 화면" },
];
export function FeatR() {
  return (
    <section id="feat-owner" className="r-feat">
      <Glow text={"시간 조율과\n손님 관리"} />
      <div className="r-big">{BIG.map((x) => <article key={x.v}><h3>{x.t}</h3><p>{x.b}</p><Movie name={x.v} alt={x.alt} /></article>)}</div>
    </section>
  );
}
