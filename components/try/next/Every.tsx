import Link from "next/link";
import { TEAM } from "@/lib/team";
import { REVIEWS } from "@/lib/reviews";
import { Source } from "./Motion";
import type { Side } from "./content";

// Everything the app does today, grouped by the job it helps with. Nothing moves here: it is for reading.
// Only list what already works in the app. Features on the way go in with a "곧 지원" label (Talk).
type Group = { img: string; k: string; list: [string, string][] };
const ALL: Record<Side, Group[]> = {
  owner: [
    { img: "open", k: "예약 받기", list: [["예약 요청함", "디자인과 희망 시간이 함께 들어와요"], ["다른 시간 제안", "안 되는 날은 되는 시간을 골라 보내요"], ["새 요청 문자 알림", "앱을 안 보고 있어도 바로 알아요"]] },
    { img: "calendar", k: "일정 관리", list: [["달력 하나로 보기", "전화, 카톡, DM 예약도 같이 넣어요"], ["담당자별 일정", "누구 예약인지 나눠서 봐요"], ["휴무와 쉬는 시간", "막아 둔 시간은 손님에게 안 보여요"]] },
    { img: "chat", k: "손님 응대", list: [["예약 채팅", "사진을 주고받으며 디자인을 맞춰요"], ["손님 메모", "다음 예약 때 지난 메모가 다시 보여요"], ["방문 횟수", "첫 방문인지, 몇 번째인지 알려 드려요"]] },
    { img: "shop", k: "샵과 상품", list: [["상품 등록", "가격과 시간, 추가 옵션을 정해 둬요"], ["탐색 탭에 노출", "디자인 사진을 올리면 손님이 찾아봐요"], ["사진으로 받는 요청", "손님 사진을 보고 금액을 정해 승인해요"]] },
    { img: "people", k: "함께 일하기", list: [["샵 코드로 초대", "코드만 보내면 담당자가 들어와요"], ["사람마다 다른 권한", "매출과 손님 연락처를 볼 사람을 정해요"], ["담당자별 가격", "같은 디자인도 담당에 따라 다르게 받아요"]] },
    { img: "sales", k: "매출과 정산", list: [["매출 보기", "달마다, 상품마다 나눠서 봐요"], ["요일별 예약", "어느 요일에 손님이 몰리는지 보여요"], ["정산", "주마다나 달마다, 정한 주기에 들어와요"]] },
  ],
  guest: [
    { img: "search", k: "디자인 찾기", list: [["취향 찾기", "좋아하는 디자인을 고르면 비슷한 네일을 모아 줘요"], ["탐색과 필터", "종류, 스타일, 지역으로 좁혀요"], ["찜", "마음에 드는 디자인을 모아 둬요"]] },
    { img: "pin", k: "샵 고르기", list: [["내 주변 지도", "가까운 샵부터 보여요"], ["샵 정보와 리뷰", "가격과 걸리는 시간을 미리 봐요"], ["샵 팔로우", "새 디자인이 올라오면 알려 드려요"]] },
    { img: "calendar", k: "예약하기", list: [["희망 시간 세 개", "샵이 되는 시간을 골라 승인해요"], ["담당자 고르기", "원하는 담당자에게 받을 수 있어요"], ["사진으로 요청", "다른 샵 디자인도 사진으로 물어봐요"]] },
    { img: "bell", k: "예약한 뒤", list: [["샵과 채팅", "색이나 모양을 샵과 바로 맞춰요"], ["방문 전날 알림", "잊지 않게 하루 전에 알려 드려요"], ["예약 내역", "시간과 오시는 길을 다시 봐요"]] },
  ],
};

// The long version of the list above. "*" at the end means it is on the way.
const FULL: [string, string[]][] = [
    ["예약 받기", ["예약 요청함", "희망 시간 중 골라 승인", "다른 시간 제안", "답변 기한 정하기", "사유와 함께 거절", "새 요청 문자 알림", "알림 받을 번호 바꾸기", "내 담당만, 또는 전체 알림", "당일 예약 받기 설정", "네이버 예약 자동 연동*"]],
    ["일정 관리", ["월 달력", "오늘 일정", "담당자별 일정", "전화, 카톡, DM 예약 넣기", "예약 경로 표시", "예약 시간 바꾸기", "담당자 바꾸기", "요일별 영업시간", "쉬는 시간", "정기 휴무와 임시 휴무", "시간 막기"]],
    ["손님 응대", ["예약 채팅", "사진 주고받기", "손님 메모", "방문 횟수", "방문 완료 표시", "늦을 때 기다리는 시간 안내", "카카오톡 알림톡*"]],
    ["샵과 상품", ["디자인별 가격과 시간", "추가 옵션", "개수별 가격", "시간대별 추가 금액", "다른 샵 디자인 사진으로 받기", "판매 중지와 보관", "쓰던 상품 임시 저장", "이달의 아트 상품", "탐색 탭 노출", "샵 소개와 대표 사진", "샵 링크 공유"]],
    ["함께 일하기", ["샵 코드로 초대", "가입 신청 확인", "사람마다 다른 권한", "담당 상품 정하기", "담당자별 가격", "내 예약 잠시 끄기", "원장 넘기기"]],
    ["매출과 정산", ["달마다 매출", "내 매출만 따로 보기", "상품별 매출", "요일별 예약", "밖에서 받은 예약 금액 포함", "정산 주기 고르기", "정산 계좌 관리"]],
    ["원장님 커뮤니티", ["질문", "아트 공유", "재료와 장비", "운영 이야기", "사진 글과 댓글"]],
];

export function Every({ who }: { who: Side }) {
  return (
    <section id={`all-${who}`} className="ev">
      <h2>{who === "owner" ? "예약 요청부터 정산까지" : "디자인 찾기부터 방문까지"}<br />이렇게 도와드려요</h2>
      {who === "owner" && <Naver />}
      <ul className="ev-grid" data-n={ALL[who].length}>{ALL[who].map((g) => (
        <li key={g.k}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/3d/${g.img}.webp`} alt="" loading="lazy" />
          <h3>{g.k}</h3>
          <dl>{g.list.map(([t, b]) => <div key={t}><dt>{t}</dt><dd>{b}</dd></div>)}</dl>
        </li>
      ))}</ul>
      {who === "owner" && <Talk />}
      {who === "owner" && <details className="ev-all">
        <summary>기능 {FULL.reduce((n, g) => n + g[1].length, 0)}가지 모두 보기</summary>
        <div>{FULL.map(([k, list]) => (
          <section key={k}><h3>{k}</h3><ul>{list.map((t) => <li key={t}>{t.replace("*", "")}{t.endsWith("*") && <em>곧 지원</em>}</li>)}</ul></section>
        ))}</div>
      </details>}
    </section>
  );
}

// Written in the app but not switched on yet. Drop the label on the day it is.
const DAY: [string, string, number | null][] = [["오전 11:00", "파츠 예약", null], ["오후 1:00", "네이버 예약", 0], ["오후 3:30", "인스타 DM", 3], ["오후 5:00", "네이버 예약", 0]];
const OPEN: [string, boolean][] = [["오전 11:00", false], ["오후 12:00", true], ["오후 1:00", false], ["오후 2:30", true], ["오후 3:30", false], ["오후 5:00", false]];
function Naver() {
  return (
    <article className="ev-naver">
      <div>
        <em>곧 지원</em>
        <h3>네이버 예약이<br />달력에 자동으로 들어와요</h3>
        <p>네이버에서 찬 시간은 파츠에서도 막혀요. 두 앱을 번갈아 보지 않아도 예약이 겹치지 않아요.</p>
      </div>
      <div className="ev-sync" role="img" aria-label="네이버 예약이 원장님 달력에 들어오고, 그 시간은 손님 화면에서 고를 수 없게 되는 그림">
        <div><b>원장님 달력</b><ul>{DAY.map(([t, k, n]) => <li key={t} data-n={n === 0 || undefined}><span>{t}</span>{n === null ? <i /> : <Source i={n} />}{k}</li>)}</ul></div>
        <div><b>손님 화면</b><ul>{OPEN.map(([t, ok]) => <li key={t} data-off={!ok || undefined}>{t}</li>)}</ul></div>
      </div>
    </article>
  );
}

// Not out yet, so it says so. Drop the label on the day it ships.
const SENDS = ["예약이 확정됐을 때", "방문 하루 전", "예약 시간이 바뀌었을 때"];
function Talk() {
  return (
    <article className="ev-talk">
      <div>
        <em>곧 지원</em>
        <h3>예약 안내는 카카오톡 알림톡으로 보내 드릴게요</h3>
        <p>손님이 앱을 켜지 않아도 카톡으로 예약을 확인해요. 안내 문자를 하나씩 쓰지 않아도 돼요.</p>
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

// Reviews come from lib/reviews.ts. The invented ones say so until real ones replace them.
// The row drifts by itself and waits while someone points at it. It is there twice so the loop has no seam.
export function Voices() {
  return (
    <section id="voice-owner" className="vo">
      <h2>먼저 써 본 원장님 이야기</h2>
      {REVIEWS.some((r) => r.demo) && <p>지금은 화면을 보여 드리려고 만든 예시 후기예요.</p>}
      <div className="vo-row">{[0, 1].map((n) => (
        <ul key={n} aria-hidden={n === 1 || undefined}>{REVIEWS.map((r) => (
          <li key={r.head}>
            <div className="vo-stars" role="img" aria-label={`별 5개 중 ${r.stars}개`}>{[1, 2, 3, 4, 5].map((i) => <svg key={i} viewBox="0 0 24 24" data-off={i > r.stars || undefined}><path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4L2.8 9.3l6.4-.8z" /></svg>)}</div>
            <h3>{r.head}</h3>
            <p>{r.body}</p>
            <b>{r.who}{r.demo && <em>예시</em>}</b>
          </li>
        ))}</ul>
      ))}</div>
    </section>
  );
}

// The same people as /team (lib/team.ts), so editing that file updates both.
// Until there are photos, the app's default avatar fills the frame.
export function Team({ who }: { who: Side }) {
  return (
    <section id={`team-${who}`} className="tm">
      <h2>파츠를 만드는 사람들</h2>
      <p>{who === "owner" ? "원장님이 시술에만 집중할 수 있는 앱을 만들고 있어요." : "네일 취향을 찾는 가장 쉬운 방법을 고민하고 있어요."}</p>
      <ul>{TEAM.map((m) => (
        <li key={m.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div data-photo={!!m.image || undefined}><img src={m.image ?? `/team/avatar-${m.avatar}.svg`} alt={m.image ? `${m.name} 사진` : ""} loading="lazy" /></div>
          <b>{m.name}{m.role && <em>{m.role}</em>}</b>
          <span>{m.affiliation}</span>
        </li>
      ))}</ul>
      <Link href="/team" className="press">팀 소개 보기</Link>
    </section>
  );
}
