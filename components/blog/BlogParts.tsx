import Link from "next/link";
import { Apple, ShopPlus } from "@/components/try/next/kit";
import { BLOG_AUTHOR, type BlogCategory, type BlogPost, type BlogSection, fmtDate } from "@/lib/blog";
import { APP_STORE_URL, PARTNER_SIGNUP_URL } from "@/lib/constants";
import "./blog.css";

// 블로그 글의 모양. 네일 가이드는 GuideParts.tsx에 따로 있고, 표·목록·질문은 여기 것을 같이 쓴다.
export type Entry = { href: string; title: string; description: string; date: string; minutes: number; icon: string; category: BlogCategory };
export const fromPost = (p: BlogPost): Entry => ({ href: `/blog/${p.slug}`, title: p.title, description: p.description, date: p.date, minutes: p.minutes, icon: p.icon, category: p.category });

// 글 표지: 메인과 같은 하늘빛 그라데이션 위에 3D 아이콘 하나. 손님 글은 분홍, 원장님 글은 남색.
export function BlogCover({ icon, category }: { icon: string; category: BlogCategory }) {
  return (
    <div className="bl-cover" data-cat={category} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/3d/${icon}.webp`} alt="" />
    </div>
  );
}

export function PostCard({ entry: e, lead }: { entry: Entry; lead?: boolean }) {
  return (
    <Link href={e.href} className={`bl-card${lead ? " is-lead" : ""}`}>
      <BlogCover icon={e.icon} category={e.category} />
      <div>
        <h3>{e.title}</h3>
        <p>{e.description}</p>
        <span>{fmtDate(e.date)}, 읽는 데 {e.minutes}분</span>
      </div>
    </Link>
  );
}

// 메인 맨 아래 배너의 작은 판. 버튼과 아이콘도 메인과 같다.
export function ReadCta({ owner }: { owner?: boolean }) {
  return owner ? (
    <aside className="bp-cta">
      <div><b>네일샵 예약 관리, <em>파츠로 시작하세요</em></b><p>사업자등록번호와 미용업 신고증을 준비해 신청해 주세요.</p></div>
      <a className="press" href={PARTNER_SIGNUP_URL} target="_blank" rel="noopener noreferrer"><ShopPlus />입점 바로가기</a>
    </aside>
  ) : (
    <aside className="bp-cta">
      <div><b>받고 싶은 네일, <em>파츠에서 찾아보세요</em></b><p>좋아하는 디자인을 고르면 비슷한 네일을 추천해 드려요. 앱은 무료예요.</p></div>
      <a className="press" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer"><Apple />앱 받기</a>
    </aside>
  );
}

// "클래식 프렌치: 누드톤 베이스에…"처럼 이름이 앞에 붙은 항목은 이름을 굵게.
export const Item = ({ text }: { text: string }) => {
  const at = text.indexOf(": ");
  return <li>{at > 0 ? <><b>{text.slice(0, at)}</b><span>{text.slice(at + 2)}</span></> : text}</li>;
};

export const Table = ({ table: t }: { table: { head: string[]; rows: string[][] } }) => (
  <div className="bp-table">
    <table>
      <thead><tr>{t.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{t.rows.map((r) => <tr key={r.join()}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

export const Faq = ({ faq }: { faq: { q: string; a: string }[] }) => (
  <section id="faq">
    <h2>자주 묻는 질문</h2>
    {faq.map((f) => (
      <details key={f.q} open>
        <summary><h3><i aria-hidden="true">Q.</i>{f.q}</h3></summary>
        <p>{f.a}</p>
      </details>
    ))}
  </section>
);

type Props = { entry: Entry; back: { href: string; label: string }; answer: string; sections: (BlogSection & { id: string })[]; faq: { q: string; a: string }[]; more: { title: string; list: Entry[] } };
export function Article({ entry: e, back, answer, sections, faq, more }: Props) {
  return (
    <main>
      <article className="bp">
        <Link href={back.href} className="bp-back">{back.label}</Link>
        <h1>{e.title}</h1>
        <p className="bp-by">{BLOG_AUTHOR}, <time dateTime={e.date}>{fmtDate(e.date)}</time>, 읽는 데 {e.minutes}분</p>
        <BlogCover icon={e.icon} category={e.category} />

        {/* 한 줄 답: 검색·AI 답변에서 가장 먼저 인용되는 부분 */}
        <p className="bp-short">{answer}</p>

        <nav aria-label="목차" className="bp-toc">
          <b>목차</b>
          <ol>
            {sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.h2}</a></li>)}
            <li><a href="#faq">자주 묻는 질문</a></li>
          </ol>
        </nav>

        {sections.map((s) => (
          <section key={s.id} id={s.id}>
            <h2>{s.h2}</h2>
            {s.paras?.map((p) => <p key={p}>{p}</p>)}
            {s.table && <Table table={s.table} />}
            {s.list && <ul className="bp-dots">{s.list.map((l) => <Item key={l} text={l} />)}</ul>}
            {s.steps && <ol className="bp-steps">{s.steps.map((st) => <li key={st.title}>{st.title}<span>{st.body}</span></li>)}</ol>}
            {s.tip && <aside className="bp-tip"><b>파츠에서는</b>{s.tip}</aside>}
          </section>
        ))}

        <Faq faq={faq} />

        <ReadCta owner={e.category === "원장님"} />
      </article>

      <div className="bl is-more">
        <section>
          <h2>{more.title}</h2>
          <div className="bl-grid">{more.list.map((x) => <PostCard key={x.href} entry={x} />)}</div>
        </section>
      </div>
    </main>
  );
}
