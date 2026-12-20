// Single source of truth for the FAQ. Rendered visibly by components/site/FaqSection.tsx
// and emitted as FAQPage JSON-LD in app/page.tsx — keep them from drifting apart.
// Answers open with the direct answer so answer engines can quote them on their own.
export type FaqItem = {
  q: string;
  a: string;
};

export const GUEST_FAQ: FaqItem[] = [
  {
    q: "파츠는 어떤 앱인가요?",
    a: "파츠는 내 취향에 맞는 네일 디자인을 추천하고, 그 디자인을 하는 가까운 네일샵에 예약 요청까지 보낼 수 있는 iOS 앱이에요.",
  },
  {
    q: "네일 취향은 어떻게 알아내나요?",
    a: "처음 시작할 때 마음에 드는 디자인을 5개까지 고르면 파츠가 취향을 찾아요. 앱을 쓸수록 추천이 취향에 더 가까워져요.",
  },
  {
    q: "어느 지역에서 쓸 수 있나요?",
    a: "지금은 서울 전역(관악 & 동작 & 금천 & 서초 & 용산 & 강남 & 마포 등)에서 쓸 수 있고, 지역을 차례로 넓히고 있어요.",
  },
  {
    q: "내 주변 네일샵도 볼 수 있나요?",
    a: "위치 권한을 허용하면 가까운 네일샵을 지도에서 거리순으로 볼 수 있어요. 샵마다 디자인과 영업 정보도 함께 나와요.",
  },
  {
    q: "파츠는 무료인가요?",
    a: "네, 파츠의 핵심 기능은 모두 무료예요.",
  },
  {
    q: "어떤 네일 스타일을 찾을 수 있나요?",
    a: "젤네일, 프렌치, 마블, 오로라 같은 스타일을 시술 종류 & 모양 & 지역 조건으로 골라 볼 수 있어요.",
  },
];

export const PARTNER_FAQ: FaqItem[] = [
  {
    q: "입점하려면 무엇이 필요한가요?",
    a: "사업자등록번호와 미용업 신고증이 필요해요. 앱에서 신청하면 운영자가 확인한 뒤 샵을 열어 드려요.",
  },
  {
    q: "예약 요청은 어떻게 받나요?",
    a: "손님이 희망 시간을 3개까지 보내면 원장님이 그중 하나를 골라 승인해요. 요청이 오면 문자로 알려 드리고, 시간이 안 맞으면 다른 시간을 제안할 수 있어요.",
  },
  {
    q: "전화나 DM으로 받은 예약도 같이 관리할 수 있나요?",
    a: "네. 전화 & 카톡 & 인스타 DM 예약을 외부 예약으로 넣어 두면 한 달력에 모이고, 그 시간은 손님 화면에 뜨지 않아요.",
  },
  {
    q: "상품은 어떻게 등록하나요?",
    a: "앱에서 사진을 올리고 가격과 걸리는 시간을 정하면 돼요. 젤 제거나 큐빅 같은 추가 옵션도 함께 넣을 수 있어요.",
  },
  {
    q: "정산은 언제 되나요?",
    a: "손님이 미리 낸 금액을 파츠가 보관했다가 방문이 끝나면, 원장님이 정한 주기에 맞춰 정산해 드려요. 주마다나 달마다 중에 고를 수 있어요.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [...GUEST_FAQ, ...PARTNER_FAQ];
