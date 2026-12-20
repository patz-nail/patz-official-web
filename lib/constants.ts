// App Store listing for the PATZ iOS app — wired to every "파츠 다운로드" button.
export const APP_STORE_URL =
  "https://apps.apple.com/kr/app/%ED%8C%8C%EC%B8%A0-patz/id6771630858";

// Canonical production origin — used for metadataBase, canonical URLs, Open Graph,
// sitemap, robots and JSON-LD. No trailing slash.
export const SITE_URL = "https://patz.kr";

export const SITE_NAME = "PATZ";
export const SITE_NAME_KO = "파츠";

// Brand droplet mark (public/4x/Vector.svg) — used for the nav logo and app icon.
export const LOGO_NAV_MARK = "/4x/Vector.svg";

// One-line description reused across metadata + structured data.
export const SITE_DESCRIPTION =
  "파츠는 손님이 취향에 맞는 네일 디자인을 고르고 가까운 네일샵에 예약을 요청하면, 샵이 그 예약을 승인 & 결제 & 정산까지 한 곳에서 처리하는 네일 플랫폼이에요.";

// New brand logo (Figma '로고' page → '최종' & '최종글씨').
export const LOGO_MARK = "/brand/patz-mark.svg";
export const LOGO_WORDMARK = "/brand/patz-wordmark.svg";
export const LOGO_WORDMARK_WHITE = "/brand/patz-wordmark-white.svg";

// Not decided yet — leave null and every button shows '곧 열려요'. Fill in one place when ready.
export const PARTNER_SIGNUP_URL: string | null = null;
// 입점 신청서(components/who/Apply.tsx)를 받을 주소. null이면 어디에도 보내지 않고 준비 중이라고 알려요.
export const PARTNER_APPLY_ENDPOINT: string | null = null;
export const OPEN_CHAT_URL: string | null = null;

export const INSTAGRAM_URL = "https://www.instagram.com/patz.kr/";

// 사업자 정보 — 하단에 그대로 노출되고, 채워진 값은 JSON-LD Organization에도 들어가요.
export const BUSINESS: {
  name: string | null; // 상호명
  ceo: string | null; // 대표자명
  regNo: string | null; // 사업자등록번호
  address: string | null; // 사업장 주소
  tel: string | null; // 유선번호
} = {
  // Same values as main's footer (commit 2c6e529, live on patz.kr).
  name: "피버샌클럽",
  ceo: "최은우",
  regNo: "583-12-03242",
  address: "서울특별시 서초구 방배로 21",
  tel: "010-5940-8783",
};
