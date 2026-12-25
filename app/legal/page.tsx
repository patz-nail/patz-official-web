import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/SubpageShell";
import "@/components/legal/legal.css";
import { SHARE_IMAGE } from "@/lib/constants";
import { LEGAL_DOCS } from "@/lib/legal";

const TITLE = "약관과 정책";
const DESCRIPTION = "파츠(PATZ)의 이용약관과 개인정보 처리방침을 모아 둔 곳입니다.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/legal" },
  openGraph: { type: "website", url: "/legal", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

export default function LegalPage() {
  return (
    <Frame read>
      <main className="bp lg">
        <h1>{TITLE}</h1>
        <ul className="lg-list">
          {LEGAL_DOCS.map((d) => (
            <li key={d.slug}>
              <Link href={`/legal/${d.slug}`}>
                <h2>{d.title}</h2>
                <p>{d.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </Frame>
  );
}
