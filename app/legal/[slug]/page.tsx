import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LegalDocView from "@/components/legal/LegalDoc";
import { Frame } from "@/components/SubpageShell";
import { SHARE_IMAGE } from "@/lib/constants";
import { LEGAL_DOCS, getLegalDoc, readLegalDoc } from "@/lib/legal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_DOCS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = getLegalDoc((await params).slug);
  if (!doc) return {};
  const url = `/legal/${doc.slug}`;
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: doc.title, description: doc.description, images: [SHARE_IMAGE] },
  };
}

export default async function LegalDocPage({ params }: Props) {
  const doc = getLegalDoc((await params).slug);
  if (!doc) notFound();
  const { date, blocks } = readLegalDoc(doc.slug);
  return (
    <Frame read>
      <main className="bp lg">
        <Link href="/legal" className="bp-back">약관과 정책</Link>
        <h1>{doc.title}</h1>
        {date && <p className="bp-by">{date}</p>}
        <LegalDocView blocks={blocks} />
      </main>
    </Frame>
  );
}
