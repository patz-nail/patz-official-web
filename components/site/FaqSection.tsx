import { GUEST_FAQ, PARTNER_FAQ, type FaqItem } from "@/lib/faq";

// Each visitor sees their own side (data-for). Both lists are rendered in full (native <details>, no JS) so every answer is in
// the HTML for search and answer engines; FAQPage JSON-LD mirrors the same data.
function List({ items }: { items: FaqItem[] }) {
  return (
    <div>
      <div className="divide-y divide-brand-ink/10 border-y border-brand-ink/10">
        {items.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-[16px] font-semibold text-brand-ink md:text-[17px]">
              {f.q}
              <span
                aria-hidden="true"
                className="relative h-4 w-4 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-[1.5px] before:w-4 before:-translate-y-1/2 before:bg-current after:absolute after:top-0 after:left-1/2 after:h-4 after:w-[1.5px] after:-translate-x-1/2 after:bg-current after:transition-transform after:duration-200 group-open:after:scale-y-0"
              />
            </summary>
            <p className="pb-5 pr-8 text-[15px] leading-[1.75] break-keep text-iron-600 md:text-[16px]">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export default function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 px-5 pb-24 md:px-10 md:pb-40">
      <div className="mx-auto grid max-w-[1280px] gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
        <h2 id="faq-title" className="text-[40px] leading-[1.08] font-[450] tracking-[-0.05em] break-keep text-brand-ink md:text-[72px]">
          자주 묻는 질문
        </h2>
        <div data-for="guest">
          <List items={GUEST_FAQ} />
        </div>
        <div data-for="owner">
          <List items={PARTNER_FAQ} />
        </div>
      </div>
    </section>
  );
}
