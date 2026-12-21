import Link from "next/link";
import { BLOG_AUTHOR, fmtDate } from "@/lib/blog";
import { GUIDES, type Guide, type GuideSection, guideMinutes } from "@/lib/guides";
import GuideMenu from "./GuideMenu";
import { Faq, Item, ReadCta, Table } from "./BlogParts";
import { Nail, NailParts } from "./NailArt";
import "./guide.css";

// 네일 가이드는 사진으로 찾아보는 도감이다. 블로그(3D 그림 표지, 글 위주)와 다르게
// 실제 사진 표지, 가이드끼리 바로 넘어가는 메뉴, 사진 카드로 보여 준다.
const Img = ({ src, alt, eager }: { src: string; alt: string; eager?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`/guide/${src}.webp`} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
);

/** A guide as a photo with its short name. */
export const GuideTile = ({ guide: g }: { guide: Guide }) => (
  <Link href={`/guide/${g.slug}`} className="gd-tile">
    <Img src={g.cover.src} alt="" />
    <div><h3>{g.name}</h3><p>{g.title}</p></div>
  </Link>
);

// 이름과 설명이 있는 목록이나 표를 그림 카드로.
function Cards({ s }: { s: GuideSection }) {
  const rows = s.table?.rows ?? s.bullets!.map((b) => b.split(": "));
  return (
    <ul className="gd-cards" data-drawn={!!s.shapes || undefined}>
      {rows.map(([name, text, who], i) => (
        <li key={name}>
          {s.shapes ? <div><Nail {...s.shapes[i]} /></div> : <Img src={s.pics![i]} alt={`${name} 네일 예시`} />}
          <h3>{name}</h3>
          <p>{text}</p>
          {who && <small><b>{s.table!.head[2]}</b>{who}</small>}
        </li>
      ))}
    </ul>
  );
}

function Section({ s }: { s: GuideSection }) {
  const cards = !!(s.pics || s.shapes);
  return (
    <section id={s.id}>
      <h2>{s.heading}</h2>
      {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
      {s.photos && (
        <div className="gd-photos">
          {s.photos.map((p) => <figure key={p.src}><Img src={p.src} alt={p.alt} />{p.caption && <figcaption>{p.caption}</figcaption>}</figure>)}
        </div>
      )}
      {s.parts && <NailParts />}
      {cards ? <Cards s={s} /> : (
        <>
          {s.table && <Table table={s.table} />}
          {s.bullets && <ul className="bp-dots">{s.bullets.map((l) => <Item key={l} text={l} />)}</ul>}
        </>
      )}
      {s.tip && <aside className="bp-tip"><b>파츠에서는</b>{s.tip}</aside>}
    </section>
  );
}

export function GuideArticle({ guide: g }: { guide: Guide }) {
  // The next one is the big card; the rest follow in order, going round at the end.
  const at = GUIDES.indexOf(g);
  const [next, ...rest] = GUIDES.slice(1).map((_, n) => GUIDES[(at + n + 1) % GUIDES.length]);
  return (
    <main>
      <div className="gd">
      <GuideMenu here={g.slug} items={GUIDES.map((x) => ({ slug: x.slug, name: x.name, src: x.cover.src }))} />
      <article>
        <header className="gd-head">
          <div>
            <Link href="/guide" className="bp-back">네일 가이드</Link>
            <h1>{g.title}</h1>
            <p>{g.summary}</p>
            <span>{BLOG_AUTHOR}, <time dateTime={g.updated}>{fmtDate(g.updated)}</time>, 읽는 데 {guideMinutes(g)}분</span>
          </div>
          <Img src={g.cover.src} alt={g.cover.alt} eager />
        </header>

        <div className="gd-body">
          <nav aria-label="목차" className="gd-toc">
            <b>목차</b>
            <ol>
              {g.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.heading}</a></li>)}
              <li><a href="#faq">자주 묻는 질문</a></li>
            </ol>
          </nav>
          <div className="bp gd-text">
            {g.sections.map((s) => <Section key={s.id} s={s} />)}
            <Faq faq={g.faq} />
            <p className="gd-note">가이드의 사진은 AI로 만든 예시 이미지예요.</p>
          </div>
        </div>
      </article>
      <ReadCta />
      </div>

      <section className="gd-band" aria-labelledby="gd-next"><div className="gd gd-next">
        <h2 id="gd-next">다른 가이드</h2>
        <div>
          <Link href={`/guide/${next.slug}`} className="gd-big">
            <Img src={next.cover.src} alt="" />
            <div><small>다음 가이드</small><h3>{next.title}</h3></div>
          </Link>
          <ul>
            {rest.map((x) => (
              <li key={x.slug}><Link href={`/guide/${x.slug}`}><Img src={x.cover.src} alt="" /><div><b>{x.name}</b><p>{x.title}</p></div></Link></li>
            ))}
          </ul>
        </div>
      </div></section>
    </main>
  );
}
