# patz-official-web

## Nail MBTI

`/nail-mbti` is reverse-proxied to `https://patz-nail-mbti.vercel.app` through
`next.config.ts`. The repositories and Vercel projects remain separate.
All `/nail-mbti/*` requests (including assets and analytics) use the nail project.
Use a normal `<a href="/nail-mbti">` for links between the two applications.

Deploy the updated nail project first, then deploy this project. Verify the quiz,
images, result-image saving, and analytics on `https://patz.kr/nail-mbti`.
Future nail-only releases require deploying only the nail repository.

## 환불 정책 (2026-12-20 기준)

**사이트에는 예약금, 노쇼, 환불 규정과 금액을 보여 주지 않아요** (2026-12-20 결정, 손님과 원장님 화면 모두). 아래 표는 팀 내부 기준이고, 손님에게는 앱 결제 화면에서 안내해요. 약관 페이지(`/legal`)는 예외예요. 약관 원문이라 환불 비율과 금액이 그대로 나와요.

| 취소 시점 | 환불 |
| --- | --- |
| 예약 시간 24시간 전까지 | 100% |
| 24시간 이내, 방문 전날 | 80% |
| 방문 당일 | 50% |
| 노쇼 | 환불 없음 |

- 비율은 손님이 **결제한 전체 금액**에 적용해요. 전체 입점은 시술 금액 전체, 세미 입점은 예약금이 기준이에요.
- 예: 내일 오후 3시 예약이면 오늘 오후 2시 취소는 100%, 오늘 오후 4시 취소는 80%, 내일 취소는 50%예요.

이 내용을 다루는 블로그 글 두 편(`nail-deposit-refund`, `nail-shop-reduce-no-show`)은 지우지 않고 숨겨 뒀어요. `lib/blog.ts`에서 `hidden: true`를 지우면 다시 보여요. 기준이 바뀌면 이 두 글도 고쳐 주세요.

### 아직 정해야 할 것

- [ ] 노쇼 금액을 원장님께 정산할지, 파츠가 가질지. 정해질 때까지 사이트에 "원장님께 정산"이라고 쓰지 않아요.
- [ ] 전날 취소의 20%, 당일 취소의 50%를 누가 가질지
- [ ] **앱 환불 규정을 위 기준에 맞추기** (앱 2.0.1은 전날까지 전액, 당일 & 노쇼는 예약금 환불 없음으로 되어 있어요. 2026-12-20에 위 기준이 맞다고 확정했어요.)
- [ ] **앱 예약금을 2만 원으로 통일하기** (앱 2.0.1은 샵이 예약금 금액을 직접 바꿀 수 있어요. 2026-12-20에 2만 원 통일로 확정했어요.)
- [ ] **앱 정산 화면 문구 고치기** (앱 2.0.1은 "매출은 매주 목요일에 정산돼요"라고 나와요. 사이트는 주기를 고른다고 안내해요.)
- [ ] 이용약관의 환불 규정이 위 기준과 같은지 확인

## 약관 (`/legal`)

- 약관 원문은 `content/legal/*.md`에 있고, 제목과 목록은 `lib/legal.ts`에서 정해요. 2026-12-25에 노션 문서를 옮겼고, 시행일과 주소만 고쳤어요. 이제 노션이 아니라 이 파일을 고쳐요.
- 앱, 파트너 웹, 예약 웹이 `https://www.patz.kr/legal/{service,privacy,location,community,partner}`를 직접 열어요. 주소를 바꾸거나 지우지 마세요.
- 서비스 이용약관이나 개인정보 처리방침을 고치면 `patz-application`의 동의 버전(`app_service_terms`)도 새로 등록해야 해요.
- 서비스 이용약관의 새 환불 규정과 커뮤니티 이용약관은 2026-12-25부터 적용해요 (2026-12-25 결정). 회사 주소는 동·호수 없이 적어요.

## 리브랜딩 (`rebrand` 브랜치)

- 홈(`/`)은 2026-12-21에 시안 Q로 정했어요. 섹션 순서는 `app/page.tsx`, 섹션 코드는 `components/try/next`에 있어요. v1.0과 R, S, T는 지웠고 `git show 976d2e1`에서 다시 볼 수 있어요. 예전 `/try/...` 주소는 홈으로 넘어가요.
- 글꼴은 모든 페이지가 Pretendard, 자간은 -2%예요. `app/globals.css`에서 한 번에 정하니 컴포넌트에 자간을 따로 쓰지 않아요.
- 기능 목록은 `components/try/next/Every.tsx`에 있어요. 앱에서 이미 되는 것만 적고, 준비 중인 기능은 ‘곧 지원’을 붙여요. 카카오톡 알림톡은 나오는 날 표시를 떼요. 네이버 예약 자동 연동도 같은 표시예요.
- **후기는 아직 예시예요.** `lib/reviews.ts`의 글은 지어낸 것이라 화면에 ‘예시’ 표시가 붙어요. 실제 사이트로 내보내기 전에 동의받은 진짜 후기로 바꾸고 `demo`를 지우거나, 섹션을 빼 주세요.
- 팀 소개는 메인 스크롤에 없고, 상단 메뉴의 ‘팀’을 누르면 `/team`에서 보여요. 팀원 정보는 `lib/team.ts`에서 고쳐요. 블로그, 가이드, 팀, 404는 모두 `components/SubpageShell.tsx`의 같은 메뉴와 하단을 써요.
- 메뉴와 하단 링크가 돌아가는 메인 주소는 `lib/constants.ts`의 `HOME_PATH` 하나예요.
- 소식 탭(`/news`)의 글은 `lib/news.ts`에 추가해요. 실제로 있었던 일만 적고, 준비 중인 기능은 날짜를 비워 둬요.
- 하단의 ‘카카오톡 문의’는 `lib/constants.ts`의 `KAKAO_CHAT_URL`로 연결돼요.
- 입체 손과 아이콘(`public/3d/*.webp`)은 힉스필드로 만든 같은 재질의 그림이에요. 손 순서는 `More.tsx`의 `ASKS`에 있어요. 새로 만들 때는 배경을 투명하게 뽑아 정사각형 webp로 넣어요.
- 본판에서는 앱 화면 녹화(`public/videos/app-*.mp4`)를 한 번씩만 써요. 같은 화면이 또 필요하면 `Motion.tsx`의 작은 그림을 써요.
- 스크롤에 따라 바뀌는 배경색은 `app/page.tsx`의 `data-bg`(day, dawn, dusk, night)로 정해요.
- 손님과 원장님 화면은 메뉴의 손님 | 원장님 버튼으로 바꿔요(`components/who/WhoToggle.tsx`). 첫 질문 화면과 같은 아이콘(`WhoIcon.tsx`)을 써요.
- 네일샵 주인은 ‘원장님’으로 불러요. 서비스 이름 ‘파츠 사장님 센터’만 예외예요.
- 말투: 손님 화면과 블로그 글은 ‘~해요’, 원장님 화면과 팀, 소식은 ‘~합니다’로 써요. 제목은 ‘다른 시간 제안’처럼 내용을 그대로 말하는 짧은 말로 써요. ‘A는 파츠가, B는 원장님이’ 같은 대구, ‘저절로’, ‘~만 하면 끝’, ‘한눈에’ 같은 말은 쓰지 않아요 (2026-12-22 결정).
- 정산은 "정한 주기(주 또는 월)에 맞춰"라고 써요. 요일은 적지 않아요 (2026-12-20 결정).
- ‘입점 바로가기’ 버튼은 모두 파츠 파트너 웹으로 가요(`lib/constants.ts`의 `PARTNER_SIGNUP_URL`).
- 떠 있는 문의 도우미는 `components/site/ChatHelper.tsx`예요. AI가 아니라 `lib/faq.ts`의 `keys` 낱말로 답을 찾고, 못 찾으면 카톡 채널로 넘겨요.
- 새 디자인의 크기는 rem으로 적어요. PC에서는 `app/globals.css`가 전체를 90%로 줄이고, 상단 메뉴와 문의 도우미만 px라서 그대로예요.
- `main`의 네일 가이드(`/guide`), 팀 소개(`/team`), RSS, SEO 변경을 합쳐 둔 상태예요.

### 아직 정해야 할 것

- [ ] `/blog`(글: `lib/blog.ts`)와 `/guide`(글: `lib/guides.ts`)는 역할이 같은 블로그예요. 어느 주소와 디자인으로 합칠지
