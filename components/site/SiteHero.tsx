import PolishText from "./PolishText";
import HeroDemo from "./HeroDemo";
import HeroWords from "./HeroWords";
import HeroTip from "./HeroTip";
import MetalDownload from "./MetalDownload";
import { OPEN_CHAT_URL, PARTNER_SIGNUP_URL } from "@/lib/constants";

// Four hero treatments are kept so they can be compared; flip HERO to switch.
// "tip":    headline left, one 3D gel nail tip right whose finish morphs (three.js).
// "words":  centred headline whose style word rolls (프렌치가 → 크롬이 → …), each in its finish.
// "demo":   headline left, a live guest ↔ owner booking demo on two phones (n8n / illos).
// "polish": centred headline filled with moving polish (ThreeUI Liquid Form in the letters).
const HERO: "tip" | "words" | "demo" | "polish" = "demo";

const HEADLINE = ["네일 취향이", "예약이 되는 곳"];

function News() {
  return (
    <a
      href={OPEN_CHAT_URL ?? "#community"}
      className="relative z-50 inline-flex items-center gap-2 rounded-full bg-white/10 py-1.5 pr-4 pl-1.5 text-[13px] text-white/85 ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-white/15"
    >
      <span className="rounded-full bg-brand-pink px-2.5 py-0.5 text-[12px] font-semibold text-white">새 소식</span>
      {OPEN_CHAT_URL ? "파츠 오픈채팅방이 열렸어요" : "파츠 오픈채팅방이 곧 열려요"}
    </a>
  );
}

function Actions({ center }: { center?: boolean }) {
  return (
    // no z-index here: a stacking context would stop the metal button screen-blending onto the lacquer
    <div className={`relative mt-8 flex flex-col gap-3 sm:flex-row ${center ? "items-center" : "items-center md:items-start md:justify-start"}`}>
      <MetalDownload />
      <a
        href={PARTNER_SIGNUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="press inline-flex h-14 items-center rounded-full px-6 text-[16px] font-semibold text-white/85 underline decoration-white/25 underline-offset-[6px] hover:text-white hover:decoration-white"
      >
        입점 바로가기
      </a>
    </div>
  );
}

const SUB = "손님은 마음에 드는 디자인을 고르고, 샵은 그 예약을 받아요.";

export default function SiteHero() {
  return (
    <section id="top" className="relative isolate overflow-hidden rounded-b-[32px] bg-brand-ink text-white md:rounded-b-[48px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_45%,rgb(232_23_93/0.16),transparent_70%)]" />

      {HERO === "tip" ? (
        <div className="mx-auto grid min-h-[100svh] max-w-[1280px] items-center gap-6 px-5 pt-28 pb-16 md:min-h-[860px] md:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] md:gap-10 md:px-10">
          <div className="order-2 text-center md:order-1 md:text-left">
            <News />
            <h1 className="mt-8 text-[48px] leading-[1.06] font-[450] tracking-[-0.055em] break-keep md:text-[88px]">
              <span className="block text-white/60">{HEADLINE[0]}</span>
              <span className="block">{HEADLINE[1]}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-[400px] text-[17px] leading-[1.6] break-keep text-white/70 md:mx-0 md:text-[19px]">{SUB}</p>
            <Actions />
          </div>
          <div className="order-1 md:order-2">
            <HeroTip />
          </div>
        </div>
      ) : HERO === "words" ? (
        <div className="mx-auto flex min-h-[100svh] max-w-[1280px] flex-col items-center justify-center px-5 pt-24 pb-14 text-center md:min-h-[860px] md:px-10">
          <News />
          <HeroWords className="mt-12 text-[52px] leading-[1.12] font-[550] tracking-[-0.05em] break-keep md:mt-16 md:text-[120px]" />
          <p className="mt-10 max-w-[440px] text-[17px] leading-[1.6] break-keep text-white/70 md:text-[19px]">{SUB}</p>
          <Actions center />
        </div>
      ) : HERO === "demo" ? (
        <div className="mx-auto grid min-h-[100svh] max-w-[1280px] items-center gap-14 px-5 pt-28 pb-16 md:min-h-[860px] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:px-10">
          <div className="text-center md:text-left">
            <News />
            <h1 className="mt-8 text-[48px] leading-[1.06] font-[450] tracking-[-0.055em] break-keep md:text-[80px]">
              <span className="block text-white/60">{HEADLINE[0]}</span>
              <span className="block">{HEADLINE[1]}</span>
            </h1>
            <p className="mx-auto mt-6 max-w-[400px] text-[17px] leading-[1.6] break-keep text-white/70 md:mx-0 md:text-[19px]">{SUB}</p>
            <Actions />
          </div>
          <HeroDemo />
        </div>
      ) : (
        <div className="mx-auto flex min-h-[100svh] max-w-[1280px] flex-col items-center justify-center px-5 pt-24 pb-14 text-center md:min-h-[860px] md:px-10">
          <News />
          <div className="my-14 flex w-full justify-center md:my-20">
            <PolishText lines={HEADLINE} className="text-[56px] leading-[1.02] font-[650] tracking-[-0.055em] break-keep md:text-[136px]" />
          </div>
          <p className="relative z-50 max-w-[440px] text-[17px] leading-[1.6] break-keep text-white/70 md:text-[19px]">{SUB}</p>
          <Actions center />
        </div>
      )}
    </section>
  );
}
