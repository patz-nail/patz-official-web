"use client";

import { useEffect, useRef, useState } from "react";
import { ThinkingOrb } from "thinking-orbs";
import Phone from "./Phone";
import Cta from "./Cta";
import { APP_STORE_URL } from "@/lib/constants";
import { APP_EXPLORE, APP_FILTER, APP_HOME, APP_SHOP, APP_TASTE } from "@/lib/figma-assets";

// Guest features. Desktop: text steps scroll on the left while one sticky phone
// swaps screens on the right. Mobile: each step carries its own screenshot.
// Two steps carry a thinking-orbs status (MIT, Jakub Antalík): `shaping` while the taste
// takes form from the picks, `searching` while nearby shops are found.
type Step = {
  tag: string;
  title: string;
  body: string;
  src: string;
  alt: string;
  orb?: { state: "shaping" | "searching"; label: string };
};

const STEPS: Step[] = [
  {
    tag: "취향 찾기",
    title: "좋아하는 디자인 5개면 충분해요",
    body: "처음에 마음에 드는 네일을 5개까지 고르면 파츠가 취향을 찾아요. 쓸수록 추천이 취향에 더 가까워져요.",
    src: APP_TASTE,
    alt: "취향 찾기 화면: 좋아하는 네일 디자인을 고르는 온보딩",
    orb: { state: "shaping" as const, label: "취향을 찾고 있어요" },
  },
  {
    tag: "맞춤 추천",
    title: "내 취향 디자인이 홈에 모여요",
    body: "내가 고른 디자인과 비슷한 네일, 파츠가 뽑은 이달의 아트를 홈에서 바로 봐요.",
    src: APP_HOME,
    alt: "홈 화면: 취향 저격 디자인과 파츠 선정 이달의 아트",
  },
  {
    tag: "탐색",
    title: "마음에 들면 바로 저장해요",
    body: "탐색 탭에서 네일 사진을 넘겨 보다가 마음에 드는 디자인을 저장해 둬요.",
    src: APP_EXPLORE,
    alt: "탐색 탭: 네일 디자인 사진이 모여 있는 화면",
  },
  {
    tag: "세부 필터",
    title: "원하는 조건으로 골라 봐요",
    body: "프렌치 & 마블 & 오로라까지, 시술 종류와 스타일로 좁혀서 찾아요.",
    src: APP_FILTER,
    alt: "필터 화면: 시술 종류와 스타일을 고르는 모습",
  },
  {
    tag: "내 주변 샵",
    title: "그 디자인을 하는 샵까지",
    body: "가까운 네일샵을 지도에서 거리순으로 보고, 마음에 드는 상품으로 예약을 요청해요.",
    src: APP_SHOP,
    alt: "샵 화면: 예약할 수 있는 상품과 가격, 걸리는 시간",
    orb: { state: "searching" as const, label: "가까운 샵을 찾고 있어요" },
  },
];

export default function GuestSection() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="guest" aria-labelledby="guest-title" className="scroll-mt-24 px-5 pb-24 md:px-10 md:pb-40">
      <div className="mx-auto max-w-[1280px]">
        <h2 id="guest-title" className="text-[40px] leading-[1.08] font-[450] tracking-[-0.05em] break-keep text-brand-ink md:text-[80px]">
          고를수록
          <br />
          내 취향에 가까워져요
        </h2>

        <div className="mt-12 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-20">
          <ol className="flex flex-col gap-16 md:gap-0">
            {STEPS.map((s, i) => (
              <li
                key={s.tag}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className="md:flex md:min-h-[70vh] md:items-center"
              >
                <div className={`transition-opacity duration-300 md:max-w-[440px] ${active === i ? "md:opacity-100" : "md:opacity-35"}`}>
                  <p className="flex items-center gap-3 text-[15px] font-semibold text-brand-pink">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-pink text-[13px] text-white tabular-nums">{i + 1}</span>
                    {s.tag}
                  </p>
                  <h3 className="mt-5 text-[26px] font-[550] tracking-[-0.035em] break-keep text-brand-ink md:text-[36px]">{s.title}</h3>
                  <p className="mt-3 text-[16px] leading-[1.7] break-keep text-iron-600 md:text-[18px]">{s.body}</p>
                </div>
                <div className="relative mt-8 flex justify-center rounded-[28px] bg-nude pt-16 pb-10 md:hidden">
                  {s.orb && (
                    <p className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/80 py-1 pr-3 pl-1 text-[13px] font-medium text-brand-ink">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-ink">
                        <ThinkingOrb state={s.orb.state} size={20} theme="dark" aria-label={s.orb.label} />
                      </span>
                      {s.orb.label}
                    </p>
                  )}
                  <Phone src={s.src} alt={s.alt} className="w-[200px]" />
                </div>
              </li>
            ))}
          </ol>

          <div className="hidden md:block">
            <div className="sticky top-[12vh] flex h-[76vh] items-center justify-center rounded-[36px] bg-nude">
              {STEPS.map((s, i) =>
                s.orb ? (
                  <p
                    key={s.tag}
                    aria-hidden={active !== i}
                    className="absolute top-6 left-6 z-10 flex items-center gap-2.5 rounded-full bg-white/80 py-1.5 pr-4 pl-1.5 text-[14px] font-medium text-brand-ink shadow-[0_8px_24px_-12px_rgb(21_23_61/0.3)] backdrop-blur-md transition-opacity duration-300"
                    style={{ opacity: active === i ? 1 : 0 }}
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-ink">
                      <ThinkingOrb state={s.orb.state} size={20} theme="dark" paused={active !== i} aria-label={s.orb.label} />
                    </span>
                    {s.orb.label}
                  </p>
                ) : null,
              )}
              <div className="relative w-[280px]">
                {STEPS.map((s, i) => (
                  <div
                    key={s.tag}
                    aria-hidden={active !== i}
                    className="transition-[opacity,filter,transform] duration-500 ease-[var(--ease-out)] [&:not(:first-child)]:absolute [&:not(:first-child)]:inset-0"
                    style={{
                      opacity: active === i ? 1 : 0,
                      filter: active === i ? "blur(0px)" : "blur(6px)",
                      transform: active === i ? "scale(1)" : "scale(0.97)",
                    }}
                  >
                    <Phone src={s.src} alt={s.alt} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex justify-center md:mt-8">
          <Cta href={APP_STORE_URL} icon="apple" size="lg">
            App Store에서 받기
          </Cta>
        </div>
      </div>
    </section>
  );
}
