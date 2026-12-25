import { readFileSync } from "node:fs";
import { join } from "node:path";

// 약관 문서 목록. 본문은 `content/legal/<slug>.md`에 있어요.
// 앱, 파트너 웹, 예약 웹이 이 주소를 직접 열어요. slug를 바꾸면 그쪽 링크가 끊겨요.
export type LegalDoc = {
  slug: string;
  title: string;
  description: string;
  /** 사이트맵 날짜. 본문을 고치면 같이 바꿔요. */
  updated: string;
};

export const LEGAL_DOCS: LegalDoc[] = [
  { slug: "service", title: "파츠 PATZ 서비스 이용약관", description: "파츠 앱과 웹을 이용할 때 적용되는 기본 약관입니다.", updated: "2026-12-25" },
  { slug: "privacy", title: "개인정보 처리방침", description: "파츠가 어떤 개인정보를 왜 쓰고 언제 지우는지 안내합니다.", updated: "2026-12-25" },
  { slug: "location", title: "위치기반서비스 이용약관", description: "내 주변 네일샵과 거리 안내에 쓰는 위치정보에 관한 약관입니다.", updated: "2026-12-25" },
  { slug: "community", title: "커뮤니티 이용약관", description: "커뮤니티 글과 댓글의 기준, 신고와 이의제기 절차입니다.", updated: "2026-12-25" },
  { slug: "partner", title: "파츠 PATZ 입점샵 전용 이용약관", description: "파츠에 입점한 네일샵에 적용되는 약관입니다.", updated: "2026-12-25" },
];

export const getLegalDoc = (slug: string) => LEGAL_DOCS.find((d) => d.slug === slug);

export type Item = { n: number | null; text: string; lines: string[]; dots: string[] };
export type Block =
  | { type: "h2" | "h3"; text: string; id: string }
  | { type: "p" | "quote"; text: string }
  | { type: "list"; ordered: boolean; items: Item[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "hr" };

const cells = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

// 약관에 쓰는 문법만 읽어요: 제목(##, ###), 문단, 목록과 한 단계 하위 목록, 표, 인용, 가로줄.
export function parseLegal(source: string): Block[] {
  const blocks: Block[] = [];
  const lines = source.split("\n");
  let plain = 0;

  const idOf = (text: string) => {
    const m = /^제(\d+)(조|장)(?:의(\d+))?/.exec(text); // 제8조의4 → article-8-4
    return m ? `${m[2] === "조" ? "article" : "chapter"}-${m[1]}${m[3] ? `-${m[3]}` : ""}` : `section-${++plain}`;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trimEnd();
    if (!line.trim()) continue;
    const last = blocks.at(-1);

    const heading = /^(#{2,3}) (.+)$/.exec(line);
    if (heading) {
      blocks.push({ type: heading[1] === "##" ? "h2" : "h3", text: heading[2], id: idOf(heading[2]) });
    } else if (line === "---") {
      blocks.push({ type: "hr" });
    } else if (line.startsWith("> ")) {
      blocks.push({ type: "quote", text: line.slice(2) });
    } else if (line.startsWith("|")) {
      const head = cells(line);
      const rows: string[][] = [];
      i++; // | --- |
      while (lines[i + 1]?.startsWith("|")) rows.push(cells(lines[++i]));
      blocks.push({ type: "table", head, rows });
    } else if (/^\s/.test(line) && last?.type === "list") {
      const item = last.items[last.items.length - 1];
      const text = line.trim();
      if (text.startsWith("- ")) item.dots.push(text.slice(2));
      else item.lines.push(text);
    } else {
      const li = /^(?:(\d+)\.|-) (.+)$/.exec(line);
      if (!li) {
        blocks.push({ type: "p", text: line });
        continue;
      }
      const item: Item = { n: li[1] ? Number(li[1]) : null, text: li[2], lines: [], dots: [] };
      if (last?.type === "list" && last.ordered === (item.n !== null)) last.items.push(item);
      else blocks.push({ type: "list", ordered: item.n !== null, items: [item] });
    }
  }
  return blocks;
}

/** 첫 줄이 날짜면 제목 아래로 빼고, 나머지를 본문으로 돌려줘요. */
export function readLegalDoc(slug: string): { date: string | null; blocks: Block[] } {
  const blocks = parseLegal(readFileSync(join(process.cwd(), "content/legal", `${slug}.md`), "utf8"));
  const first = blocks[0];
  if (first?.type === "p" && /(개정일|시행일):/.test(first.text)) return { date: first.text, blocks: blocks.slice(1) };
  return { date: null, blocks };
}
