"use client";

// 요일별 예약 요청, from Illos.dev (https://illos.dev/library/interface/requests-chart), free license
// (https://illos.dev/license). PATZ edits: outlined English labels replaced with Korean <text> for the PATZ story.
// One SVG, no runtime: it plays once when it scrolls into view, holds its final frame, loops while hovered, and finishes its cycle when the pointer leaves.
import { useEffect, useRef, type CSSProperties } from "react";

const SVG = `<svg class="if-requests-chart" xmlns="http://www.w3.org/2000/svg" width="720" height="460" viewBox="0 0 720 460" fill="none" stroke="#d6d6d9" role="img" aria-labelledby="if-requests-chart-t" aria-describedby="if-requests-chart-d" data-illos="flat/requests-chart" data-illos-id="db8eaddfa434"><!-- Illos.dev illustration "Requests chart" (flat/requests-chart), ID db8eaddfa434. License: https://illos.dev/license -->
<title id="if-requests-chart-t">요일별 예약 요청</title>
<desc id="if-requests-chart-d">한 주의 요일별 예약 요청 막대그래프. 커서가 화요일, 그다음 목요일을 고르면 목요일 막대가 분홍색으로 바뀌고 32건이 위에 떠요.</desc>
<style>@scope (svg.if-requests-chart) {
:scope{--_ground:#ffffff;--_ink:#2a2a2a;--_accent:#1daf9c;--_if-surface:#f7f7f8;--_if-raised:#ffffff;--_if-line:#d6d6d9;--_if-muted:#9a9aa0;--_if-bar:#e6e6e8;--_if-accent-fill:#e4fbf8;--_if-accent-mid:#84ebdd;--_if-cursor:#ffffff;--_if-cursor-edge:#2a2a2a;--_if-shadow:#2a2a2a}
@media (prefers-color-scheme: dark){:scope{--_ground:#101112;--_ink:#dadadc;--_accent:#3fdec9;--_if-surface:#1a1b1d;--_if-raised:#1f2023;--_if-line:#34363b;--_if-muted:#7c7d84;--_if-bar:#2a2b2f;--_if-accent-fill:#0f2e2a;--_if-accent-mid:#178c7d;--_if-cursor:#e9e9ea;--_if-cursor-edge:#101112;--_if-shadow:#101112}}
:scope{--_if-accent-auto-fill:color-mix(in oklab, var(--illos-accent) 12%, var(--illos-ground, var(--_ground)));--_if-accent-auto-mid:color-mix(in oklab, var(--illos-accent) 55%, var(--illos-ground, var(--_ground)))}
:scope{stroke:none}
@keyframes if-requests-chart_cursor{0%{transform:translate(360px,390px)}6.25%{transform:translate(360px,390px);animation-timing-function:cubic-bezier(0.77,0,0.175,1)}21.875%{transform:translate(235.42857142857144px,282px)}35.937%{transform:translate(235.42857142857144px,282px);animation-timing-function:cubic-bezier(0.77,0,0.175,1)}50%{transform:translate(368px,282px)}64.062%{transform:translate(368px,282px);animation-timing-function:cubic-bezier(0.77,0,0.175,1)}92.188%{transform:translate(360px,390px)}100%{transform:translate(360px,390px)}}
.cur-move{transform:translate(360px,390px);animation:if-requests-chart_cursor 3.2s linear}
@keyframes if-requests-chart_press{0%{transform:scale(1)}21.875%{transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}24.375%{transform:scale(0.88);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}30.625%{transform:scale(1)}50%{transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}52.5%{transform:scale(0.88);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}58.75%{transform:scale(1)}100%{transform:scale(1)}}
.cur-press{transform:scale(1);animation:if-requests-chart_press 3.2s linear}
@keyframes if-requests-chart_tue{0%{transform:scale(1)}21.875%{transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}24.375%{transform:scale(0.97);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}32.187%{transform:scale(1)}100%{transform:scale(1)}}
.tue{transform-box:fill-box;transform-origin:50% 100%;transform:scale(1);animation:if-requests-chart_tue 3.2s linear}
@keyframes if-requests-chart_thu{0%{transform:scale(1)}50%{transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}52.5%{transform:scale(0.97);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}60.313%{transform:scale(1)}100%{transform:scale(1)}}
.thu{transform-box:fill-box;transform-origin:50% 100%;transform:scale(1);animation:if-requests-chart_thu 3.2s linear}
@keyframes if-requests-chart_tueon{0%{opacity:0}24.375%{opacity:0;animation-timing-function:cubic-bezier(0.23,1,0.32,1)}33.75%{opacity:1}52.5%{opacity:1;animation-timing-function:cubic-bezier(0.23,1,0.32,1)}61.875%{opacity:0}100%{opacity:0}}
.tue-on{opacity:0;animation:if-requests-chart_tueon 3.2s linear}
@keyframes if-requests-chart_thuon{0%{opacity:1}24.375%{opacity:1;animation-timing-function:cubic-bezier(0.23,1,0.32,1)}33.75%{opacity:0}52.5%{opacity:0;animation-timing-function:cubic-bezier(0.23,1,0.32,1)}61.875%{opacity:1}100%{opacity:1}}
.thu-on{opacity:1;animation:if-requests-chart_thuon 3.2s linear}
@keyframes if-requests-chart_thutag{0%{opacity:1;transform:translateY(0)}24.375%{opacity:1;transform:translateY(0);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}30.625%{opacity:0;transform:translateY(12px)}55.625%{opacity:0;transform:translateY(12px);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}65%{opacity:1;transform:translateY(0)}100%{opacity:1;transform:translateY(0)}}
.thu-tag{opacity:1;transform:translateY(0);animation:if-requests-chart_thutag 3.2s linear}
@keyframes if-requests-chart_tuetag{0%{opacity:0;transform:translateY(12px)}27.5%{opacity:0;transform:translateY(12px);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}36.875%{opacity:1;transform:translateY(0)}52.5%{opacity:1;transform:translateY(0);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}58.75%{opacity:0;transform:translateY(12px)}100%{opacity:0;transform:translateY(12px)}}
.tue-tag{opacity:0;transform:translateY(12px);animation:if-requests-chart_tuetag 3.2s linear}
*{animation-iteration-count:1!important;animation-fill-mode:both!important;animation-play-state:var(--illos-play,running)!important}
@media (prefers-reduced-motion: reduce){*{animation:none!important}}
}
text{stroke:none;font-family:"Wanted Sans Variable","Pretendard Variable",system-ui,sans-serif;letter-spacing:-0.02em}</style>
<path d="M138.4,28 H581.6 C626.75,28 636,37.25 636,82.4 V321.6 C636,366.75 626.75,376 581.6,376 H138.4 C93.25,376 84,366.75 84,321.6 V82.4 C84,37.25 93.25,28 138.4,28 Z" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><g data-icon="Analytics01" transform="translate(128,69) scale(1.4167)" fill="none"><path d="M7 17L7 13" stroke="var(--illos-if-muted,var(--_if-muted))" stroke-linecap="round" stroke-width="1.412"/><path d="M12 17L12 7" stroke="var(--illos-if-muted,var(--_if-muted))" stroke-linecap="round" stroke-width="1.412"/><path d="M17 17L17 11" stroke="var(--illos-if-muted,var(--_if-muted))" stroke-linecap="round" stroke-width="1.412"/><path d="M2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12Z" stroke="var(--illos-if-muted,var(--_if-muted))" stroke-linejoin="round" stroke-width="1.412"/></g><text x="176" y="97" fill="var(--illos-if-muted,var(--_if-muted))" font-size="24" font-weight="500" text-anchor="start">예약 요청</text><g data-icon="TrendingUp" transform="translate(471.13,69) scale(1.4167)" fill="none"><path d="M3 17L7 13C7.88256 12.1174 8.32385 11.6762 8.86543 11.6274C8.95496 11.6193 9.04504 11.6193 9.13457 11.6274C9.67615 11.6762 10.1174 12.1174 11 13C11.8826 13.8826 12.3238 14.3238 12.8654 14.3726C12.955 14.3807 13.045 14.3807 13.1346 14.3726C13.6762 14.3238 14.1174 13.8826 15 13L20 8" stroke="var(--illos-if-muted,var(--_if-muted))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.412"/><path d="M16 7.27657C16 7.27657 20.101 6.65426 20.7234 7.27661C21.3458 7.89896 20.7234 12 20.7234 12" stroke="var(--illos-if-muted,var(--_if-muted))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.412"/></g><text x="518" y="96" fill="var(--illos-if-muted,var(--_if-muted))" font-size="23" font-weight="500" text-anchor="start">+12%</text><path d="M128 234.6H592" stroke="var(--illos-if-bar,var(--_if-bar))" stroke-width="2" stroke-linecap="round"/><path d="M128 157.19H592" stroke="var(--illos-if-bar,var(--_if-bar))" stroke-width="2" stroke-linecap="round"/><path d="M160.34,255 H161.94 C177.88,255 181.14285714285714,258.26 181.14285714285714,274.2 V292.8 C181.14285714285714,308.74 177.88,312 161.94,312 H160.34 C144.41,312 141.14285714285714,308.74 141.14285714285714,292.8 V274.2 C141.14285714285714,258.26 144.41,255 160.34,255 Z" fill="var(--illos-if-bar,var(--_if-bar))" stroke="none" stroke-width="2"/><text x="161" y="348" fill="var(--illos-if-muted,var(--_if-muted))" font-size="23" font-weight="500" text-anchor="middle">월</text><g class="tue"><path d="M226.63,219 H228.23 C244.16,219 247.42857142857144,222.26 247.42857142857144,238.2 V292.8 C247.42857142857144,308.74 244.16,312 228.23,312 H226.63 C210.69,312 207.42857142857144,308.74 207.42857142857144,292.8 V238.2 C207.42857142857144,222.26 210.69,219 226.63,219 Z" fill="var(--illos-if-bar,var(--_if-bar))" stroke="none" stroke-width="2"/><g class="tue-on"><path d="M226.63,219 H228.23 C244.16,219 247.42857142857144,222.26 247.42857142857144,238.2 V292.8 C247.42857142857144,308.74 244.16,312 228.23,312 H226.63 C210.69,312 207.42857142857144,308.74 207.42857142857144,292.8 V238.2 C207.42857142857144,222.26 210.69,219 226.63,219 Z" fill="var(--illos-if-accent-mid,var(--_if-accent-auto-mid,var(--_if-accent-mid)))" stroke="none" stroke-width="2"/></g></g><text x="227.5" y="348" fill="var(--illos-if-muted,var(--_if-muted))" font-size="23" font-weight="500" text-anchor="middle">화</text><path d="M292.91,245 H294.51 C310.45,245 313.7142857142857,248.26 313.7142857142857,264.2 V292.8 C313.7142857142857,308.74 310.45,312 294.51,312 H292.91 C276.98,312 273.7142857142857,308.74 273.7142857142857,292.8 V264.2 C273.7142857142857,248.26 276.98,245 292.91,245 Z" fill="var(--illos-if-bar,var(--_if-bar))" stroke="none" stroke-width="2"/><text x="293.5" y="348" fill="var(--illos-if-muted,var(--_if-muted))" font-size="23" font-weight="500" text-anchor="middle">수</text><g class="thu"><path d="M359.2,188 H360.8 C376.74,188 380,191.26 380,207.2 V292.8 C380,308.74 376.74,312 360.8,312 H359.2 C343.26,312 340,308.74 340,292.8 V207.2 C340,191.26 343.26,188 359.2,188 Z" fill="var(--illos-if-bar,var(--_if-bar))" stroke="none" stroke-width="2"/><g class="thu-on"><path d="M359.2,188 H360.8 C376.74,188 380,191.26 380,207.2 V292.8 C380,308.74 376.74,312 360.8,312 H359.2 C343.26,312 340,308.74 340,292.8 V207.2 C340,191.26 343.26,188 359.2,188 Z" fill="var(--illos-if-accent-mid,var(--_if-accent-auto-mid,var(--_if-accent-mid)))" stroke="none" stroke-width="2"/></g></g><text x="359" y="348" fill="var(--illos-if-muted,var(--_if-muted))" font-size="23" font-weight="500" text-anchor="middle">목</text><path d="M425.49,198 H427.09 C443.02,198 446.28571428571433,201.26 446.28571428571433,217.2 V292.8 C446.28571428571433,308.74 443.02,312 427.09,312 H425.49 C409.55,312 406.28571428571433,308.74 406.28571428571433,292.8 V217.2 C406.28571428571433,201.26 409.55,198 425.49,198 Z" fill="var(--illos-if-bar,var(--_if-bar))" stroke="none" stroke-width="2"/><text x="426.5" y="348" fill="var(--illos-if-muted,var(--_if-muted))" font-size="23" font-weight="500" text-anchor="middle">금</text><path d="M491.77,264 H493.37 C509.31,264 512.5714285714287,267.26 512.5714285714287,283.2 V292.8 C512.5714285714287,308.74 509.31,312 493.37,312 H491.77 C475.84,312 472.5714285714286,308.74 472.5714285714286,292.8 V283.2 C472.5714285714286,267.26 475.84,264 491.77,264 Z" fill="var(--illos-if-bar,var(--_if-bar))" stroke="none" stroke-width="2"/><text x="493" y="348" fill="var(--illos-if-muted,var(--_if-muted))" font-size="23" font-weight="500" text-anchor="middle">토</text><path d="M558.06,273 H559.66 C575.59,273 578.8571428571429,276.26 578.8571428571429,292.2 V292.8 C578.8571428571429,308.74 575.59,312 559.66,312 H558.06 C542.12,312 538.8571428571429,308.74 538.8571428571429,292.8 V292.2 C538.8571428571429,276.26 542.12,273 558.06,273 Z" fill="var(--illos-if-bar,var(--_if-bar))" stroke="none" stroke-width="2"/><text x="559" y="348" fill="var(--illos-if-muted,var(--_if-muted))" font-size="23" font-weight="500" text-anchor="middle">일</text><g class="tue-tag"><rect data-pill="" x="167.79" y="149" width="119.27" height="58" rx="29" fill="var(--illos-if-accent-fill,var(--_if-accent-auto-fill,var(--_if-accent-fill)))" stroke="none" stroke-width="2"/><text x="227.5" y="186" fill="var(--illos-accent,var(--_accent))" font-size="23" font-weight="700" text-anchor="middle">24건</text></g><g class="thu-tag"><rect data-pill="" x="300.37" y="118" width="119.27" height="58" rx="29" fill="var(--illos-if-accent-fill,var(--_if-accent-auto-fill,var(--_if-accent-fill)))" stroke="none" stroke-width="2"/><text x="360" y="155" fill="var(--illos-accent,var(--_accent))" font-size="23" font-weight="700" text-anchor="middle">32건</text></g><g class="cur-move"><g class="cur-press"><g data-icon="Cursor01" transform="translate(-15.19,-4) scale(2)" fill="var(--illos-if-cursor,var(--_if-cursor))"><path d="M5.10772 14.3857L5.58594 7.91256C5.61875 7.46854 5.64642 7.05187 5.67232 6.66186C5.85017 3.98379 5.94481 2.55876 7.04807 2.10979C8.15132 1.66082 9.2022 2.61969 11.1771 4.42168C11.4647 4.68413 11.772 4.96446 12.1018 5.26093L16.9102 9.58273C18.2626 10.7983 18.9389 11.4062 18.9934 11.9885C19.0309 12.3882 18.9067 12.7862 18.6489 13.0924C18.2733 13.5385 17.3734 13.6473 15.5737 13.8647C14.8156 13.9563 14.4365 14.0021 14.2073 14.2038C14.0479 14.344 13.9376 14.5321 13.8925 14.7404C13.8277 15.0399 13.9707 15.3964 14.2567 16.1095L15.7394 19.8058C15.9107 20.2328 15.9963 20.4464 15.995 20.6429C15.9932 20.9078 15.8865 21.1609 15.6986 21.3462C15.5591 21.4837 15.3471 21.57 14.9232 21.7425C14.4993 21.915 14.2873 22.0013 14.0921 22C13.8292 21.9982 13.5778 21.8907 13.3939 21.7015C13.2574 21.561 13.1717 21.3475 13.0004 20.9204L11.5177 17.2241C11.2317 16.5111 11.0887 16.1545 10.8355 15.9844C10.6595 15.8662 10.4503 15.8081 10.239 15.8187C9.935 15.834 9.63074 16.0663 9.02224 16.5308C7.57763 17.6337 6.85532 18.1851 6.27746 18.1269C5.88085 18.0871 5.51701 17.8877 5.26831 17.574C4.90595 17.1169 4.9732 16.2065 5.10772 14.3857Z" stroke="var(--illos-if-cursor-edge,var(--_if-cursor-edge))" stroke-linejoin="round" stroke-width="1"/></g></g></g>
</svg>`;

export default function IllosRequestsChart({ className, style }: { className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? playOnce(ref.current) : undefined), []);
  return <div ref={ref} className={className} style={{ "--illos-play": "paused", ...style } as CSSProperties} dangerouslySetInnerHTML={{ __html: SVG }} />;
}

/** Waits until half of it is in view, lets it play once, loops while hovered, and finishes its cycle when the pointer leaves. */
function playOnce(host: HTMLElement): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  let started = false;
  const animations = () => host.getAnimations({ subtree: true });
  const play = () => {
    if (!started) {
      started = true;
      host.style.setProperty("--illos-play", "running");
      return;
    }
    if (animations().some((a) => a.playState === "running")) return;
    for (const a of animations()) {
      a.currentTime = 0; // seek only: play() takes a CSS animation out of CSS control, and --illos-play: paused stops working
    }
  };
  let wasOut = true;
  const io = new IntersectionObserver(
    (entries) => {
      const inView = entries.some((e) => e.isIntersecting);
      if (inView && wasOut) play();
      wasOut = !inView;
    },
    { threshold: 0.5 },
  );
  io.observe(host);
  const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let hovering = false;
  let waiting = false;
  const loop = () => {
    if (waiting) return;
    const list = animations();
    if (!list.length) return;
    waiting = true;
    // Every step waits for a frame, so a run of instantly finished animations costs one restart per frame, never a spin.
    Promise.all(list.map((a) => a.finished)).then(
      () =>
        requestAnimationFrame(() => {
          waiting = false;
          if (!hovering) return; // the pointer left: hold the final frame
          for (const a of animations()) {
            a.currentTime = 0; // seek only: play() takes a CSS animation out of CSS control, and --illos-play: paused stops working
          }
          loop();
        }),
      () =>
        requestAnimationFrame(() => {
          waiting = false; // an animation was cancelled: pick the loop back up while the pointer is still over it
          if (hovering) loop();
        }),
    );
  };
  const onEnter = () => {
    hovering = true;
    play(); // starts it if it has not played; otherwise replays, never cutting into a running cycle
    loop();
  };
  const onLeave = () => {
    hovering = false;
  };
  if (hover) {
    host.addEventListener("mouseenter", onEnter);
    host.addEventListener("mouseleave", onLeave);
  }
  return () => {
    hovering = false;
    io.disconnect();
    if (hover) {
      host.removeEventListener("mouseenter", onEnter);
      host.removeEventListener("mouseleave", onLeave);
    }
  };
}
