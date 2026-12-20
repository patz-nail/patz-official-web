import Gate from "@/components/who/Gate";
import Apply from "@/components/who/Apply";
import SiteNav from "@/components/site/SiteNav";
import SiteHero from "@/components/site/SiteHero";
import TasteTest from "@/components/site/TasteTest";
import GuestSection from "@/components/site/GuestSection";
import PartnerSection from "@/components/site/PartnerSection";
import OpenChat from "@/components/site/OpenChat";
import FaqSection from "@/components/site/FaqSection";
import BlogPicks from "@/components/blog/BlogPicks";
import SiteFooter from "@/components/site/SiteFooter";
import {
  SITE_URL,
  SITE_NAME,
  SITE_NAME_KO,
  SITE_DESCRIPTION,
  APP_STORE_URL,
  BUSINESS,
  INSTAGRAM_URL,
  LOGO_MARK,
} from "@/lib/constants";
import { FAQ_ITEMS } from "@/lib/faq";

// Structured data (JSON-LD). Drives rich results for search engines and gives
// generative answer engines (GEO) an explicit, machine-readable description of
// what PATZ is, who publishes it, and the FAQ — mirrored from the visible page.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: SITE_NAME_KO,
      url: SITE_URL,
      logo: `${SITE_URL}${LOGO_MARK}`,
      sameAs: [INSTAGRAM_URL, APP_STORE_URL],
      // Business details join the graph once they are filled in lib/constants.ts.
      ...(BUSINESS.name && { legalName: BUSINESS.name }),
      ...(BUSINESS.ceo && { founder: { "@type": "Person", name: BUSINESS.ceo } }),
      ...(BUSINESS.regNo && { taxID: BUSINESS.regNo }),
      ...(BUSINESS.tel && { telephone: BUSINESS.tel }),
      ...(BUSINESS.address && {
        address: { "@type": "PostalAddress", streetAddress: BUSINESS.address, addressCountry: "KR" },
      }),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "ko-KR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#app`,
      name: `${SITE_NAME_KO} (${SITE_NAME})`,
      operatingSystem: "iOS",
      applicationCategory: "LifestyleApplication",
      url: SITE_URL,
      downloadUrl: APP_STORE_URL,
      installUrl: APP_STORE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "ko-KR",
      offers: {
        "@type": "Offer",
        price: 0,
        priceCurrency: "KRW",
      },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#partner`,
      name: "파츠 사장님 센터",
      serviceType: "네일샵 예약 관리",
      description:
        "네일샵이 예약 요청 승인, 스케줄, 상품 관리, 정산을 한 곳에서 처리하는 서비스예요.",
      areaServed: { "@type": "City", name: "서울" },
      provider: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}/#partner`,
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Gate ask="once" />
      <div>
        <SiteNav />
        <main>
          <div data-for="guest">
            <SiteHero />
            <TasteTest />
            <GuestSection />
            <OpenChat />
          </div>
          <div data-for="owner">
            <PartnerSection />
            <Apply />
          </div>
          <FaqSection />
        </main>
      </div>
      <BlogPicks />
      <SiteFooter />
    </>
  );
}
