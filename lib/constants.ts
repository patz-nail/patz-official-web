// App Store listing for the PATZ iOS app — wired to every "파츠 다운로드" button.
export const APP_STORE_URL =
  "https://apps.apple.com/kr/app/%ED%8C%8C%EC%B8%A0-patz/id6771630858";

// Canonical production origin — used for metadataBase, canonical URLs, Open Graph,
// sitemap, robots and JSON-LD. No trailing slash.
export const SITE_URL = "https://www.patz.kr";

export const SITE_NAME = "PATZ";
export const SITE_NAME_KO = "파츠";

// Brand droplet mark (public/4x/Vector.svg) — used for the nav logo and app icon.
export const LOGO_NAV_MARK = "/4x/Vector.svg";

// One-line description reused across metadata + structured data.
export const SITE_DESCRIPTION =
  "파츠는 취향에 맞는 네일 디자인을 찾고 가까운 네일샵에 예약을 요청하는 서비스입니다. 네일샵은 예약 승인부터 일정, 정산까지 관리할 수 있습니다.";

// New brand logo (Figma '로고' page → '최종' & '최종글씨').
export const LOGO_MARK = "/brand/patz-mark.svg";
export const LOGO_WORDMARK = "/brand/patz-wordmark.svg";
export const LOGO_WORDMARK_WHITE = "/brand/patz-wordmark-white.svg";

// The picture that comes with a shared link (KakaoTalk and others), 1200 x 630. A page that sets its own
// `openGraph` has to pass this too, because it replaces the one from app/layout.tsx.
// Give a new picture a new file name, so that no service keeps showing the old one.
export const SHARE_IMAGE = { url: "/brand/patz-share.png", width: 1200, height: 630, alt: "파츠 앱 화면과 문구: 마음에 드는 네일, 사진 보고 예약하세요" };

// 파츠 파트너 웹. 모든 '입점 바로가기' 버튼이 여기로 가요.
export const PARTNER_SIGNUP_URL = "https://partner.patz.kr";
// Not decided yet — leave null and the button shows '곧 열려요'.
export const OPEN_CHAT_URL: string | null = null;
// 파츠 카카오톡 채널의 1:1 채팅 주소.
export const KAKAO_CHAT_URL = "https://pf.kakao.com/_eJKTX/chat";

// The main page every menu, footer and breadcrumb goes back to.
export const HOME_PATH = "/";

// The same public documents the app and the App Store listing link to.
export const LEGAL_LINKS = [
  { label: "이용약관", href: "https://plastic-sunscreen-833.notion.site/PATZ-418033c1a76b80d0aabdc78ea5bc4168" },
  { label: "개인정보 처리방침", href: "https://plastic-sunscreen-833.notion.site/418033c1a76b80189653eae616633583" },
  { label: "위치기반서비스 이용약관", href: "https://plastic-sunscreen-833.notion.site/418033c1a76b8028b616e763c1318def" },
];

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
