// One set of facts for Q–T, per side, matching app 2.0.1.
// The site shows no deposit, refund, no-show or price figures (README).
export type Side = "guest" | "owner";
export type Step = { k: string; t: string; b: string; tags: string[]; video: string; alt: string };

export const STEPS: Step[] = [
  { k: "취향 찾기", t: "좋아하는 디자인 고르기", b: "앱을 처음 켜면 마음에 드는 디자인을 5개까지 골라요. 고른 디자인을 보고 취향을 분석해요.", tags: ["시럽", "프렌치", "마블", "오로라"], video: "taste", alt: "마음에 드는 디자인을 하나씩 고르는 취향 찾기 화면" },
  { k: "맞춤 추천", t: "취향에 맞는 디자인 추천", b: "고른 것과 비슷한 디자인과 이달의 아트를 홈에서 볼 수 있어요.", tags: ["취향 저격 디자인", "이달의 아트", "인기 있는 샵", "검색"], video: "home", alt: "취향 저격 디자인과 이달의 아트를 넘겨 보는 홈 화면" },
  { k: "탐색", t: "원하는 조건으로 검색", b: "종류, 스타일, 지역을 골라서 찾고, 마음에 드는 디자인은 저장해 두세요.", tags: ["저장", "추천순", "필터", "지역"], video: "explore", alt: "네일 사진을 넘겨 보다가 필터로 좁히는 탐색 탭" },
  { k: "예약 요청", t: "희망 시간 3개까지 선택", b: "샵이 그중 하나를 승인하면 알림이 와요. 시간을 맞추려고 여러 번 연락하지 않아도 돼요.", tags: ["희망 시간 3개", "희망 순서", "샵 승인", "알림"], video: "times", alt: "날짜와 희망 시간을 고르는 예약 요청 화면" },
];

export const OWNER_STEPS: Step[] = [
  { k: "예약 승인", t: "디자인과 희망 시간 확인 후 승인", b: "손님이 보낸 희망 시간 중 하나를 골라 승인합니다. 맞는 시간이 없으면 다른 시간을 제안할 수 있습니다.", tags: ["문자 알림", "희망 시간 3개", "다른 시간 제안", "손님 메모"], video: "approve", alt: "예약 요청을 열어 희망 시간을 고르고 승인하는 화면" },
  { k: "일정", t: "전화, DM 예약도 함께 관리", b: "다른 곳에서 받은 예약은 시간과 예약 경로를 입력해 일정에 등록합니다.", tags: ["전화", "카톡", "인스타 DM", "쉬는 시간"], video: "schedule", alt: "인스타 DM으로 받은 예약을 일정에 넣는 화면" },
  { k: "상품", t: "디자인별 가격과 시간 등록", b: "손님이 가격과 걸리는 시간을 미리 확인하고 예약을 요청합니다.", tags: ["사진", "가격", "걸리는 시간", "추가 옵션"], video: "menu", alt: "판매 중인 상품 목록과 상품 상세 화면" },
  { k: "정산", t: "주 단위, 월 단위 정산", b: "정산 주기를 고르면 그 주기에 맞춰 정산금이 입금됩니다. 월별, 상품별 매출도 볼 수 있습니다.", tags: ["정산 주기 선택", "월별 매출", "상품별 매출", "요일별 예약"], video: "payout", alt: "월별 매출과 상품별 매출 화면" },
];
// How it goes without PATZ, and with it. `hit` is the part of `now` that gets marked.
export const VERSUS: Record<Side, { k: string; old: string; now: string; hit: string }[]> = {
  guest: [
  { k: "디자인", old: "인스타그램에 사진 저장", now: "취향에 맞는 디자인 추천", hit: "취향에 맞는" },
  { k: "샵", old: "사진 속 샵을 직접 검색", now: "디자인에서 샵 바로 확인", hit: "바로 확인" },
  { k: "시술 정보", old: "걸리는 시간을 DM으로 문의", now: "상품마다 걸리는 시간 표시", hit: "걸리는 시간 표시" },
  { k: "시간", old: "가능한 날이 나올 때까지 문의", now: "희망 시간 3개를 한 번에 전달", hit: "한 번에" },
  ],
  owner: [
  { k: "문의", old: "시술 중에 DM 답장", now: "디자인과 시간이 정해진 요청 접수", hit: "시간이 정해진 요청" },
  { k: "안내", old: "손님마다 같은 설명 반복", now: "상품 정보로 미리 안내", hit: "미리 안내" },
  { k: "일정", old: "수첩과 카톡을 번갈아 확인", now: "모든 일정을 한곳에서 확인", hit: "한곳에서" },
  { k: "매출", old: "월말에 직접 계산", now: "월별, 상품별 자동 집계", hit: "자동 집계" },
  ],
};

// The same booking as a chat. The last line stays open on purpose.
export const CHAT: [0 | 1, string][] = [[1, "이 디자인 되나요?"], [0, "어떤 디자인이세요?"], [1, "사진 보내 드려요"], [0, "1시간 30분쯤 걸려요"], [1, "토요일 2시 될까요?"], [0, "그 시간은 마감이에요"], [1, "그럼 5시는요?"], [0, "확인하고 말씀드릴게요"]];
// The owner's chat. `k` is the word that moves to the request, so the order follows the card.
export const TALK: { me?: boolean; a?: string; k: string; b: string }[] = [
  { k: "이 디자인", b: " 되나요?" },
  { me: true, k: "1시간 30분", b: "쯤 걸려요" },
  { k: "토요일 2시", b: " 될까요?" },
  { k: "토요일 5시", b: "도 괜찮아요" },
  { a: "아니면 ", k: "일요일 1시", b: "요" },
  { k: "왼손 약지만 짧게", b: " 해 주세요" },
];
