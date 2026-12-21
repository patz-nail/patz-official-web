import type { Metadata } from "next";
import { Frame, JsonLd } from "@/components/SubpageShell";
import { TEAM } from "@/lib/team";
import { INSTAGRAM_URL, KAKAO_CHAT_URL, SITE_NAME_KO, SITE_URL } from "@/lib/constants";
import { fmtDate } from "@/lib/blog";
import { NEWS } from "@/lib/news";

const TITLE = "팀 소개";
const DESCRIPTION = `${SITE_NAME_KO}(PATZ)를 만드는 사람들을 소개해요.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/team" },
  openGraph: { type: "website", url: "/team", title: TITLE, description: DESCRIPTION },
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
  { icon: "search", who: "손님", h: "마음에 든 네일을 바로 받을 수 있게", p: "예쁜 네일 사진은 많은데, 어느 샵에서 하는지 몰라 저장만 해 두는 일이 많아요. 파츠에서는 사진에서 바로 예약까지 이어져요." },
  { icon: "calendar", who: "원장님", h: "시술하는 동안 손을 멈추지 않게", p: "DM과 전화에 답하느라 시술이 끊기곤 해요. 파츠는 요청을 한 장으로 모아서, 원장님은 고르기만 하면 돼요." },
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
        <p>네일 취향을 찾는 가장 쉬운 방법을 고민하고 있어요.</p>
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
          <h2>이런 불편을 줄이고 있어요</h2>
          <ul>{WHY.map((w) => (
            <li key={w.who}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/3d/${w.icon}.webp`} alt="" />
              <small>{w.who}에게</small>
              <h3>{w.h}</h3>
              <p>{w.p}</p>
            </li>
          ))}</ul>
        </section>

        <section className="tm-past">
          <h2>지금까지 걸어온 길</h2>
          <ol>{PAST.map((n) => <li key={n.title}><time dateTime={n.date}>{fmtDate(n.date!)}</time><b>{n.title}</b><p>{n.body}</p></li>)}</ol>
        </section>

        <section className="tm-hi">
          <h2>파츠 팀에게 말을 걸어 주세요</h2>
          <p>불편했던 점, 있었으면 하는 기능, 함께하고 싶은 일 모두 좋아요.</p>
          <div>
            <a className="press" href={KAKAO_CHAT_URL} target="_blank" rel="noopener noreferrer">카톡으로 이야기하기</a>
            <a className="press" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">인스타그램 보기</a>
          </div>
        </section>
      </main>
    </Frame>
  );
}
