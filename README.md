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

사이트에 환불 관련 문구를 쓸 때는 이 기준을 따라 주세요.

| 취소 시점 | 환불 |
| --- | --- |
| 예약 시간 24시간 전까지 | 100% |
| 24시간 이내, 방문 전날 | 80% |
| 방문 당일 | 50% |
| 노쇼 | 환불 없음 |

- 비율은 손님이 **결제한 전체 금액**에 적용해요. 전체 입점은 시술 금액 전체, 세미 입점은 예약금이 기준이에요.
- 예: 내일 오후 3시 예약이면 오늘 오후 2시 취소는 100%, 오늘 오후 4시 취소는 80%, 내일 취소는 50%예요.

기준이 바뀌면 함께 고칠 곳: `lib/blog.ts`(`nail-deposit-refund`, `nail-shop-reduce-no-show`), `lib/faq.ts`, `components/site/PartnerSection.tsx`, `public/llms.txt`

### 아직 정해야 할 것

- [ ] 노쇼 금액을 원장님께 정산할지, 파츠가 가질지. 정해질 때까지 사이트에 "원장님께 정산"이라고 쓰지 않아요.
- [ ] 전날 취소의 20%, 당일 취소의 50%를 누가 가질지
- [ ] 앱 결제 화면과 이용약관의 환불 규정이 위 기준과 같은지 확인

## 리브랜딩 (`rebrand` 브랜치)

- 홈(`/`)은 리브랜딩 디자인이고, 비교용 시안은 `/try/a` ~ `/try/f`에 있어요.
- `main`의 네일 가이드(`/guide`), 팀 소개(`/team`), RSS, SEO 변경을 합쳐 둔 상태예요.

### 아직 정해야 할 것

- [ ] `/blog`(글: `lib/blog.ts`)와 `/guide`(글: `lib/guides.ts`)는 역할이 같은 블로그예요. 어느 주소와 디자인으로 합칠지
- [ ] `/guide`, `/team`은 아직 예전 메뉴와 푸터(`components/Nav.tsx`, `components/Footer.tsx`)를 써요. 새 디자인으로 바꾸기
