import SiteNav from "@/components/site/SiteNav";
import TasteTest from "@/components/site/TasteTest";
import PartnerSection from "@/components/site/PartnerSection";
import OpenChat from "@/components/site/OpenChat";
import FaqSection from "@/components/site/FaqSection";
import BlogPicks from "@/components/blog/BlogPicks";
import SiteFooter from "@/components/site/SiteFooter";
import HeroField from "@/components/try/b/HeroField";
import MorphPill from "@/components/try/MorphPill";
import ServiceMotions from "@/components/try/ServiceMotions";

export const metadata = { title: "시안 B 풍경" };

// Candidate B — cinematic meadow of nail-tip flowers, day and night (Spring, Aster).
export default function CandidateB() {
  return (
    <>
      <SiteNav />
      <main className="font-pretendard bg-[linear-gradient(180deg,#fbeef2_0%,#fbf8f8_40%)]">
        <HeroField />
        <section id="guest" aria-labelledby="flow-b" className="px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto flex max-w-[1280px] flex-col items-center text-center">
            <h2 id="flow-b" className="text-[34px] leading-[1.15] font-[700] tracking-[-0.06em] break-keep text-brand-ink md:text-[56px]">
              마음에 드는 디자인 하나면
              <br />
              예약까지 이어져요
            </h2>
            <div className="mt-14">
              <MorphPill />
            </div>
          </div>
        </section>
        <ServiceMotions layout="rail" heading="앱 안에서는 이렇게 움직여요" />
        <TasteTest />
        <PartnerSection />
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
