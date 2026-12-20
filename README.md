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

**사이트에는 예약금, 노쇼, 환불 규정과 금액을 보여 주지 않아요** (2026-12-20 결정, 손님과 원장님 화면 모두). 아래 표는 팀 내부 기준이고, 손님에게는 앱 결제 화면에서 안내해요.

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

## 리브랜딩 (`rebrand` 브랜치)

- 홈(`/`)은 리브랜딩 디자인이고, 다음 디자인의 본판은 `/try/q`예요. R·S·T에서 고른 부분을 Q에 합쳤고, `/try/r` ~ `/try/t`는 비교용으로만 남아 있어요. `/try/g` ~ `/try/p`는 2026-12-20에 지웠어요.
- 글꼴은 모든 페이지가 Pretendard, 자간은 -2%예요. `app/globals.css`에서 한 번에 정하니 컴포넌트에 자간을 따로 쓰지 않아요.
- 기능 목록은 `components/try/next/Every.tsx`에 있어요. 앱에서 이미 되는 것만 적고, 준비 중인 기능은 ‘곧 지원’을 붙여요. 카카오톡 알림톡은 나오는 날 표시를 떼요. 네이버 예약 자동 연동도 같은 표시예요.
- **후기는 아직 예시예요.** `lib/reviews.ts`의 글은 지어낸 것이라 화면에 ‘예시’ 표시가 붙어요. 실제 사이트로 내보내기 전에 동의받은 진짜 후기로 바꾸고 `demo`를 지우거나, 섹션을 빼 주세요.
- 메인의 팀 소개는 `/team`과 같은 `lib/team.ts`를 써요. 한 번만 고치면 둘 다 바뀌어요.
- 입체 손과 아이콘(`public/3d/*.webp`)은 힉스필드로 만든 같은 재질의 그림이에요. 손 순서는 `More.tsx`의 `ASKS`에 있어요. 새로 만들 때는 배경을 투명하게 뽑아 정사각형 webp로 넣어요.
- 본판에서는 앱 화면 녹화(`public/videos/app-*.mp4`)를 한 번씩만 써요. 같은 화면이 또 필요하면 `Motion.tsx`의 작은 그림을 써요.
- 스크롤에 따라 바뀌는 배경색은 `/try/*/page.tsx`의 `data-bg`(day, dawn, dusk, night)로 정해요.
- 손님과 사장님 화면은 메뉴의 손님 | 사장님 버튼으로 바꿔요(`components/who/WhoToggle.tsx`). 첫 질문 화면과 같은 아이콘(`WhoIcon.tsx`)을 써요.
- 정산은 "정한 주기(주 또는 월)에 맞춰"라고 써요. 요일은 적지 않아요 (2026-12-20 결정).
- 입점 신청 양식은 `components/who/Apply.tsx`예요. `#apply`로 가는 링크를 누르면 팝업으로 떠요. 아직 받는 곳이 없어서 아무것도 보내지 않아요.
- `main`의 네일 가이드(`/guide`), 팀 소개(`/team`), RSS, SEO 변경을 합쳐 둔 상태예요.

### 아직 정해야 할 것

- [ ] 입점 신청을 어디로 받을지. 정해지면 `lib/constants.ts`의 `PARTNER_APPLY_ENDPOINT`에 넣기. 이름과 연락처를 받으니 개인정보 처리방침도 함께 확인
- [ ] `/blog`(글: `lib/blog.ts`)와 `/guide`(글: `lib/guides.ts`)는 역할이 같은 블로그예요. 어느 주소와 디자인으로 합칠지
- [ ] `/guide`, `/team`은 아직 예전 메뉴와 푸터(`components/Nav.tsx`, `components/Footer.tsx`)를 써요. 새 디자인으로 바꾸기
