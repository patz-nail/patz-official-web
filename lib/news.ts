import { APP_STORE_URL } from "./constants";

// 소식 탭(/news)에 나오는 글. 맨 위에 하나씩 추가하면 화면에 바로 나와요.
// 실제로 있었던 일만 적어요. 아직 나오지 않은 기능은 date 없이 두면 '준비 중'으로 보여요.
export type NewsItem = {
  title: string;
  body: string;
  date?: string; // YYYY-MM-DD
  icon: string; // public/3d/<icon>.webp
  link?: { label: string; href: string };
};

export const NEWS: NewsItem[] = [
  { title: "빈자리 알림 오픈", body: "예약이 꽉 찬 날, 샵과 날짜를 골라 신청해 두면 취소된 자리가 났을 때 앱과 카카오톡으로 알려 드립니다.", date: "2026-12-25", icon: "bell", link: { label: "앱 받기", href: APP_STORE_URL } },
  { title: "네이버 예약 자동 연동", body: "네이버에서 받은 예약이 파츠 일정에 자동으로 등록됩니다.", icon: "calendar" },
  { title: "카카오톡 알림톡 예약 안내", body: "예약 확정, 방문 하루 전, 예약 시간 변경을 손님에게 카카오톡으로 알립니다.", icon: "bell" },
  { title: "파츠 앱 2.0.1 업데이트", body: "일부 화면의 디자인을 개선했습니다.", date: "2026-12-13", icon: "check", link: { label: "앱 업데이트하기", href: APP_STORE_URL } },
  { title: "파츠 블로그 오픈", body: "네일 정보와 네일샵 운영 방법을 글로 소개합니다.", date: "2026-11-17", icon: "form", link: { label: "블로그 보기", href: "/blog" } },
  { title: "파츠 앱 출시", body: "앱스토어에서 무료로 다운로드할 수 있습니다.", date: "2026-05-27", icon: "open", link: { label: "앱 받기", href: APP_STORE_URL } },
];
