// Team members shown on /team (and in the AboutPage JSON-LD).
// To add a photo: put the file in public/team/ and set `image`, e.g. "/team/choi-eunwoo.jpg".
// Until then `drawing` shows an invented 3D character (not a likeness, made with Higgsfield). Without either, `avatar`
// picks a default gradient avatar, the same set the PATZ app uses
// (patz-application assets/icons/customer_v2/avatar-1..8.svg, copied to public/team/).
export type TeamMember = {
  name: string;
  role?: string;
  affiliation: string;
  image?: string;
  drawing?: string;
  avatar: 1 | 6 | 7;
};

export const TEAM: TeamMember[] = [
  { name: "최은우", role: "대표", affiliation: "서울대학교 컴퓨터공학부", drawing: "/team/choi-eunwoo.webp", avatar: 1 },
  { name: "최민우", affiliation: "서울대학교 컴퓨터공학부", drawing: "/team/choi-minwoo.webp", avatar: 7 },
  { name: "이채은", affiliation: "서울대학교 의류학과", drawing: "/team/lee-chaeeun.webp", avatar: 6 },
];
