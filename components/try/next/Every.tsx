import { REVIEWS } from "@/lib/reviews";
import { Source } from "./Motion";
import type { Side } from "./content";

// Everything the app does today, grouped by the job it helps with. Nothing moves here: it is for reading.
// Only list what already works in the app. Features on the way go in with a "곧 지원" label (Talk).
type Group = { img: string; k: string; list: [string, string][] };
const ALL: Record<Side, Group[]> = {
  owner: [
    { img: "open", k: "예약 받기", list: [["예약 요청함", "디자인과 희망 시간을 함께 확인합니다"], ["다른 시간 제안", "가능한 시간을 골라 손님에게 보냅니다"], ["새 요청 문자 알림", "요청이 들어오면 문자로 알려 드립니다"]] },
    { img: "calendar", k: "일정 관리", list: [["통합 달력", "전화, 카톡, DM 예약도 등록할 수 있습니다"], ["담당자별 일정", "담당자마다 예약을 나눠서 봅니다"], ["휴무와 쉬는 시간", "막아 둔 시간은 손님이 선택할 수 없습니다"]] },
    { img: "chat", k: "손님 응대", list: [["예약 채팅", "사진을 주고받으며 디자인을 상의합니다"], ["손님 메모", "다음 예약 때 지난 메모를 볼 수 있습니다"], ["방문 횟수", "첫 방문인지, 몇 번째 방문인지 표시됩니다"]] },
    { img: "shop", k: "샵과 상품", list: [["상품 등록", "가격과 시간, 추가 옵션을 설정합니다"], ["탐색 탭 노출", "등록한 디자인이 손님의 탐색 탭에 나옵니다"], ["사진 예약 요청", "손님이 보낸 사진을 보고 금액을 정합니다"]] },
    { img: "people", k: "직원 관리", list: [["샵 코드 초대", "코드를 받은 담당자가 앱에서 가입합니다"], ["담당자별 권한", "매출과 손님 연락처를 볼 사람을 정합니다"], ["담당자별 가격", "같은 디자인도 담당자마다 다르게 정합니다"]] },
    { img: "sales", k: "매출과 정산", list: [["매출 조회", "월별, 상품별 매출을 확인합니다"], ["요일별 예약", "예약이 많은 요일을 확인합니다"], ["정산 주기 선택", "주 단위와 월 단위 중에서 고릅니다"]] },
  ],
  guest: [
    { img: "search", k: "디자인 찾기", list: [["취향 추천", "좋아하는 디자인을 고르면 비슷한 네일을 추천해요"], ["탐색과 필터", "종류, 스타일, 지역으로 찾을 수 있어요"], ["찜", "마음에 드는 디자인을 저장해 두세요"]] },
    { img: "pin", k: "샵 찾기", list: [["내 주변 지도", "가까운 샵을 지도에서 볼 수 있어요"], ["샵 정보와 리뷰", "가격과 걸리는 시간을 확인하세요"], ["샵 팔로우", "새 디자인이 올라오면 알림이 와요"]] },
    { img: "calendar", k: "예약하기", list: [["희망 시간 선택", "3개까지 보내면 샵이 하나를 승인해요"], ["담당자 선택", "원하는 담당자를 고를 수 있어요"], ["사진으로 요청", "다른 샵 디자인도 사진으로 문의하세요"]] },
    { img: "bell", k: "예약 관리", list: [["샵과 채팅", "색이나 모양을 샵에 물어보세요"], ["방문 전날 알림", "예약 하루 전에 알려 드려요"], ["예약 내역", "예약 시간과 오시는 길을 볼 수 있어요"]] },
  ],
};

// The long version of the list above. "*" at the end means it is on the way.
const FULL: [string, string[]][] = [
    ["예약 받기", ["예약 요청함", "희망 시간 선택 승인", "다른 시간 제안", "답변 기한 설정", "거절 사유 전달", "새 요청 문자 알림", "알림 받을 번호 변경", "담당 예약만 알림 받기", "당일 예약 설정", "네이버 예약 자동 연동*"]],
    ["일정 관리", ["월 달력", "오늘 일정", "담당자별 일정", "전화, 카톡, DM 예약 등록", "예약 경로 표시", "예약 시간 변경", "담당자 변경", "요일별 영업시간", "쉬는 시간", "정기 휴무와 임시 휴무", "시간 막기"]],
    ["손님 응대", ["예약 채팅", "사진 주고받기", "손님 메모", "방문 횟수", "방문 완료 표시", "지각 시 대기 시간 안내", "카카오톡 알림톡*"]],
    ["샵과 상품", ["디자인별 가격과 시간", "추가 옵션", "개수별 가격", "시간대별 추가 금액", "사진 예약 요청", "판매 중지와 보관", "상품 임시 저장", "이달의 아트 상품", "탐색 탭 노출", "샵 소개와 대표 사진", "샵 링크 공유"]],
    ["직원 관리", ["샵 코드 초대", "가입 신청 확인", "담당자별 권한", "담당 상품 설정", "담당자별 가격", "내 예약 일시 중지", "원장 권한 이전"]],
    ["매출과 정산", ["월별 매출", "내 매출 보기", "상품별 매출", "요일별 예약", "외부 예약 금액 포함", "정산 주기 선택", "정산 계좌 관리"]],
    ["원장님 커뮤니티", ["질문", "아트 공유", "재료와 장비", "운영 이야기", "사진 글과 댓글"]],
];

export function Every({ who }: { who: Side }) {
  return (
    <section id={`all-${who}`} className="ev">
      <h2>{who === "owner" ? "사장님을 위한 주요 기능" : "파츠 앱 주요 기능"}</h2>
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
        <summary>전체 기능 보기 ({FULL.reduce((n, g) => n + g[1].length, 0)}개)</summary>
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
        <h3>네이버 예약<br />자동 연동</h3>
        <p>네이버에서 받은 예약이 파츠 달력에 자동으로 등록됩니다. 예약된 시간은 파츠에서도 선택할 수 없어 예약이 겹치지 않습니다.</p>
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
        <h3>카카오톡 알림톡 예약 안내</h3>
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

// Reviews come from lib/reviews.ts. The invented ones say so until real ones replace them.
// The row always drifts: a pause on hover looked broken, because the pointer rests on it while scrolling. It is there twice so the loop has no seam.
export function Voices() {
  return (
    <section id="voice-owner" className="vo">
      <h2>원장님 후기</h2>
      {REVIEWS.some((r) => r.demo) && <p>화면 구성을 위해 작성한 예시 후기입니다.</p>}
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
