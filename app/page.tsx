import { JsonLd } from "@/components/SubpageShell";
import { Every, Voices } from "@/components/try/next/Every";
import { Ask, Fit, Fold, Gather, Know, Stream, Versus } from "@/components/try/next/More";
import NextShell from "@/components/try/next/NextShell";
import { EndQ, FillQ, HeroQ, RingsQ, SplashQ, StepsQ } from "@/components/try/next/Q";
import { FeatR } from "@/components/try/next/R";
import {
  APP_STORE_URL,
  BUSINESS,
  INSTAGRAM_URL,
  LOGO_MARK,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_NAME_KO,
  SITE_URL,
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

// The main page. One side shows at a time: guests by day, owners by night.
// data-bg says which part of the sky a block stands in.
export default function Home() {
  return (
    <>
    <JsonLd data={jsonLd} />
    <NextShell
      theme={{ bg: "#ffffff", fg: "#15173d", ac: "#e8175d" }}
      splash={<SplashQ />}
      after={1.65}
      index={{
        guest: [["top", "처음"], ["guest", "이용 방법"], ["ask", "예약 요청"], ["versus-guest", "달라지는 점"], ["know", "가기 전에"], ["all-guest", "기능"], ["faq", "질문"]],
        owner: [["partner", "처음"], ["voice-owner", "후기"], ["feat", "이용 방법"], ["flow", "예약 흐름"], ["gather", "예약 모으기"], ["versus-owner", "달라지는 점"], ["all-owner", "기능"], ["fit", "우리 샵에 맞을까"], ["join", "입점 방법"], ["faq-owner", "질문"]],
      }}
      guest={<>
        <div data-bg="day"><HeroQ who="guest" /><FillQ text="예쁜 네일을 저장해 두고도 어느 샵에서 하는지 몰라 미뤘다면, 이제 사진에서 바로 예약하세요." /></div>
        <div data-bg="dawn"><Fold who="guest" /></div>
        <div data-bg="day"><RingsQ who="guest" /></div>
        <div data-bg="dawn"><Ask /><Versus who="guest" /></div>
        <div data-bg="day"><Know /><Every who="guest" /></div>
      </>}
      owner={<>
        <div data-bg="night"><HeroQ who="owner" /><Voices /><FillQ text="시술하다 말고 답장하지 않아도 돼요. 예약 요청과 일정, 매출까지 파츠가 한곳에 정리해 둘게요." /></div>
        <div data-bg="dusk"><Fold who="owner" /></div>
        <div data-bg="night"><StepsQ who="owner" /><Stream /></div>
        <div data-bg="dusk"><Gather /></div>
        <div data-bg="dawn"><Versus who="owner" /><FeatR /><Every who="owner" /></div>
        <div data-bg="dusk"><Fit /></div>
      </>}
      end={{ guest: <EndQ who="guest" />, owner: <EndQ who="owner" /> }}
    />
    </>
  );
}
