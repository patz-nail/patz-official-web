import Link from "next/link";
import type { ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

// Shared frame for content pages (guides, etc.): the fixed dark Nav needs a dark
// band behind it, and the footer keeps the same dark gradient panel as the home page.
export default function SubpageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <div className="h-14 bg-brand-ink md:h-16" aria-hidden="true" />
      <main className="mx-auto w-full max-w-[760px] px-5 pb-20 pt-10 md:pb-28 md:pt-16">
        {children}
      </main>
      <div className="bg-gradient-to-b from-brand-ink to-[#040021]">
        <Footer />
      </div>
    </>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="breadcrumb" className="text-[13px] text-iron-500 md:text-[14px]">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-iron-900">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-iron-700">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
