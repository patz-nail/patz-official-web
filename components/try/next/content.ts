import { APP_EXPLORE, APP_HOME, APP_SHOP, APP_TASTE, APP_TIMES } from "@/lib/figma-assets";

// One set of facts for Q–T, per side, matching app 2.0.1.
// The site shows no deposit, refund, no-show or price figures (README).
export type Side = "guest" | "owner";
export type Step = { k: string; t: string; b: string; tags: string[]; video: string; alt: string };

export const STEPS: Record<Side, Step[]> = {
  guest: [
    { k: "취향 찾기", t: "마음에 드는 네일만 골라 보세요", b: "처음에 디자인을 5개까지 고르면 파츠가 취향을 찾아요.", tags: ["시럽", "프렌치", "마블", "오로라"], video: "taste", alt: "마음에 드는 디자인을 하나씩 고르는 취향 찾기 화면" },
    { k: "맞춤 추천", t: "비슷한 네일이 홈에 모여요", b: "고른 디자인과 닮은 네일과 이달의 아트를 홈에서 바로 봐요.", tags: ["취향 저격 디자인", "이달의 아트", "인기 있는 샵", "검색"], video: "home", alt: "취향 저격 디자인과 이달의 아트를 넘겨 보는 홈 화면" },
    { k: "탐색", t: "사진을 넘기다 저장해 둬요", b: "탐색 탭에서 네일 사진을 둘러보고, 필터로 원하는 조건만 남겨요.", tags: ["저장", "추천순", "필터", "지역"], video: "explore", alt: "네일 사진을 넘겨 보다가 필터로 좁히는 탐색 탭" },
    { k: "예약 요청", t: "되는 시간을 3개까지 보내요", b: "샵이 하나를 골라 승인하면 알림이 와요. 서로 시간을 맞추느라 대화하지 않아도 돼요.", tags: ["희망 시간 3개", "순서도 정해요", "샵이 승인", "알림"], video: "times", alt: "날짜와 희망 시간을 고르는 예약 요청 화면" },
  ],
  owner: [
    { k: "예약 승인", t: "희망 시간 중 하나만 고르면 돼요", b: "디자인과 희망 시간이 한 번에 들어와요. 안 맞으면 다른 시간을 제안해요.", tags: ["문자 알림", "희망 시간 3개", "다른 시간 제안", "손님 메모"], video: "approve", alt: "예약 요청을 열어 희망 시간을 고르고 승인하는 화면" },
    { k: "일정", t: "밖에서 받은 예약도 한 달력에", b: "전화나 DM으로 받은 예약은 시간과 경로만 골라 넣어요.", tags: ["전화", "카톡", "인스타 DM", "쉬는 시간"], video: "schedule", alt: "인스타 DM으로 받은 예약을 달력에 넣는 화면" },
    { k: "상품", t: "가격을 묻는 DM이 줄어요", b: "디자인마다 가격과 시간을 정해 두면, 손님이 보고 요청해요.", tags: ["사진", "가격", "걸리는 시간", "추가 옵션"], video: "menu", alt: "판매 중인 상품 목록과 상품 상세 화면" },
    { k: "정산", t: "정한 주기에 맞춰 들어와요", b: "주마다 받을지 달마다 받을지 고르면, 그 주기에 따라 정산금이 들어와요.", tags: ["주마다, 달마다", "월별 매출", "상품별 매출", "요일별 예약"], video: "payout", alt: "월별 매출과 상품별 매출 화면" },
  ],
};
export const SCREENS: Record<Side, string[]> = {
  guest: [APP_TASTE, APP_HOME, APP_TIMES, APP_EXPLORE, APP_SHOP],
  owner: ["menu", "approve", "schedule", "payout"].map((n) => `/videos/app-${n}.jpg`),
};

// How it goes without PATZ, and with it.
export const VERSUS: Record<Side, { k: string; old: string; now: string }[]> = {
  guest: [
  { k: "디자인", old: "인스타에 저장만 해 둬요", now: "취향에 맞는 네일이 홈에 모여요" },
  { k: "샵", old: "이 사진이 어느 샵인지 찾아다녀요", now: "사진에서 그 네일을 하는 샵으로 가요" },
  { k: "시술 정보", old: "얼마나 걸리는지 DM으로 물어봐요", now: "상품마다 걸리는 시간이 적혀 있어요" },
  { k: "시간", old: "되는 날이 나올 때까지 대화해요", now: "희망 시간 3개를 한 번에 보내요" },
  ],
  owner: [
  { k: "문의", old: "시술하다 말고 DM에 답해요", now: "디자인과 시간이 정해진 요청이 와요" },
  { k: "안내", old: "같은 설명을 손님마다 다시 해요", now: "상품에 적어 두면 손님이 보고 와요" },
  { k: "일정", old: "수첩과 카톡을 번갈아 확인해요", now: "모든 예약이 한 달력에 있어요" },
  { k: "매출", old: "월말에 계산기를 두드려요", now: "상품별, 요일별로 정리돼 있어요" },
  ],
};

// The same booking as a chat. The last line stays open on purpose.
export const CHAT: Record<Side, [0 | 1, string][]> = {
  guest: [[1, "이 디자인 되나요?"], [0, "어떤 디자인이세요?"], [1, "사진 보내 드려요"], [0, "1시간 30분쯤 걸려요"], [1, "토요일 2시 될까요?"], [0, "그 시간은 마감이에요"], [1, "그럼 5시는요?"], [0, "확인하고 말씀드릴게요"]],
  owner: [[0, "이 디자인 되나요?"], [1, "어떤 디자인이세요?"], [0, "사진 보내 드려요"], [1, "1시간 30분쯤 걸려요"], [0, "토요일 2시 될까요?"], [1, "그 시간은 마감이에요"], [0, "그럼 5시는요?"], [0, "혹시 일요일은요?"]],
};
