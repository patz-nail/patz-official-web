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
  { title: "네이버 예약 자동 연동을 준비하고 있어요", body: "네이버에서 받은 예약이 원장님의 파츠 달력에 자동으로 들어와요.", icon: "calendar" },
  { title: "예약 안내를 카카오톡 알림톡으로 보내 드릴게요", body: "예약이 확정됐을 때, 방문 하루 전, 시간이 바뀌었을 때 손님에게 알려요.", icon: "bell" },
  { title: "파츠 앱 2.0.1이 나왔어요", body: "일부 화면을 더 보기 좋게 다듬었어요.", date: "2026-12-13", icon: "check", link: { label: "앱 업데이트하기", href: APP_STORE_URL } },
  { title: "파츠 노트를 시작했어요", body: "네일 받기 전에 궁금한 것과 네일샵 운영에 필요한 것을 글로 정리해요.", date: "2026-11-17", icon: "form", link: { label: "블로그 보기", href: "/blog" } },
  { title: "파츠 앱이 앱스토어에 나왔어요", body: "아이폰에서 무료로 받을 수 있어요.", date: "2026-05-27", icon: "open", link: { label: "앱 받기", href: APP_STORE_URL } },
];
