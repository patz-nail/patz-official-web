import Movie from "./Movie";
import type { Step } from "./content";
import { css } from "./kit";

// Phones only: the steps share one screen. Each is a card of its own colour that slides over the last as the section's --p grows,
// and only the card on top plays its clip.
export default function Stack({ list, on, title, tags }: { list: Step[]; on: number; title: string; tags?: boolean }) {
  return (
    <div className="st">
      <h2>{title}</h2>
      <ol>{list.map((s, i) => (
        <li key={s.k} style={css({ "--i": i })}>
          <small>{s.k}<span aria-hidden="true">{i + 1} / {list.length}</span></small>
          <h3>{s.t}</h3>
          <p>{s.b}</p>
          {tags && <ul>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
          <Movie name={s.video} alt={s.alt} on={i === on} />
        </li>
      ))}</ol>
    </div>
  );
}
