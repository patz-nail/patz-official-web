import { articleCard } from "@/lib/articleCard";
import { GUIDES, getGuide } from "@/lib/guides";
import { OG_SIZE } from "@/lib/og";

// One 1200×630 picture per guide. The title and the cover photo come from lib/guides.ts, so a new guide gets one by itself.
export const alt = "파츠 네일 가이드";
export const size = OG_SIZE;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const guide = getGuide((await params).slug);
  return articleCard({ label: "네일 가이드", title: guide?.title ?? "파츠 네일 가이드", picture: guide ? `guide/${guide.cover.src}.webp` : "3d/search.webp", photo: Boolean(guide) });
}
