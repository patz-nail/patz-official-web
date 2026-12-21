import { GUEST_FAQ, PARTNER_FAQ } from "@/lib/faq";
import type { Side } from "./content";

// Both sides stay in the HTML; a link to #faq works from either.
export default function Faq({ who }: { who: Side }) {
  return (
    <section id={who === "guest" ? "faq" : "faq-owner"} className={"fq is-split"}>
      <h2 className="fq-h">자주 묻는 질문</h2>
      <div className="fq-sets">
        <div className="fq-list">{(who === "guest" ? GUEST_FAQ : PARTNER_FAQ).map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </div>
    </section>
  );
}
