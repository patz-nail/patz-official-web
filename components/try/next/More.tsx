"use client";

import { useEffect, useRef, useState } from "react";
import Motion, { SOURCES, Source, type Drawing } from "./Motion";
import Movie from "./Movie";
import { CHAT, VERSUS, type Side } from "./content";
import { css, useScrub, useSeen, useStops } from "./kit";

// Sections shared by Q–T. They take the page's own colours, so each side keeps its ground.

// A back-and-forth chat folds into one booking card as you scroll.
export function Fold({ who }: { who: Side }) {
  const ref = useScrub();
  const g = who === "guest";
  return (
    <section ref={ref} className="mf">
      <div className="mf-pin">
        <h2>
          <span>{g ? "예약 한 번에 오가던 대화가" : "손님마다 반복하던 대화가"}</span>
          <span>{g ? "요청 한 장으로 끝나요" : "요청 한 장으로 들어와요"}</span>
        </h2>
        <div className="mf-stage">
          <ul aria-label="DM으로 예약할 때의 대화 예시">
            {CHAT[who].map(([me, t], i) => <li key={t} data-me={me || undefined} style={css({ "--i": i })}>{t}</li>)}
          </ul>
          {!g && <i className="mf-to" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" /></svg></i>}
          <div className="mf-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/nails/n7.jpg" alt="" />
            <b>시럽 그라데이션</b>
            <span>1시간 30분</span>
            <ol><li>토요일 오후 2:00</li><li>토요일 오후 5:00</li><li>일요일 오후 1:00</li></ol>
            <strong>{g ? "예약 요청 보내기" : "토요일 오후 5:00으로 승인"}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

// One sentence rewrites itself as you scroll. The hand beside it is another hand each time,
// with the nails the sentence asks for, and the days and the neighbourhood fill in.
const ASKS = [
  { img: "syrup", c: "시럽", s: "라운드", w: "이번 주말", p: "마포", days: [5, 6], at: [27, 38] },
  { img: "chrome", c: "크롬", s: "아몬드", w: "퇴근하고", p: "강남", days: [0, 1, 2, 3, 4], at: [74, 73] },
  { img: "cherry", c: "체리", s: "스퀘어", w: "내일 낮", p: "용산", days: [2], at: [47, 43] },
  { img: "plum", c: "자두", s: "아몬드", w: "다음 주", p: "서초", days: [0, 1, 2, 3, 4, 5, 6], at: [57, 80] },
];
export function Ask() {
  const { ref, on, go } = useStops(ASKS.length);
  const x = ASKS[on];
  const word = (k: "c" | "s" | "w" | "p") => <em key={x[k]}>{x[k]}</em>;
  return (
    <section ref={ref} id="ask" className="mk">
      <div className="mk-pin">
        <div>
          <h2 className="sr-only">{ASKS.map((a) => `${a.c} 컬러에 ${a.s} 모양으로 ${a.w} ${a.p}에서`).join(", ")} 받고 싶어요</h2>
          <p aria-hidden="true">
            <span>{word("c")} 컬러에</span>
            <span>{word("s")} 모양으로</span>
            <span>{word("w")} {word("p")}에서</span>
            <span>받고 싶어요</span>
          </p>
          <small>머릿속에 있는 그대로 고르면, 그게 곧 예약 요청이에요.</small>
          <div className="mk-dots" role="group" aria-label="다른 예시 보기">{ASKS.map((a, i) => <button key={i} type="button" aria-label={`${a.c} ${a.s}`} aria-current={i === on || undefined} onClick={() => go(i)} />)}</div>
        </div>
        <div className="mk-hand" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {ASKS.map((a, i) => <img key={a.img} src={`/3d/hand-${a.img}.webp`} alt="" loading="lazy" data-at={i === on ? "on" : i < on ? "past" : "next"} />)}
        </div>
        <div className="mk-card" aria-hidden="true">
          <div className="mk-when"><b key={x.w}>{x.w}</b><ul>{[..."월화수목금토일"].map((d, i) => <li key={d} data-on={x.days.includes(i) || undefined} style={css({ "--i": i })}>{d}</li>)}</ul></div>
          <div className="mk-map">
            {/* the river bends through the city, so each neighbourhood sits on its own side */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M-5 45 C18 52 28 62 44 62 S66 44 80 50 S98 60 106 52" /></svg>
            <i style={css({ left: `${x.at[0]}%`, top: `${x.at[1]}%` })} /><b key={x.p}>{x.p}</b>
          </div>
        </div>
      </div>
    </section>
  );
}

// One booking travels down a single line, from request to payout. The line lights up as far as it has come.
const COURSE = "M 600 0 C 600 240 960 260 960 560 S 240 880 240 1200 S 960 1520 960 1840 S 600 2160 600 2220";
const STAGE = ["요청 도착", "승인 완료", "달력에 저장", "방문 완료", "정산 예정"];
const FLOW: { v: Drawing; t: string; b: string }[] = [
  { v: "request", t: "되는 시간만 고르세요", b: "디자인과 희망 시간이 함께 와요. 하나만 골라 승인하면 손님에게 알림이 가요." },
  { v: "month", t: "달력은 저절로 채워져요", b: "승인한 예약이 바로 들어가고, 그 시간은 다른 손님에게 보이지 않아요." },
  { v: "prep", t: "준비할 것만 확인하세요", b: "고른 상품과 추가 옵션, 손님 메모가 예약 하나에 모여 있어요." },
  { v: "payout", t: "정산도 알아서 끝나요", b: "주마다나 달마다, 정한 주기에 맞춰 들어와요. 매출은 따로 적지 않아도 정리돼요." },
];
export function Stream() {
  const line = useRef<SVGPathElement>(null);
  const tag = useRef<HTMLParagraphElement>(null);
  const ref = useScrub((p) => {
    const el = line.current, t = tag.current;
    if (!el || !t) return;
    const to = Math.min(0.93, Math.max(0.05, p));
    const q = el.getPointAtLength(el.getTotalLength() * to);
    t.style.left = `${q.x / 12}%`;
    t.style.top = `${q.y / 26}%`;
    t.parentElement!.style.setProperty("--y", `${q.y / 26}%`);
    const s = t.lastElementChild!, w = STAGE[Math.min(4, Math.floor((to / 0.93) * 4.6))];
    if (s.textContent !== w) s.textContent = w;
  });
  return (
    <section ref={ref} id="flow" className="ms">
      <h2>승인만 하세요,<br />나머지는 파츠가 정리해요</h2>
      <div className="ms-run">
        <div className="ms-line" aria-hidden="true">
          {[0, 1].map((i) => <svg key={i} viewBox="0 0 1200 2600" preserveAspectRatio="none"><path ref={i ? line : undefined} d={COURSE} /></svg>)}
          <p ref={tag}><b>김서연 님</b><span>{STAGE[0]}</span></p>
        </div>
        <ol>{FLOW.map((f) => <li key={f.v}><Motion name={f.v} /><div><h3>{f.t}</h3><p>{f.b}</p></div></li>)}</ol>
      </div>
    </section>
  );
}

// Bookings lie scattered like stars and are drawn into one day's list.
const FROM: [number, number][] = [[-37, -29], [33, -31], [-34, 24], [36, 3], [-17, 37], [28, 33]]; // SOURCES order
const DAY: [string, number][] = [["오전 11:00", 0], ["오후 12:30", 1], ["오후 2:00", 2], ["오후 3:30", 3], ["오후 5:00", 4], ["오후 6:30", 5]];
const DUST = Array.from({ length: 90 }, (_, i) => {
  const a = i * 2.39996, r = 12 + ((i * 37) % 47);
  return { x: +(Math.cos(a) * r).toFixed(2), y: +(Math.sin(a) * r * 0.85).toFixed(2), s: i % 9 === 0 ? 30 : 5 + ((i * 7) % 12), i };
}).filter((d) => d.x > -18 || Math.abs(d.y) > 13); // none over the heading
const GAINS = [
  { k: "chat", t: "경로만 고르면 끝", b: "전화나 DM 예약도 바로 넣어요" },
  { k: "calendar", t: "시간이 겹치지 않아요", b: "찬 시간은 손님에게 안 보여요" },
  { k: "people", t: "담당자별로 나눠 봐요", b: "누구 예약인지 바로 알아요" },
];
export function Gather() {
  const ref = useScrub();
  return (
    <section ref={ref} id="gather" className="mg">
      <div className="mg-pin">
        <h2><span>흩어진 예약을</span><span>한곳에 모아요</span></h2>
        <div className="mg-sky" aria-hidden="true">
          {DUST.map((d) => <i key={d.i} data-big={d.i % 9 === 0 || undefined} style={css({ "--x": d.x, "--y": d.y, "--s": `${d.s}px`, "--i": d.i })} />)}
          {FROM.map(([x, y], i) => <b key={i} style={css({ "--x": x, "--y": y, "--i": i })}><Source i={i} /></b>)}
        </div>
        <div className="mg-phone" role="img" aria-label="네이버, 전화, 카카오톡, 인스타 DM, 수첩, 지인 소개로 받은 예약이 한 화면에 시간순으로 모인 그림">
          <p>토요일<span>예약 6건</span></p>
          <ol>{DAY.map(([t, k], i) => <li key={t} style={css({ "--i": i })}><Source i={k} /><span><b>{t}</b>{SOURCES[k].k}</span></li>)}</ol>
        </div>
        <ul>{GAINS.map((x) => (
          <li key={x.k}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/3d/${x.k}.webp`} alt="" loading="lazy" /><b>{x.t}</b><span>{x.b}</span>
          </li>
        ))}</ul>
      </div>
    </section>
  );
}

// Row by row, the old way is crossed out.
export function Versus({ who }: { who: Side }) {
  const ref = useSeen<HTMLElement>(0.35);
  return (
    <section ref={ref} id={`versus-${who}`} className="mv">
      <h2>{who === "guest" ? "같은 네일을 예약해도 이만큼 달라요" : "같은 하루도 이만큼 가벼워져요"}</h2>
      <table>
        <thead><tr><td /><th scope="col">지금까지</th><th scope="col">파츠에서</th></tr></thead>
        <tbody>{VERSUS[who].map((v, i) => <tr key={v.k} style={css({ "--i": i })}><th scope="row">{v.k}</th><td><span>{v.old}</span></td><td>{v.now}</td></tr>)}</tbody>
      </table>
    </section>
  );
}

// What a guest knows before walking in: two real screens. The full list is in Every.tsx.
export function Know() {
  return (
    <section id="know" className="mn">
      <h2>가기 전에<br />다 알고 가요</h2>
      <div className="mn-grid">
        <article>
          <h3>샵마다 무엇을 하는지</h3><p>올려 둔 상품과 걸리는 시간, 리뷰를 보고 골라요.</p>
          <Movie name="shop" alt="상품과 걸리는 시간, 디자인이 모여 있는 샵 화면" />
        </article>
        <article>
          <Movie name="chat" alt="샵과 사진을 주고받으며 색을 맞추는 채팅 화면" />
          <h3>내가 원하는 대로 되는지</h3><p>색이나 모양은 앱 채팅으로 샵에 바로 물어봐요.</p>
        </article>
      </div>
    </section>
  );
}

// Three kinds of shop; opening one shows how PATZ fits it.
const FIT: { k: string; t: string; b: string; v: Drawing }[] = [
  { k: "혼자 하는 샵", t: "시술 중에는 손이 하나도 없으니까", b: "들어온 요청은 모아 두고, 손님 한 분이 끝난 뒤에 몰아서 승인하세요. 요청마다 답해야 할 시간이 함께 보여서 놓치지 않아요.", v: "queue" },
  { k: "담당자가 여럿인 샵", t: "누구 예약인지 헷갈리면 안 되니까", b: "담당자별로 일정을 나눠 보고, 손님도 원하는 담당자를 골라 요청해요.", v: "team" },
  { k: "DM 예약이 많은 샵", t: "DM 손님도 놓칠 수 없으니까", b: "DM으로 받은 예약도 같은 달력에 넣을 수 있어서, 파츠 예약과 겹치지 않아요.", v: "dm" },
];
export function Fit() {
  const [on, setOn] = useState(0);
  const f = FIT[on];
  return (
    <section id="fit" className="mi">
      <h2>우리 샵에도 맞을까요?</h2>
      <div className="mi-tabs" role="group" aria-label="샵 종류">{FIT.map((x, i) => <button key={x.k} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{x.k}</button>)}</div>
      <div className="mi-body" aria-live="polite">
        <div key={f.k}><h3>{f.t}</h3><p>{f.b}</p></div>
        <Motion key={f.v} name={f.v} />
      </div>
    </section>
  );
}

// The page is one sky: its colour follows whichever [data-bg] block crosses the middle.
export function Sky() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".nx");
    if (!page) return;
    const all = [...page.querySelectorAll<HTMLElement>("[data-bg]")];
    const on = () => {
      const mid = window.innerHeight * 0.6;
      const hit = all.find((e) => { const r = e.getBoundingClientRect(); return r.height > 0 && r.top <= mid && r.bottom > mid; });
      if (hit) page.dataset.sky = hit.dataset.bg;
    };
    on();
    const mo = new MutationObserver(on);
    mo.observe(document.documentElement, { attributeFilter: ["data-who"] });
    window.addEventListener("scroll", on, { passive: true });
    return () => { mo.disconnect(); window.removeEventListener("scroll", on); };
  }, []);
  return null;
}
