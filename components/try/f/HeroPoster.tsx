import HeroTip from "@/components/site/HeroTip";
import { APP_STORE_URL, OPEN_CHAT_URL, PARTNER_SIGNUP_URL } from "@/lib/constants";

// Candidate F, product poster (the Cybertruck hero). Giant cropped type fills the
// back of a white page, the glossy 3D nail tip sits in front of it like the car,
// and a spec row runs along the bottom the way a launch page lists numbers.

const SPECS = [
  { k: "디자인", v: "취향으로 고르기" },
  { k: "희망 시간", v: "3개까지" },
  { k: "결제", v: "샵 승인 후" },
];

export default function HeroPoster() {
  return (
    <section id="top" data-tone="light" className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f3f1f4_100%)] text-brand-ink">
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col px-5 pt-28 pb-8 md:min-h-[900px] md:px-10">
        <div className="flex items-center justify-between text-[12px] font-semibold tracking-[0.3em] text-brand-ink/50">
          <span>PATZ</span>
          <span className="hidden sm:block">NAIL BOOKING</span>
          <a href={OPEN_CHAT_URL ?? "#community"} className="tracking-normal hover:text-brand-pink">
            {OPEN_CHAT_URL ? "오픈채팅 열림" : "오픈채팅 곧 열려요"}
          </a>
        </div>

        <div className="relative flex flex-1 items-center">
          <p
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[58%] text-[34vw] leading-[0.8] font-[900] tracking-[-0.06em] whitespace-nowrap text-brand-ink md:text-[330px] [animation:ed-in_1.1s_var(--ease-out)_both]"
          >
            NAIL
          </p>
          <div className="relative z-10 mx-auto w-full max-w-[880px] [animation:test-in_1s_var(--ease-out)_0.35s_both]">
            <HeroTip tone="light" big />
          </div>
        </div>

        <div className="grid gap-6 border-t border-brand-ink/10 pt-6 md:grid-cols-[1.2fr_1fr_auto] md:items-end">
          <div>
            <h1 className="text-[32px] leading-[1.1] font-[750] tracking-[-0.055em] break-keep md:text-[44px]">네일 취향이 예약이 되는 곳</h1>
            <p className="mt-2 max-w-[440px] text-[15px] leading-[1.6] break-keep text-iron-600">손님은 마음에 드는 디자인을 고르고, 샵은 그 예약을 받아요.</p>
          </div>
          <dl className="grid grid-cols-3 gap-4">
            {SPECS.map((s) => (
              <div key={s.k}>
                <dt className="text-[12px] text-iron-500">{s.k}</dt>
                <dd className="mt-1 text-[16px] font-semibold tracking-[-0.03em] break-keep md:text-[18px]">{s.v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex gap-2">
            <a href={PARTNER_SIGNUP_URL ?? "#partner"} className="press inline-flex h-12 items-center rounded-full border border-brand-ink/20 px-5 text-[14px] font-semibold whitespace-nowrap hover:border-brand-ink">
              {PARTNER_SIGNUP_URL ? "입점 신청" : "사장님 센터"}
            </a>
            <a href={APP_STORE_URL} className="press inline-flex h-12 items-center rounded-full bg-brand-ink px-6 text-[14px] font-semibold whitespace-nowrap text-white hover:bg-brand-pink">
              앱 받기
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
