"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { REVIEWS } from "@/lib/reviews";
import Motion, { Source, type Drawing } from "./Motion";
import Movie from "./Movie";
import Rail from "./Rail";
import type { Side } from "./content";

// What the app does today, grouped by the job it helps with.
// Only list what already works in the app.
type Group = { img: string; k: string; list: [string, string][]; more?: string[] };
const GUEST: Group[] = [
  { img: "search", k: "디자인 찾기", list: [["취향 추천", "좋아하는 디자인을 고르면 비슷한 네일을 추천해요"], ["탐색과 필터", "종류, 스타일, 지역으로 찾을 수 있어요"], ["찜", "마음에 드는 디자인을 저장해 두세요"]] },
  { img: "pin", k: "샵 찾기", list: [["내 주변 지도", "가까운 샵을 지도에서 볼 수 있어요"], ["샵 정보와 리뷰", "가격과 걸리는 시간을 확인하세요"], ["샵 팔로우", "새 디자인이 올라오면 알림이 와요"]] },
  { img: "calendar", k: "예약하기", list: [["희망 시간 선택", "3개까지 보내면 샵이 하나를 승인해요"], ["담당자 선택", "원하는 담당자를 고를 수 있어요"], ["사진으로 요청", "다른 샵 디자인도 사진으로 문의하세요"], ["빈자리 알림", "신청한 날짜에 자리가 나면 알려 드려요"]] },
  { img: "bell", k: "예약 관리", list: [["샵과 채팅", "색이나 모양을 샵에 물어보세요"], ["방문 전날 알림", "예약 하루 전에 알려 드려요"], ["예약 내역", "예약 시간과 오시는 길을 볼 수 있어요"]] },
];
const OWNER: Group[] = [
  { img: "open", k: "예약 받기", list: [["예약 요청함", "디자인과 희망 시간을 함께 확인합니다"], ["다른 시간 제안", "가능한 시간을 골라 손님에게 보냅니다"], ["새 요청 문자 알림", "요청이 들어오면 문자로 알려 드립니다"]], more: ["답변 기한 설정", "거절 사유 전달", "알림 받을 번호 변경", "담당 예약만 알림 받기", "당일 예약 설정", "취소 시 빈자리 알림 자동 발송", "네이버 예약 자동 연동"] },
  { img: "calendar", k: "일정 관리", list: [["통합 일정", "전화, 카톡, DM 예약도 등록할 수 있습니다"], ["담당자별 일정", "담당자마다 예약을 나눠서 봅니다"], ["휴무와 쉬는 시간", "막아 둔 시간은 손님이 선택할 수 없습니다"]], more: ["월별 일정", "오늘 일정", "예약 경로 표시", "예약 시간 변경", "담당자 변경", "요일별 영업시간", "정기 휴무와 임시 휴무"] },
  { img: "chat", k: "손님 응대", list: [["예약 채팅", "사진을 주고받으며 디자인을 상의합니다"], ["손님 메모", "다음 예약 때 지난 메모를 볼 수 있습니다"], ["방문 횟수", "첫 방문인지, 몇 번째 방문인지 표시됩니다"]], more: ["방문 완료 표시", "지각 시 대기 시간 안내", "카카오톡 알림톡"] },
  { img: "shop", k: "샵과 상품", list: [["상품 등록", "가격과 시간, 추가 옵션을 설정합니다"], ["탐색 탭 노출", "등록한 디자인이 손님의 탐색 탭에 나옵니다"], ["사진 예약 요청", "손님이 보낸 사진을 보고 금액을 정합니다"]], more: ["개수별 가격", "시간대별 추가 금액", "판매 중지와 보관", "상품 임시 저장", "이달의 아트 상품", "샵 소개와 대표 사진", "샵 링크 공유"] },
  { img: "people", k: "직원 관리", list: [["샵 코드 초대", "코드를 받은 담당자가 앱에서 가입합니다"], ["담당자별 권한", "매출과 손님 연락처를 볼 사람을 정합니다"], ["담당자별 가격", "같은 디자인도 담당자마다 다르게 정합니다"]], more: ["가입 신청 확인", "담당 상품 설정", "내 예약 일시 중지", "원장 권한 이전"] },
  { img: "sales", k: "매출과 정산", list: [["매출 조회", "월별, 상품별 매출을 확인합니다"], ["요일별 예약", "예약이 많은 요일을 확인합니다"], ["정산 주기 선택", "주 단위와 월 단위 중에서 고릅니다"]], more: ["내 매출 보기", "외부 예약 금액 포함", "정산 계좌 관리"] },
  { img: "form", k: "원장님 커뮤니티", list: [["질문", "운영하면서 궁금한 점을 다른 원장님에게 묻습니다"], ["아트 공유", "작업한 디자인을 사진으로 올립니다"], ["재료와 장비", "써 본 재료와 장비 이야기를 나눕니다"]], more: ["운영 이야기", "사진 글과 댓글"] },
];

// The features go from the loudest to the quietest: two on real screens, then (for owners) how each kind of shop
// uses them and what connects to other apps, and last every feature as a list that opens.
export function Every({ who }: { who: Side }) {
  if (who === "owner") return (
    <section id="all-owner" className="ev">
      <h2>원장님을 위한 주요 기능</h2>
      <h3>시간 조율과 손님 관리</h3>
      <Big list={BIG.owner} />
      <h3>샵 유형별 활용 방법</h3>
      <Fit />
      <h3>카카오톡, 네이버 연동</h3>
      <Rail className="ev-link" n={2} label="카카오톡, 네이버 연동"><Talk /><Naver /></Rail>
      <h3>전체 기능</h3>
      <List groups={OWNER} />
    </section>
  );
  return (
    <section id="all-guest" className="ev">
      <h2>파츠 앱 주요 기능</h2>
      <h3>예약 전에 써 보세요</h3>
      <Big list={BIG.guest}><Vacancy /></Big>
      <h3>전체 기능</h3>
      <List groups={GUEST} />
    </section>
  );
}

type Clip = { v: string; t: string; b: string; alt: string };
const Big = ({ list, children }: { list: Clip[]; children?: ReactNode }) => (
  <Rail className="ev-big" n={list.length + (children ? 1 : 0)} label="주요 기능">{list.map((x) => <article key={x.v}><div><h4>{x.t}</h4><p>{x.b}</p></div><Movie name={x.v} alt={x.alt} /></article>)}{children}</Rail>
);
const List = ({ groups }: { groups: Group[] }) => (
  <div className="ev-list">{groups.map((g) => (
    <details key={g.k}>
      <summary>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/3d/${g.img}.webp`} alt="" loading="lazy" /><b>{g.k}</b><span>{g.list.map((x) => x[0]).join(", ")}</span>
      </summary>
      <div>
        <dl>{g.list.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
        {g.more && <><h4>함께 쓰는 기능</h4><ul>{g.more.map((t) => <li key={t}>{t}</li>)}</ul></>}
      </div>
    </details>
  ))}</div>
);

const BIG: Record<Side, Clip[]> = {
  guest: [
    { v: "shop", t: "샵 정보와 리뷰", b: "샵에서 하는 디자인과 걸리는 시간, 리뷰를 볼 수 있어요.", alt: "상품과 걸리는 시간, 디자인이 모여 있는 샵 화면" },
    { v: "chat", t: "샵과 채팅", b: "색이나 모양이 궁금하면 채팅으로 샵에 물어보세요.", alt: "샵과 사진을 주고받으며 색을 맞추는 채팅 화면" },
  ],
  owner: [
    { v: "propose", t: "다른 시간 제안", b: "요청받은 시간이 어려우면 가능한 시간을 골라 보내세요. 손님이 앱에서 확인하고 답합니다.", alt: "일정에서 다른 시간을 골라 손님에게 제안하는 화면" },
    { v: "visit", t: "손님 메모", b: "시술하면서 알게 된 점을 적어 두면 다음 예약 때 다시 볼 수 있습니다.", alt: "예약 상세에서 손님 메모를 남기는 화면" },
  ],
};

// A full day, one cancellation, and the two messages it sends. Drawn, because there is no recording of it yet.
const FULL = ["오후 1:00", "오후 3:30", "오후 5:00"];
const Vacancy = () => (
  <article className="ev-vac">
    <div>
      <h4>빈자리 알림</h4>
      <p>원하는 날 예약이 꽉 찼다면 샵과 날짜를 골라 알림을 신청하세요. 취소된 자리가 나면 앱과 카카오톡으로 알려 드려요.</p>
    </div>
    <div role="img" aria-label="예약이 꽉 찬 토요일에 오후 3시 30분 자리가 나서 앱 알림과 카카오톡이 함께 온 그림">
      <ul>{FULL.map((t, i) => <li key={t} data-free={i === 1 || undefined}>{t}<b>{i === 1 ? "빈자리" : "마감"}</b></li>)}</ul>
      <div className="ev-ping"><i /><p><b>파츠 앱 알림</b>토요일 오후 3:30에 자리가 났어요</p></div>
      <div className="ev-ping"><Source i={2} /><p><b>카카오톡</b>파츠네일 연남점에 자리가 났어요</p></div>
    </div>
  </article>
);

// Three kinds of shop; opening one shows how PATZ fits it.
const FIT: { k: string; t: string; b: string; v: Drawing }[] = [
  { k: "1인 샵", t: "시술 중에는 손이 하나도 없으니까", b: "시술을 마친 뒤에 들어온 요청을 한 번에 승인할 수 있습니다. 요청마다 언제까지 답해야 하는지 표시됩니다.", v: "queue" },
  { k: "담당자가 여럿인 샵", t: "누구 예약인지 헷갈리면 안 되니까", b: "담당자별로 일정을 볼 수 있습니다. 손님도 원하는 담당자를 골라 예약을 요청합니다.", v: "team" },
  { k: "DM 예약이 많은 샵", t: "DM 손님도 놓칠 수 없으니까", b: "DM으로 받은 예약을 일정에 등록해 두면 파츠 예약과 시간이 겹치지 않습니다.", v: "dm" },
];
function Fit() {
  const [on, setOn] = useState(0);
  const f = FIT[on];
  return (
    <div className="mi">
      <div className="mi-tabs" role="group" aria-label="샵 종류">{FIT.map((x, i) => <button key={x.k} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{x.k}</button>)}</div>
      <div className="mi-body" aria-live="polite">
        <div key={f.k}><h4>{f.t}</h4><p>{f.b}</p></div>
        <Motion key={f.v} name={f.v} />
      </div>
    </div>
  );
}

// Naver bookings land in the shop's schedule and close that time for guests.
const DAY: [string, string, number | null][] = [["오전 11:00", "파츠 예약", null], ["오후 1:00", "네이버 예약", 0], ["오후 3:30", "인스타 DM", 3], ["오후 5:00", "네이버 예약", 0]];
const OPEN: [string, boolean][] = [["오전 11:00", false], ["오후 12:00", true], ["오후 1:00", false], ["오후 2:30", true], ["오후 3:30", false], ["오후 5:00", false]];
function Naver() {
  return (
    <article className="ev-naver">
      <div>
        <h4>네이버 예약 자동 연동</h4>
        <p>네이버에서 받은 예약이 파츠 일정에 자동으로 등록됩니다. 예약된 시간은 파츠에서도 선택할 수 없어 예약이 겹치지 않습니다.</p>
      </div>
      <div className="ev-sync" role="img" aria-label="네이버 예약이 원장님 일정에 들어오고, 그 시간은 손님 화면에서 고를 수 없게 되는 그림">
        <div><b>원장님 일정</b><ul>{DAY.map(([t, k, n]) => <li key={t} data-n={n === 0 || undefined}><span>{t}</span>{n === null ? <i /> : <Source i={n} />}{k}</li>)}</ul></div>
        <div><b>손님 화면</b><ul>{OPEN.map(([t, ok]) => <li key={t} data-off={!ok || undefined}>{t}</li>)}</ul></div>
      </div>
    </article>
  );
}

const SENDS = ["예약이 확정됐을 때", "방문 하루 전", "예약 시간이 바뀌었을 때"];
function Talk() {
  return (
    <article className="ev-talk">
      <div>
        <h4>카카오톡 알림톡 예약 안내</h4>
        <p>예약 안내를 손님의 카카오톡으로 보내 드립니다. 원장님이 안내 문자를 따로 보내지 않으셔도 됩니다.</p>
        <ul>{SENDS.map((s) => <li key={s}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.5" /></svg>{s}</li>)}</ul>
      </div>
      <div className="ev-phone" role="img" aria-label="방문 하루 전에 손님이 받을 알림톡 예시">
        <small>파츠</small>
        <div>
          <b>알림톡 도착</b>
          <strong>내일 예약이 있어요</strong>
          <dl><div><dt>샵</dt><dd>파츠네일 연남점</dd></div><div><dt>시간</dt><dd>토요일 오후 3:30</dd></div><div><dt>디자인</dt><dd>시럽 그라데이션</dd></div></dl>
          <span>예약 보기</span>
        </div>
      </div>
    </article>
  );
}

// Reviews come from lib/reviews.ts.
// The row always drifts: a pause on hover looked broken, because the pointer rests on it while scrolling. It is there twice so the loop has no seam.
// On phones it is a row to swipe that also turns to the next card by itself, except while a finger is on it and just after.
export function Voices() {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const phone = matchMedia("(max-width: 820px) and (prefers-reduced-motion: no-preference)");
    let seen = false;
    let held = false;
    let rest = 0; // no turning before this time
    const next = () => {
      if (!phone.matches || !seen || held || Date.now() < rest) return;
      const [a, b] = el.querySelectorAll("ul");
      const [one, two] = a.querySelectorAll("li");
      const set = b.offsetLeft - a.offsetLeft;
      const card = two.offsetLeft - one.offsetLeft;
      // in the second copy: step back to the same card in the first, which looks the same
      if (el.scrollLeft > set - 4) el.scrollTo({ left: el.scrollLeft - set, behavior: "instant" });
      const to = (Math.round(el.scrollLeft / card) + 1) * card;
      requestAnimationFrame(() => el.scrollTo({ left: to, behavior: "smooth" }));
    };
    const hold = () => { held = true; };
    const free = () => { held = false; rest = Date.now() + 4000; };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.5 });
    io.observe(el);
    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("touchend", free);
    el.addEventListener("touchcancel", free);
    const timer = setInterval(next, 3500);
    return () => {
      clearInterval(timer);
      io.disconnect();
      el.removeEventListener("touchstart", hold);
      el.removeEventListener("touchend", free);
      el.removeEventListener("touchcancel", free);
    };
  }, []);
  return (
    <section id="voice-owner" className="vo">
      <h2>원장님 후기</h2>
      <div ref={row} className="vo-row">{[0, 1].map((n) => (
        <ul key={n} aria-hidden={n === 1 || undefined}>{REVIEWS.map((r) => (
          <li key={r.head}>
            <div className="vo-stars" role="img" aria-label={`별 5개 중 ${r.stars}개`}>{[1, 2, 3, 4, 5].map((i) => <svg key={i} viewBox="0 0 24 24" data-off={i > r.stars || undefined}><path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4L2.8 9.3l6.4-.8z" /></svg>)}</div>
            <h3>{r.head}</h3>
            <p>{r.body}</p>
            <b>{r.who}</b>
          </li>
        ))}</ul>
      ))}</div>
    </section>
  );
}
