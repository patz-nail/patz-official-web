import type { CSSProperties } from "react";
import GateChoice from "./GateChoice";
import "./who.css";

// The question before the site opens: one line, two plain choices, then the page fades in.
// `after` waits for a candidate's own loading scene. `ask`: "always" asks on every visit,
// "once" remembers the answer until the tab is closed.
type Props = { bg?: string; fg?: string; after?: number; ask?: "always" | "once" };

// Same rules as readWho(), run before first paint so a known visitor never sees a flash.
const boot = (remember: boolean) =>
  `(function(){var d=document.documentElement,q=new URLSearchParams(location.search).get("who"),h=location.hash,w=q==="guest"||q==="owner"?q:/^#(partner|apply|join|feat|flow|gather|fit|.+-owner)$/.test(h)?"owner":h&&h!=="#top"?"guest":null;if(!w&&${remember})try{w=sessionStorage.getItem("patz-who")}catch(e){}if(w){d.dataset.who=w;if(${remember})try{sessionStorage.setItem("patz-who",w)}catch(e){}}})()`;

export default function Gate({ bg = "#fff", fg = "#15173d", after = 0.15, ask = "always" }: Props) {
  const v = { "--g-bg": bg, "--g-fg": fg, "--g-after": `${after}s` } as CSSProperties;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: boot(ask === "once") }} />
      <noscript>
        <style>{".gate{display:none}html{overflow:auto!important}"}</style>
      </noscript>
      <GateChoice style={v} remember={ask === "once"} />
    </>
  );
}
