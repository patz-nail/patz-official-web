import SiteNav from "@/components/site/SiteNav";
import TasteTest from "@/components/site/TasteTest";
import OpenChat from "@/components/site/OpenChat";
import FaqSection from "@/components/site/FaqSection";
import BlogPicks from "@/components/blog/BlogPicks";
import SiteFooter from "@/components/site/SiteFooter";
import HeroCircuit from "@/components/try/c/HeroCircuit";
import PulseNail from "@/components/try/c/PulseNail";
import MorphPill from "@/components/try/MorphPill";
import ServiceMotions from "@/components/try/ServiceMotions";

export const metadata = { title: "시안 C 다크 테크" };

// Candidate C — dark tech (NextGen, the cybernetic heart): circuits, an inverting
// lens over the headline, a wireframe nail with request pulses.
export default function CandidateC() {
  return (
    <>
      <SiteNav />
      <main className="bg-[#0a0b24] text-white">
        <HeroCircuit />
        <section id="partner" aria-labelledby="pulse-c" className="px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto grid max-w-[1280px] items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.12em] text-brand-pink">사장님</p>
              <h2 id="pulse-c" className="mt-3 text-[36px] leading-[1.12] font-[750] tracking-[-0.05em] break-keep md:text-[60px]">
                요청은 들어오는 대로,
                <br />
                승인은 버튼 하나로
              </h2>
              <p className="mt-6 max-w-[440px] text-[17px] leading-[1.65] break-keep text-white/60">
                손님이 고른 디자인과 희망 시간이 한 장의 요청으로 와요. 원장님은 시간 하나만 골라 승인하면 돼요.
              </p>
              <div className="mt-10">
                <MorphPill tone="dark" />
              </div>
            </div>
            <div className="relative aspect-square w-full overflow-hidden rounded-[32px] bg-[radial-gradient(circle_at_50%_45%,#1a1d55,#0a0b24_70%)] ring-1 ring-white/10">
              <PulseNail className="absolute inset-0 h-full w-full" />
              <span className="absolute top-4 left-5 font-mono text-[11px] tracking-[0.16em] text-white/40">LIVE REQUESTS</span>
              <span className="absolute right-5 bottom-4 font-mono text-[11px] tracking-[0.16em] text-white/40">PATZ</span>
            </div>
          </div>
        </section>
        <ServiceMotions tone="dark" heading="앱 안에서는 이렇게 움직여요" />
        <div className="bg-pearl text-brand-ink">
          <TasteTest />
          <OpenChat />
          <FaqSection />
        </div>
      </main>
      <BlogPicks />
      <SiteFooter />
    </>
  );
}
