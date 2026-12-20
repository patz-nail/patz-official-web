// Which side the visitor picked. It lives on <html data-who>, and CSS hides the other
// side's blocks ([data-for]); both sides stay in the HTML for search engines.
export type Who = "guest" | "owner";

const KEY = "patz-who";

// Also inlined before first paint (Gate.tsx), so it must stay self-contained.
// Order: ?who= in the address, then a section link such as /#partner, then this tab's earlier pick.
export function readWho(remember: boolean): string | null {
  const q = new URLSearchParams(location.search).get("who");
  const h = location.hash;
  let w: string | null = q === "guest" || q === "owner" ? q : /^#(partner|apply|join|feat|flow|gather|fit|.+-owner)$/.test(h) ? "owner" : h && h !== "#top" ? "guest" : null;
  if (!w && remember) {
    try {
      w = sessionStorage.getItem("patz-who");
    } catch {}
  }
  if (w) document.documentElement.dataset.who = w;
  return w;
}

export function setWho(w: Who) {
  document.documentElement.dataset.who = w;
  try {
    sessionStorage.setItem(KEY, w);
  } catch {}
}

// Changing sides later, from the menu or a link to the other side's section.
export function switchWho(w: Who, target?: string) {
  const go = () => {
    setWho(w);
    const el = target ? document.querySelector(target) : null;
    if (el) el.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  };
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(go);
  else go();
}
