import type { Metadata } from "next";
import SubpageShell, { Breadcrumbs, JsonLd } from "@/components/SubpageShell";
import { TEAM } from "@/lib/team";
import { SITE_NAME_KO, SITE_URL } from "@/lib/constants";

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

export default function TeamPage() {
  return (
    <SubpageShell>
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ name: "홈", href: "/" }, { name: TITLE }]} />

      {/* Header — same eyebrow + heading pattern as the home FAQ section */}
      <header className="mt-10 text-center md:mt-14">
        <p className="text-[15px] font-bold tracking-[3px] text-brand-pink md:text-[17px]">TEAM</p>
        <h1 className="mt-3 break-keep text-[30px] font-bold leading-[1.3] tracking-[-0.02em] text-iron-900 md:text-[44px]">
          <span className="bg-gradient-to-r from-brand-pink to-brand-pill bg-clip-text text-transparent">
            파츠
          </span>
          를 만드는 사람들
        </h1>
        <p className="mt-3 break-keep text-[16px] font-light leading-[1.6] text-iron-600 md:text-[19px]">
          네일 취향을 찾는 가장 쉬운 방법을 고민하고 있어요.
        </p>
      </header>

      <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3 md:mt-14">
        {TEAM.map((m) => (
          <li
            key={m.name}
            className="group relative overflow-hidden rounded-[20px] border border-iron-200 bg-white shadow-[0_1px_2px_rgba(21,23,61,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_rgba(21,23,61,0.18)]"
          >
            {/* Soft brand band behind the avatar */}
            <div
              aria-hidden="true"
              className="h-20 bg-gradient-to-br from-brand-blush via-[#f6dbe5] to-[#e9e3f5]"
            />
            <div className="-mt-12 flex flex-col items-center px-5 pb-7 text-center">
              {/* White ring + soft shadow so the photo / default avatar stands off the band */}
              <div className="rounded-full bg-white p-1 shadow-[0_10px_28px_-10px_rgba(21,23,61,0.35)]">
                {m.image ? (
                  <img
                    src={m.image}
                    alt={`${m.name} 사진`}
                    className="size-24 rounded-full object-cover"
                  />
                ) : (
                  // Default gradient avatar from the PATZ app (see lib/team.ts).
                  <img
                    src={`/team/avatar-${m.avatar}.svg`}
                    alt=""
                    aria-hidden="true"
                    className="size-24 rounded-full"
                  />
                )}
              </div>

              <p className="mt-4 flex items-center gap-2 text-[20px] font-bold tracking-[-0.3px] text-iron-900">
                {m.name}
                {m.role && (
                  <span className="rounded-full bg-brand-pink/10 px-2.5 py-0.5 text-[13px] font-semibold tracking-normal text-brand-pink">
                    {m.role}
                  </span>
                )}
              </p>
              <p className="mt-3 flex items-center gap-1.5 break-keep text-[14px] text-iron-500">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 10 12 5 2 10l10 5 10-5z" />
                  <path d="M6 12v5c3 2 9 2 12 0v-5" />
                </svg>
                {m.affiliation}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </SubpageShell>
  );
}
