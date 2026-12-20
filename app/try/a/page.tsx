import SiteNav from "@/components/site/SiteNav";
import TasteTest from "@/components/site/TasteTest";
import OpenChat from "@/components/site/OpenChat";
import FaqSection from "@/components/site/FaqSection";
import BlogPicks from "@/components/blog/BlogPicks";
import SiteFooter from "@/components/site/SiteFooter";
import HeroEditorial from "@/components/try/a/HeroEditorial";
import DotReel from "@/components/try/a/DotReel";
import MorphPill from "@/components/try/MorphPill";
import ServiceMotions from "@/components/try/ServiceMotions";

export const metadata = { title: "시안 A 에디토리얼 타입" };

// Candidate A — editorial type on warm paper (Alive, Liquid Type, Cybertruck, motion reel).
export default function CandidateA() {
  return (
    <>
      <SiteNav />
      <main className="font-pretendard bg-[#f6f3ee]">
        <HeroEditorial />
        <section id="guest" aria-labelledby="flow-a" className="px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center text-center">
            <p className="font-mono text-[12px] tracking-[0.14em] text-brand-pink">예약 한 건의 흐름</p>
            <h2 id="flow-a" className="mt-3 text-[36px] leading-[1.15] font-[700] tracking-[-0.06em] break-keep text-brand-ink md:text-[60px]">
              고르고, 요청하고, 확정까지
            </h2>
            <div className="mt-14">
              <MorphPill />
            </div>
          </div>
        </section>
        <ServiceMotions heading="앱 안에서는 이렇게 움직여요" />
        <DotReel />
        <TasteTest />
        <OpenChat />
        <FaqSection />
      </main>
      <div className="font-pretendard">
        <BlogPicks />
        <SiteFooter />
      </div>
    </>
  );
}
