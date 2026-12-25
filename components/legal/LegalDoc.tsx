import type { ReactNode } from "react";
import type { Block, Item } from "@/lib/legal";
import "./legal.css";

// 본문 안의 **굵게**와 [링크](주소)
function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let at = 0;
  for (const m of text.matchAll(/\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g)) {
    out.push(text.slice(at, m.index));
    out.push(
      m[1] ? (
        <b key={m.index}><Inline text={m[1]} /></b>
      ) : (
        <a key={m.index} href={m[3]} {...(/^https?:/.test(m[3]) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{m[2]}</a>
      ),
    );
    at = m.index + m[0].length;
  }
  out.push(text.slice(at));
  return <>{out}</>;
}

const Li = ({ item }: { item: Item }) => (
  <li value={item.n ?? undefined}>
    <Inline text={item.text} />
    {item.lines.map((t) => <p key={t}><Inline text={t} /></p>)}
    {item.dots.length > 0 && <ul>{item.dots.map((t) => <li key={t}><Inline text={t} /></li>)}</ul>}
  </li>
);

function View({ block: b }: { block: Block }) {
  switch (b.type) {
    case "h2": return <h2 id={b.id}>{b.text}</h2>;
    case "h3": return <h3 id={b.id}>{b.text}</h3>;
    case "p": return <p><Inline text={b.text} /></p>;
    case "quote": return <blockquote><Inline text={b.text} /></blockquote>;
    case "hr": return <hr />;
    case "list": {
      const items = b.items.map((x, i) => <Li key={i} item={x} />);
      return b.ordered ? <ol>{items}</ol> : <ul>{items}</ul>;
    }
    case "table":
      return (
        <div className="bp-table" tabIndex={0} role="region" aria-label={`${b.head.join(", ")} 표`}>
          <table>
            <thead><tr>{b.head.map((h) => <th key={h} scope="col"><Inline text={h} /></th>)}</tr></thead>
            <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Inline text={c} /></td>)}</tr>)}</tbody>
          </table>
        </div>
      );
  }
}

// 조항별 목차. 장이 있는 약관은 장 아래에 조를 묶어요.
function Toc({ blocks }: { blocks: Block[] }) {
  const groups: { id: string; text: string; articles: { id: string; text: string }[] }[] = [];
  for (const b of blocks) {
    if (b.type === "h2") groups.push({ id: b.id, text: b.text, articles: [] });
    else if (b.type === "h3" && b.id.startsWith("article-")) groups.at(-1)?.articles.push({ id: b.id, text: b.text });
  }
  return (
    <nav className="lg-toc" aria-label="조항별 목차">
      <details>
        <summary>조항별 목차</summary>
        <ul>
          {groups.map((g) => (
            <li key={g.id}>
              <a href={`#${g.id}`}>{g.text}</a>
              {g.articles.length > 0 && <ul>{g.articles.map((a) => <li key={a.id}><a href={`#${a.id}`}>{a.text}</a></li>)}</ul>}
            </li>
          ))}
        </ul>
      </details>
    </nav>
  );
}

export default function LegalDocView({ blocks }: { blocks: Block[] }) {
  return (
    <>
      <Toc blocks={blocks} />
      <div className="lg-body">{blocks.map((b, i) => <View key={i} block={b} />)}</div>
    </>
  );
}
