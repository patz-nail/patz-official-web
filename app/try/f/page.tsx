import SiteNav from "@/components/site/SiteNav";
import TasteTest from "@/components/site/TasteTest";
import PartnerSection from "@/components/site/PartnerSection";
import OpenChat from "@/components/site/OpenChat";
import FaqSection from "@/components/site/FaqSection";
import BlogPicks from "@/components/blog/BlogPicks";
import SiteFooter from "@/components/site/SiteFooter";
import HeroPoster from "@/components/try/f/HeroPoster";
import ServiceMotions from "@/components/try/ServiceMotions";

export const metadata = { title: "시안 F 제품 포스터" };

// Candidate F — product poster: giant type behind a 3D gel tip, spec row (Cybertruck).
export default function CandidateF() {
  return (
    <div className="font-pretendard">
      <SiteNav />
      <main className="bg-pearl">
        <HeroPoster />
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
