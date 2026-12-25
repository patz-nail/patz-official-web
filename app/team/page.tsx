import type { Metadata } from "next";
import { Insta, Kakao } from "@/components/try/next/kit";
import { Frame, JsonLd } from "@/components/SubpageShell";
import { TEAM } from "@/lib/team";
import { INSTAGRAM_URL, KAKAO_CHAT_URL, SITE_NAME_KO, SITE_URL, SHARE_IMAGE } from "@/lib/constants";
import { fmtDate } from "@/lib/blog";
import { NEWS } from "@/lib/news";

const TITLE = "팀 소개";
const DESCRIPTION = `${SITE_NAME_KO}(PATZ)를 만드는 사람들을 소개합니다.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/team" },
  openGraph: { type: "website", url: "/team", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/team#page`,
      url: `${SITE_URL}/team`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "ko-KR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@id": `${SITE_URL}/#organization`,
      member: TEAM.map((m) => ({
        "@type": "Person",
        name: m.name,
        ...(m.role && { jobTitle: m.role }),
        alumniOf: m.affiliation.split(" ")[0],
        ...(m.image && { image: `${SITE_URL}${m.image}` }),
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: TITLE, item: `${SITE_URL}/team` },
      ],
    },
  ],
};

const WHY = [
  { icon: "search", who: "손님", h: "디자인을 찾아도 샵을 알기 어렵습니다", p: "마음에 드는 사진을 저장해도 어느 샵에서 하는지 몰라 예약하지 못하는 경우가 많습니다. 파츠는 디자인과 그 네일을 하는 샵을 함께 보여 드립니다." },
  { icon: "calendar", who: "원장님", h: "시술 중에는 문의에 답하기 어렵습니다", p: "DM과 전화에 답하느라 시술이 끊기는 일이 많습니다. 파츠에서는 디자인과 희망 시간이 정해진 예약 요청을 받아, 시술을 마친 뒤에 승인할 수 있습니다." },
];
// The dated items of the news page, oldest first.
const PAST = NEWS.filter((n) => n.date).reverse();

export default function TeamPage() {
  return (
    <Frame here="/team">
      <JsonLd data={jsonLd} />
      <main className="tm">
        <section>
        <h1>파츠를 만드는 사람들</h1>
        <p>네일 디자인 추천과 네일샵 예약 서비스를 만들고 있습니다.</p>
        {/* Photo first, then the drawn character, then the app's default avatar. */}
        <ul className="tm-people">{TEAM.map((m) => (
          <li key={m.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div data-photo={!!(m.image ?? m.drawing) || undefined}><img src={m.image ?? m.drawing ?? `/team/avatar-${m.avatar}.svg`} alt={m.image ? `${m.name} 사진` : ""} /></div>
            <b>{m.name}{m.role && <em>{m.role}</em>}</b>
            <span>{m.affiliation}</span>
          </li>
        ))}</ul>
        </section>

        <section className="tm-why">
          <h2>파츠가 해결하려는 문제</h2>
          <ul>{WHY.map((w) => (
            <li key={w.who}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/3d/${w.icon}.webp`} alt="" />
              <small>{w.who}</small>
              <h3>{w.h}</h3>
              <p>{w.p}</p>
            </li>
          ))}</ul>
        </section>

        <section className="tm-past">
          <h2>파츠 연혁</h2>
          <ol>{PAST.map((n) => <li key={n.title}><time dateTime={n.date}>{fmtDate(n.date!)}</time><b>{n.title}</b><p>{n.body}</p></li>)}</ol>
        </section>

        <section className="tm-hi">
          <h2>문의 및 제안</h2>
          <p>이용 중 불편한 점이나 필요한 기능, 제휴 제안을 보내 주세요.</p>
          <div>
            <a className="press" href={KAKAO_CHAT_URL} target="_blank" rel="noopener noreferrer"><Kakao />카카오톡 문의</a>
            <a className="press" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><Insta />인스타그램</a>
          </div>
        </section>
      </main>
    </Frame>
  );
}
