"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { APP_STORE_URL, LOGO_MARK, LOGO_WORDMARK, PARTNER_SIGNUP_URL } from "@/lib/constants";
import Movie from "./Movie";
import WhoToggle from "@/components/who/WhoToggle";
import { STEPS, type Side } from "./content";

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const css = (o: Record<string, string | number>) => o as CSSProperties;

// Scroll progress of a tall section, 0..1, eased so wheel steps glide. Written to --p.
export function useScrub<T extends HTMLElement = HTMLElement>(onMove?: (p: number) => void) {
  const ref = useRef<T>(null);
  const cb = useRef(onMove);
  useEffect(() => {
    cb.current = onMove;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm = still();
    let raf = 0;
    let cur = -1;
    let to = 0;
    const tick = () => {
      raf = 0;
      cur = cur < 0 || calm || Math.abs(to - cur) < 0.0006 ? to : cur + (to - cur) * 0.14;
      el.style.setProperty("--p", cur.toFixed(4));
      cb.current?.(cur);
      if (cur !== to) raf = requestAnimationFrame(tick);
    };
    const read = () => {
      const r = el.getBoundingClientRect();
      if (!r.height) return; // the other side is showing
      to = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      if (to !== cur) raf ||= requestAnimationFrame(tick);
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    window.addEventListener("scroll", read, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", read);
    };
  }, []);
  return ref;
}

// A pinned section cut into n stops; `go` scrolls to one.
export function useStops(n: number, onMove?: (p: number) => void) {
  const [on, setOn] = useState(0);
  const ref = useScrub((p) => {
    setOn(Math.min(n - 1, Math.floor(p * n)));
    onMove?.(p);
  });
  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / n) * (el.offsetHeight - window.innerHeight), behavior: still() ? "instant" : "smooth" });
  };
  return { ref, on, go };
}

// Marks the element once it comes on screen.
export function useSeen<T extends HTMLElement>(threshold = 0.35) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || !document.documentElement.dataset.who) return;
        el.dataset.seen = "1";
        io.disconnect();
      },
      { threshold },
    );
    io.observe(el);
    // the gate covers the page at first: look again once a side is picked
    const mo = new MutationObserver(() => {
      io.unobserve(el);
      io.observe(el);
    });
    mo.observe(document.documentElement, { attributeFilter: ["data-who"] });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [threshold]);
  return ref;
}

// Letters write themselves in, glowing through a gradient before they settle.
export function Glow({ text, as: Tag = "h2", className = "" }: { text: string; as?: "h1" | "h2" | "p"; className?: string }) {
  const ref = useSeen<HTMLHeadingElement>();
  const lines = text.split("\n").map((l) => l.split(" "));
  let k = 0;
  return (
    <Tag ref={ref} className={`glow ${className}`}>
      <span className="sr-only">{text.replace("\n", " ")}</span>
      <span aria-hidden="true">
        {lines.map((ws, i) => (
          <span key={i} className="glow-line">
            {ws.map((w, j) => (
              <span key={j} className="glow-w">
                {[...w].map((c) => (
                  <i key={k} style={css({ "--k": k++ })}>{c}</i>
                ))}
              </span>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  );
}

const MENU: Record<Side, [string, string][]> = {
  guest: [["서비스", "#guest"], ["자주 묻는 질문", "#faq"], ["블로그", "/blog"], ["소식", "/news"], ["팀", "/team"]],
  owner: [["서비스", "#feat"], ["자주 묻는 질문", "#faq-owner"], ["블로그", "/blog"], ["소식", "/news"], ["팀", "/team"]],
};
const SIDES: Side[] = ["guest", "owner"];

// The links tuck into the round button on the way down and come out again on the way up.
// On a page of its own (/team, /blog), `base` is the main page the section links go back to and `here` is the current tab.
export function Nav({ base = "", here }: { base?: string; here?: string }) {
  const [min, setMin] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setMin(y > last && y > 90);
      setOpen(false);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const folded = min && !open;
  return (
    <header className="nv" data-min={folded || undefined} data-open={open || undefined}>
      <a href={base || "#top"} className="nv-logo" aria-label={base ? "파츠 홈" : "파츠, 맨 위로"} onClick={(e) => { if (base) return; e.preventDefault(); window.scrollTo({ top: 0, behavior: still() ? "instant" : "smooth" }); }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO_MARK} alt="" />
        <span style={{ maskImage: `url("${LOGO_WORDMARK}")`, WebkitMaskImage: `url("${LOGO_WORDMARK}")` }} />
      </a>
      {!base && <WhoToggle className="nv-who" onDone={() => setOpen(false)} />}
      <nav className="nv-panel" aria-label="주 메뉴">
        {SIDES.map((s) => (
          <ul key={s} data-for={s}>
            {MENU[s].map(([t, h]) => <li key={t}><a href={h[0] === "#" ? base + h : h} aria-current={h === here ? "page" : undefined} onClick={() => setOpen(false)}>{t}</a></li>)}
          </ul>
        ))}
      </nav>
      <div className="nv-end">
        <button type="button" className="nv-more" aria-expanded={open} aria-label={open ? "메뉴 닫기" : "메뉴 열기"} onClick={() => setOpen((o) => !o)}><i /><i /></button>
        <a data-for="guest" className="nv-cta press" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer"><Apple />앱 받기</a>
        <a data-for="owner" className="nv-cta press" href={PARTNER_SIGNUP_URL} target="_blank" rel="noopener noreferrer">입점 바로가기</a>
      </div>
    </header>
  );
}

const Apple = () => <svg className="nx-apple" viewBox="0 0 15 19" aria-hidden="true"><path d="M12.4 9.6c0-2.2 1.8-3.3 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.9-.8C3.4 4.6 2 5.5 1.2 6.9c-1.6 2.8-.4 6.9 1.1 9.1.8 1.1 1.7 2.3 2.8 2.3 1.1 0 1.6-.7 2.9-.7 1.4 0 1.8.7 2.9.7 1.2 0 2-1.1 2.7-2.2.9-1.3 1.2-2.5 1.2-2.6-.1 0-2.4-.9-2.4-3.9zM10.2 3c.6-.7 1-1.8.9-2.8-.9 0-1.9.6-2.6 1.3-.6.6-1.1 1.7-.9 2.7 1 .1 2-.5 2.6-1.2z" /></svg>;

export function Cta({ who, children }: { who: Side; children?: ReactNode }) {
  return (
    <div className="nx-cta">
      {who === "guest" ? (
        <a className="nx-btn press" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer"><Apple />앱 받기</a>
      ) : (
        <a className="nx-btn press" href={PARTNER_SIGNUP_URL} target="_blank" rel="noopener noreferrer">입점 바로가기</a>
      )}
      {children}
    </div>
  );
}

export function Screen({ who, i, on = true }: { who: Side; i: number; on?: boolean }) {
  const s = STEPS[who][i];
  return <Movie name={s.video} alt={s.alt} on={on} />;
}

export const AppIcon = ({ className = "" }: { className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={LOGO_MARK} alt="파츠 앱 아이콘" className={`nx-icon ${className}`} />
);

// Follows the pointer. A [data-cur] area gives it words.
export function Cursor({ look }: { look: "pill" | "ring" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [say, setSay] = useState("");
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches || still()) return;
    // a popover sits in the browser's top layer, above the opening question and the application popup
    const top = () => {
      if (el.matches(":popover-open")) el.hidePopover();
      el.showPopover();
    };
    top();
    window.addEventListener("patz-layer", top);
    let raf = 0;
    let x = 0, y = 0, tx = 0, ty = 0;
    const tick = () => {
      const dx = tx - x;
      x += dx * 0.24;
      y += (ty - y) * 0.24;
      el.style.transform = `translate(${x}px, ${y}px)`;
      raf = Math.abs(dx) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!el.dataset.live) { x = tx; y = ty; el.dataset.live = "1"; }
      const t = e.target as Element;
      setSay(t.closest<HTMLElement>("[data-cur]")?.dataset.cur ?? "");
      el.toggleAttribute("data-hot", !!t.closest("a, button, summary"));
      raf ||= requestAnimationFrame(tick);
    };
    const out = () => delete el.dataset.live;
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", out);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("patz-layer", top);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", out);
    };
  }, []);
  return <div ref={ref} popover="manual" className={`cur is-${look}`} data-say={say || undefined} aria-hidden="true"><span>{look === "pill" && say}</span></div>;
}

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FRAG = `precision mediump float;uniform vec2 r,m;uniform float t;uniform vec3 c0,c1,c2,c3;
float w(vec2 p,float s){return .5+.5*sin(p.x*s+sin(p.y*s*.8+t*.5)*1.4+t*.35);}
void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y;vec2 q=(m-.5*r)/r.y;vec2 d=p-q;float g=exp(-dot(d,d)*5.);
p+=d*g*.55;p+=.16*vec2(sin(p.y*3.+t*.4),cos(p.x*2.6-t*.3));
float a=w(p,2.1),b=w(p.yx+3.1,2.6);vec3 c=mix(c1,c2,a);c=mix(c,c3,b*.75);c=mix(c,c1,g*.5);
float k=smoothstep(.02,.85,u.y+.16*sin(p.x*2.4+t*.3)+g*.28);c=mix(c0,c,k);
c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9,78.2)))*43758.5)-.5)*.018;gl_FragColor=vec4(c,1.);}`;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];

// A moving gradient that leans towards the pointer. c[0] is the page colour it melts into.
export function Flow({ c, className = "" }: { c: [string, string, string, string]; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = c.join();
  useEffect(() => {
    const cv = ref.current;
    const gl = cv?.getContext("webgl", { antialias: false });
    if (!cv || !gl) return;
    const prog = gl.createProgram();
    for (const [k, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(k)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(gl.getAttribLocation(prog, "a"), 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    key.split(",").forEach((h, i) => gl.uniform3fv(u(`c${i}`), rgb(h)));
    const [ur, um, ut] = [u("r"), u("m"), u("t")];
    const calm = still();
    let raf = 0, on = false, mx = 0.7, my = 0.7, x = 0.7, y = 0.7;
    const draw = (now: number) => {
      x += (mx - x) * 0.06;
      y += (my - y) * 0.06;
      gl.uniform2f(ur, cv.width, cv.height);
      gl.uniform2f(um, x * cv.width, y * cv.height);
      gl.uniform1f(ut, calm ? 4 : now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (on && !calm) raf = requestAnimationFrame(draw);
    };
    // half resolution: it is a soft gradient, so nobody can tell
    const ro = new ResizeObserver(() => {
      if (!cv.clientWidth) return;
      cv.width = Math.ceil(cv.clientWidth / 2);
      cv.height = Math.ceil(cv.clientHeight / 2);
      gl.viewport(0, 0, cv.width, cv.height);
      if (!on || calm) draw(4000);
    });
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    const move = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect();
      if (!b.width) return;
      mx = (e.clientX - b.left) / b.width;
      my = 1 - (e.clientY - b.top) / b.height;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      on = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [key]);
  return <canvas ref={ref} className={`flow ${className}`} aria-hidden="true" />;
}

// Where you are on the page, as a small vertical pill on the right edge.
export function IndexPill({ who, items }: { who: Side; items: [string, string][] }) {
  const [on, setOn] = useState(0);
  const key = items.map((i) => i[0]).join();
  const find = useCallback(() => {
    const at = key.split(",").map((id) => document.getElementById(id)?.getBoundingClientRect().top ?? 1e9);
    setOn(Math.max(0, at.filter((t) => t < window.innerHeight * 0.5).length - 1));
  }, [key]);
  useEffect(() => {
    window.addEventListener("scroll", find, { passive: true });
    return () => window.removeEventListener("scroll", find);
  }, [find]);
  return (
    <nav data-for={who} className="ix" aria-label="이 페이지의 순서">
      {items.map(([id, t], i) => <a key={id} href={`#${id}`} aria-current={i === on || undefined}><i /><span>{t}</span></a>)}
    </nav>
  );
}
