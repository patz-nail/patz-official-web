"use client";

import { useEffect, useRef, useState } from "react";
import { SOURCES, Source } from "./Motion";
import { CHAT, TALK, VERSUS, type Side } from "./content";
import { LOGO_MARK, LOGO_WORDMARK } from "@/lib/constants";
import { css, useScrub, useSeen, useStops } from "./kit";

// Sections shared by Q–T. They take the page's own colours, so each side keeps its ground.

// A back-and-forth chat folds into one booking card as you scroll.
export function Fold() {
  const ref = useScrub();
  return (
    <section ref={ref} id="fold" className="mf">
      <div className="mf-pin">
        <h2><span>여러 번 주고받던 메시지를</span><span><em>예약 요청 한 번</em>으로</span></h2>
        <div className="mf-stage">
          <ul aria-label="DM으로 예약할 때의 대화 예시">
            {CHAT.map(([me, t], i) => <li key={t} data-me={me || undefined} style={css({ "--i": i })}>{t}</li>)}
          </ul>
          <div className="mf-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/nails/n7.jpg" alt="" />
            <b>시럽 그라데이션</b>
            <span>1시간 30분</span>
            <ol><li>토요일 오후 2:00</li><li>토요일 오후 5:00</li><li>일요일 오후 1:00</li></ol>
            <strong>예약 요청 보내기</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

// The owner's version: the words that matter lift out of the chat, one by one, and land in the request.
// Line i of the chat fills blank i of the card.
export function Sort() {
  const st = useRef<HTMLDivElement>(null);
  const ref = useScrub((at) => {
    const el = st.current;
    if (!el) return;
    const p = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : at;
    const all = (q: string) => [...el.querySelectorAll<HTMLElement>(q)];
    const from = all("[data-from]"), to = all("[data-to]"), fly = all(".so-fly");
    const o = el.getBoundingClientRect(), A = from.map((e) => e.getBoundingClientRect()), B = to.map((e) => e.getBoundingClientRect());
    fly.forEach((f, i) => {
      const t = Math.min(1, Math.max(0, (p - 0.08 - i * 0.125) / 0.15)), e = t * t * (3 - 2 * t);
      const x = A[i].left + (B[i].left - A[i].left) * e - o.left, y = A[i].top + (B[i].top - A[i].top) * e - o.top - Math.sin(e * Math.PI) * 26;
      const k = i ? 1 : 1 + (B[0].width / A[0].width - 1) * e; // the photo grows into its frame
      f.style.transform = `translate(${x}px, ${y}px) scale(${k})`;
      f.toggleAttribute("data-on", t > 0 && t < 1);
      from[i].toggleAttribute("data-gone", t > 0);
      to[i].toggleAttribute("data-in", t >= 1);
    });
    el.toggleAttribute("data-done", p > 0.9);
  });
  // eslint-disable-next-line @next/next/no-img-element
  const photo = <img src="/nails/n7.jpg" alt="" />;
  return (
    <section ref={ref} id="sort" className="so">
      <div className="so-pin">
        <h2>손님마다 반복하던 문의를<br /><em>예약 요청 한 건</em>으로</h2>
        <div ref={st} className="so-stage" role="img" aria-label="손님과 주고받은 대화에서 디자인, 걸리는 시간, 희망 시간, 요청 사항이 예약 요청 한 건으로 정리되는 그림">
          <ul>{TALK.map((m, i) => (
            <li key={m.k} data-me={m.me || undefined}>{i === 0 && <span data-from="">{photo}</span>}<p>{m.a}{i ? <span data-from="">{m.k}</span> : m.k}{m.b}</p></li>
          ))}</ul>
          <div className="so-card">
            <p>새 예약 요청</p>
            <div className="so-art"><span data-to="">{photo}</span><b>시럽 그라데이션</b><small data-to="">1시간 30분</small></div>
            <h3>희망 시간</h3>
            <ol>{["토요일 오후 2:00", "토요일 오후 5:00", "일요일 오후 1:00"].map((x) => <li key={x}><span data-to="">{x}</span></li>)}</ol>
            <h3>요청 사항</h3>
            <div className="so-memo"><span data-to="">왼손 약지만 짧게</span></div>
            <strong>토요일 오후 5:00으로 승인</strong>
          </div>
          {TALK.map((m, i) => <span key={m.k} className="so-fly">{i ? m.k : photo}</span>)}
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
          <small>원하는 디자인과 지역을 고르고, 가능한 시간으로 예약을 요청하세요.</small>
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

// Bookings lie scattered like stars and are drawn into one day's list.
const FROM: [number, number][] = [[-37, -29], [33, -31], [-34, 24], [36, 3], [-17, 37], [28, 33]]; // SOURCES order
const DAY: [string, number][] = [["오전 11:00", 0], ["오후 12:30", 1], ["오후 2:00", 2], ["오후 3:30", 3], ["오후 5:00", 4], ["오후 6:30", 5]];
const DUST = Array.from({ length: 90 }, (_, i) => {
  const a = i * 2.39996, r = 12 + ((i * 37) % 47);
  return { x: +(Math.cos(a) * r).toFixed(2), y: +(Math.sin(a) * r * 0.85).toFixed(2), s: i % 9 === 0 ? 30 : 5 + ((i * 7) % 12), i };
}).filter((d) => d.x > -18 || Math.abs(d.y) > 13); // none over the heading
const GAINS = [
  { k: "chat", t: "외부 예약 등록", b: "전화나 DM 예약도 함께 관리" },
  { k: "calendar", t: "중복 예약 방지", b: "예약된 시간은 선택 불가" },
  { k: "people", t: "담당자별 일정", b: "담당자마다 예약 구분" },
];
export function Gather() {
  const ref = useScrub();
  return (
    <section ref={ref} id="gather" className="mg">
      <div className="mg-pin">
        <h2><span>흩어진 예약을</span><span><em>한곳에</em> 모아요</span></h2>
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

// Row by row, the old way is crossed out and the part that matters is marked.
const Hit = ({ t, hit }: { t: string; hit: string }) => { const [a, b] = t.split(hit); return <>{a}<mark>{hit}</mark>{b}</>; };
export function Versus({ who }: { who: Side }) {
  const ref = useSeen<HTMLElement>(0.35);
  return (
    <section ref={ref} id={`versus-${who}`} className="mv">
      <h2>{who === "guest" ? "파츠로 예약하면 달라지는 점" : "파츠를 쓰면 달라지는 점"}</h2>
      <table>
        <thead><tr><td /><th scope="col">기존</th><th scope="col">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_MARK} alt="" /><img src={LOGO_WORDMARK} alt="파츠" />
        </th></tr></thead>
        <tbody>{VERSUS[who].map((v, i) => <tr key={v.k} style={css({ "--i": i })}><th scope="row">{v.k}</th><td><span>{v.old}</span></td><td><Hit t={v.now} hit={v.hit} /></td></tr>)}</tbody>
      </table>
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
