import SiteNav from "@/components/site/SiteNav";
import TasteTest from "@/components/site/TasteTest";
import PartnerSection from "@/components/site/PartnerSection";
import OpenChat from "@/components/site/OpenChat";
import FaqSection from "@/components/site/FaqSection";
import BlogPicks from "@/components/blog/BlogPicks";
import SiteFooter from "@/components/site/SiteFooter";
import HeroDots from "@/components/try/e/HeroDots";
import ServiceMotions from "@/components/try/ServiceMotions";

export const metadata = { title: "시안 E 도트 릴" };

// Candidate E — motion reel: dots re-form into sphere, nail, calendar, PATZ (motion video 2).
export default function CandidateE() {
  return (
    <div className="font-pretendard">
      <SiteNav />
      <main className="bg-pearl">
        <HeroDots />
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
