import SiteNav from "@/components/site/SiteNav";
import TasteTest from "@/components/site/TasteTest";
import PartnerSection from "@/components/site/PartnerSection";
import OpenChat from "@/components/site/OpenChat";
import FaqSection from "@/components/site/FaqSection";
import BlogPicks from "@/components/blog/BlogPicks";
import SiteFooter from "@/components/site/SiteFooter";
import HeroMorph from "@/components/try/d/HeroMorph";
import ServiceMotions from "@/components/try/ServiceMotions";

export const metadata = { title: "시안 D 제품 데모" };

// Candidate D — product first: one black shape morphs through the booking (motion video 1).
export default function CandidateD() {
  return (
    <div className="font-pretendard">
      <SiteNav />
      <main className="bg-pearl">
        <HeroMorph />
        <div id="guest">
          <ServiceMotions heading="앱 안에서는 이렇게 움직여요" />
        </div>
        <TasteTest />
        <PartnerSection />
        <OpenChat />
        <FaqSection />
      </main>
      <BlogPicks />
      <SiteFooter />
    </div>
  );
}
