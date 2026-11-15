"use client";

// Calendar booking, from Illos.dev (https://illos.dev/library/interface/calendar-booking), free license
// (https://illos.dev/license). PATZ edits: outlined English labels replaced with Korean <text>, PM slots in 24h.
// One SVG, no runtime: it plays once when it scrolls into view, holds its final frame, loops while hovered, and finishes its cycle when the pointer leaves.
import { useEffect, useRef, type CSSProperties } from "react";

const SVG = `<svg class="if-calendar-booking" xmlns="http://www.w3.org/2000/svg" width="720" height="460" viewBox="0 0 720 460" fill="none" stroke="#d6d6d9" role="img" aria-labelledby="if-calendar-booking-t" aria-describedby="if-calendar-booking-d" data-illos="flat/calendar-booking" data-illos-id="6f526b3b13d6"><!-- Illos.dev illustration "Calendar booking" (flat/calendar-booking), ID 6f526b3b13d6. License: https://illos.dev/license -->
<title id="if-calendar-booking-t">예약 승인</title>
<desc id="if-calendar-booking-d">손님이 보낸 희망 시간 중 하나를 원장님이 골라 승인하면, 예약 확정으로 바뀌어요.</desc>
<style>@scope (svg.if-calendar-booking) {
:scope{--_ground:#ffffff;--_ink:#2a2a2a;--_accent:#1daf9c;--_if-surface:#f7f7f8;--_if-raised:#ffffff;--_if-line:#d6d6d9;--_if-muted:#9a9aa0;--_if-bar:#e6e6e8;--_if-accent-fill:#e4fbf8;--_if-accent-mid:#84ebdd;--_if-cursor:#ffffff;--_if-cursor-edge:#2a2a2a;--_if-shadow:#2a2a2a}
@media (prefers-color-scheme: dark){:scope{--_ground:#101112;--_ink:#dadadc;--_accent:#3fdec9;--_if-surface:#1a1b1d;--_if-raised:#1f2023;--_if-line:#34363b;--_if-muted:#7c7d84;--_if-bar:#2a2b2f;--_if-accent-fill:#0f2e2a;--_if-accent-mid:#178c7d;--_if-cursor:#e9e9ea;--_if-cursor-edge:#101112;--_if-shadow:#101112}}
:scope{--_if-accent-auto-fill:color-mix(in oklab, var(--illos-accent) 12%, var(--illos-ground, var(--_ground)));--_if-accent-auto-mid:color-mix(in oklab, var(--illos-accent) 55%, var(--illos-ground, var(--_ground)))}
:scope{stroke:none}
text{stroke:none;font-family:"Wanted Sans Variable","Pretendard Variable",system-ui,sans-serif;letter-spacing:-0.02em}
@keyframes if-calendar-booking_cursor{0%{transform:translate(372px,334px)}5.556%{transform:translate(372px,334px);animation-timing-function:cubic-bezier(0.77,0,0.175,1)}18.056%{transform:translate(576px,360px)}25%{transform:translate(576px,360px);animation-timing-function:cubic-bezier(0.77,0,0.175,1)}40.278%{transform:translate(424px,197px)}43.056%{transform:translate(424px,197px);animation-timing-function:cubic-bezier(0.77,0,0.175,1)}90.278%{transform:translate(372px,334px)}100%{transform:translate(372px,334px)}}
.cur-move{transform:translate(372px,334px);animation:if-calendar-booking_cursor 3.6s linear}
@keyframes if-calendar-booking_press{0%{transform:scale(1)}18.056%{transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}20.278%{transform:scale(0.88);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}25.833%{transform:scale(1)}40.278%{transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}42.5%{transform:scale(0.88);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}48.056%{transform:scale(1)}100%{transform:scale(1)}}
.cur-press{transform:scale(1);animation:if-calendar-booking_press 3.6s linear}
@keyframes if-calendar-booking_cancel{0%{opacity:1;transform:scale(1)}18.056%{opacity:1;transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}20.278%{opacity:1;transform:scale(0.97);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}25%{opacity:1;transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}31.111%{opacity:0;transform:scale(0.92)}52.778%{opacity:0;transform:scale(0.92);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}61.111%{opacity:1;transform:scale(1)}100%{opacity:1;transform:scale(1)}}
.cancel{transform-box:fill-box;transform-origin:50% 50%;opacity:1;transform:scale(1);animation:if-calendar-booking_cancel 3.6s linear}
@keyframes if-calendar-booking_slot{0%{transform:scale(1)}40.278%{transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}42.5%{transform:scale(0.97);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}49.444%{transform:scale(1)}100%{transform:scale(1)}}
.slot{transform-box:fill-box;transform-origin:50% 50%;transform:scale(1);animation:if-calendar-booking_slot 3.6s linear}
@keyframes if-calendar-booking_on{0%{opacity:1}20.833%{opacity:1;animation-timing-function:cubic-bezier(0.23,1,0.32,1)}29.167%{opacity:0}42.5%{opacity:0;animation-timing-function:cubic-bezier(0.23,1,0.32,1)}50.833%{opacity:1}100%{opacity:1}}
.on{opacity:1;animation:if-calendar-booking_on 3.6s linear}
@keyframes if-calendar-booking_shift{0%{transform:translateX(18px)}20.833%{transform:translateX(18px);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}29.167%{transform:translateX(0px)}42.5%{transform:translateX(0px);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}50.833%{transform:translateX(18px)}100%{transform:translateX(18px)}}
.shift{transform:translateX(18px);animation:if-calendar-booking_shift 3.6s linear}
@keyframes if-calendar-booking_tick{0%{opacity:1}20.833%{opacity:1;animation-timing-function:cubic-bezier(0.23,1,0.32,1)}26.389%{opacity:0}29.167%{opacity:0}30%{opacity:1}100%{opacity:1}}
.tick{opacity:1;animation:if-calendar-booking_tick 3.6s linear}
@keyframes if-calendar-booking_wipe{0%{transform:scaleX(0)}27.778%{transform:scaleX(0)}28.333%{transform:scaleX(1)}45.833%{transform:scaleX(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}55.556%{transform:scaleX(0)}100%{transform:scaleX(0)}}
.wipe{transform-box:fill-box;transform-origin:100% 50%;transform:scaleX(0);animation:if-calendar-booking_wipe 3.6s linear}
@keyframes if-calendar-booking_booked{0%{opacity:1;transform:scale(1)}21.667%{opacity:1;transform:scale(1);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}27.778%{opacity:0;transform:scale(0.92)}47.222%{opacity:0;transform:scale(0.92);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}56.944%{opacity:1;transform:scale(1)}100%{opacity:1;transform:scale(1)}}
.booked{transform-box:fill-box;transform-origin:50% 50%;opacity:1;transform:scale(1);animation:if-calendar-booking_booked 3.6s linear}
@keyframes if-calendar-booking_pick{0%{opacity:0;transform:translateY(10px)}23.611%{opacity:0;transform:translateY(10px);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}30.556%{opacity:1;transform:translateY(0px)}42.5%{opacity:1;transform:translateY(0px);animation-timing-function:cubic-bezier(0.23,1,0.32,1)}48.056%{opacity:0;transform:translateY(-10px)}100%{opacity:0;transform:translateY(10px)}}
.pick{opacity:0;transform:translateY(10px);animation:if-calendar-booking_pick 3.6s linear}
*{animation-iteration-count:1!important;animation-fill-mode:both!important;animation-play-state:var(--illos-play,running)!important}
@media (prefers-reduced-motion: reduce){*{animation:none!important}}
}
</style>
<path d="M138.4,34 H581.6 C626.75,34 636,43.25 636,88.4 V365.6 C636,410.75 626.75,420 581.6,420 H138.4 C93.25,420 84,410.75 84,365.6 V88.4 C84,43.25 93.25,34 138.4,34 Z" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><path d="M155.2,70 H162.8 C185.38,70 190,74.62 190,97.2 V104.8 C190,127.38 185.38,132 162.8,132 H155.2 C132.62,132 128,127.38 128,104.8 V97.2 C128,74.62 132.62,70 155.2,70 Z" fill="var(--illos-if-surface,var(--_if-surface))" stroke="var(--illos-if-bar,var(--_if-bar))" stroke-width="2"/><g data-icon="Calendar01" transform="translate(139,81) scale(1.6667)" fill="none"><path d="M16 2V6M8 2V6" stroke="var(--illos-ink,var(--_ink))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2"/><path d="M13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4Z" stroke="var(--illos-ink,var(--_ink))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2"/><path d="M3 10H21" stroke="var(--illos-ink,var(--_ink))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2"/><path d="M10 18.5002L9.99999 13.8474C9.99999 13.6557 9.86325 13.5002 9.69458 13.5002H9M14 18.4983L15.4855 13.8923C15.4951 13.8626 15.5 13.8315 15.5 13.8002C15.5 13.6346 15.3657 13.5002 15.2 13.5002L13 13.5" stroke="var(--illos-ink,var(--_ink))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2"/></g><text x="214" y="96" fill="var(--illos-ink,var(--_ink))" font-size="30" font-weight="600" text-anchor="start">예약 요청</text><text x="213" y="125" fill="var(--illos-if-muted,var(--_if-muted))" font-size="21" font-weight="500" text-anchor="start">11월 18일 화요일</text><g data-icon="Clock01" transform="translate(452.7,84) scale(1.4167)" fill="none"><circle cx="12" cy="12" r="10" stroke="var(--illos-if-muted,var(--_if-muted))" stroke-width="1.412"/><path d="M12 8V12L14 14" stroke="var(--illos-if-muted,var(--_if-muted))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.412"/></g><text x="497" y="111" fill="var(--illos-if-muted,var(--_if-muted))" font-size="22" font-weight="500" text-anchor="start">90분</text><rect data-pill="" x="128" y="160" width="144" height="62" rx="31" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><path fill="var(--illos-ink,var(--_ink))" stroke="none" d="M178.8 200.8q-1.7 0-3-0.7q-1.3-0.7-2.1-1.9q-0.9-1.1-1.1-2.7l2.9 0q0.3 1.2 1.1 2q0.9 0.7 2.2 0.7q1.4 0 2.4-0.8q1-0.8 1.5-2.3q0.5-1.6 0.5-3.7l-0.1 0q-0.5 0.8-1.2 1.4q-0.7 0.5-1.6 0.8q-0.9 0.4-1.9 0.4q-1.7 0-3-0.8q-1.4-0.8-2.1-2.2q-0.8-1.5-0.8-3.2q0-1.9 0.8-3.3q0.8-1.5 2.3-2.4q1.5-0.8 3.5-0.8q1.2 0 2.5 0.5q1.2 0.4 2.2 1.5q1 1 1.6 2.7q0.6 1.8 0.6 4.4q0 2.5-0.5 4.4q-0.5 1.9-1.4 3.2q-1 1.4-2.3 2.1q-1.3 0.7-3 0.7zm0.2-9.2q0.8 0 1.5-0.3q0.7-0.3 1.2-0.9q0.6-0.5 0.9-1.2q0.2-0.7 0.2-1.5q0-1.1-0.4-2q-0.5-0.8-1.4-1.4q-0.8-0.5-1.9-0.5q-1.1 0-2 0.5q-0.8 0.5-1.3 1.4q-0.5 0.9-0.5 2q0 1.1 0.5 2q0.5 0.9 1.3 1.4q0.8 0.5 1.9 0.5zm12.5 9.1q-0.7 0-1.3-0.6q-0.5-0.5-0.5-1.3q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.3q-0.6 0.6-1.4 0.6zm0-10q-0.7 0-1.3-0.5q-0.5-0.6-0.5-1.4q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.4q-0.6 0.5-1.4 0.5zm12.4 10.1q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9zm16.9 2.5q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9z"/><g class="slot"><rect data-pill="" x="288" y="160" width="144" height="62" rx="31" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><g class="on"><rect data-pill="" x="288" y="160" width="144" height="62" rx="31" fill="var(--illos-if-accent-fill,var(--_if-accent-auto-fill,var(--_if-accent-fill)))" stroke="var(--illos-accent,var(--_accent))" stroke-width="2"/></g><g class="tick"><g data-icon="Tick02" transform="translate(304.2,177) scale(1.1667)" fill="none"><path d="M5 14L8.5 17.5L19 6.5" stroke="var(--illos-accent,var(--_accent))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.714"/></g></g><g class="wipe"><circle cx="318.2" cy="191" r="13" fill="var(--illos-if-raised,var(--_if-raised))" stroke="none"/><circle class="on" cx="318.2" cy="191" r="13" fill="var(--illos-if-accent-fill,var(--_if-accent-auto-fill,var(--_if-accent-fill)))" stroke="none"/></g><g class="shift"><path fill="var(--illos-ink,var(--_ink))" stroke="none" d="M337.1 200.5l-12 0l0-2.4l5 0l0-13.9l-0.1 0l-4.5 3.3l0-2.9l4.1-3l3.4 0l0 16.5l4.1 0zm10.5 0.3q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9zm12.4 2.4q-0.7 0-1.3-0.6q-0.5-0.5-0.5-1.3q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.3q-0.6 0.6-1.4 0.6zm0-10q-0.7 0-1.3-0.5q-0.5-0.6-0.5-1.4q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.4q-0.6 0.5-1.4 0.5zm12.3 10.1q-2 0-3.4-0.7q-1.5-0.7-2.4-1.8q-0.9-1.2-0.9-2.8l2.9 0q0.1 0.9 0.6 1.5q0.5 0.6 1.3 0.9q0.8 0.4 1.8 0.4q1.1 0 2-0.4q0.8-0.4 1.3-1.1q0.5-0.7 0.5-1.6q0-0.9-0.5-1.7q-0.4-0.7-1.4-1.1q-0.9-0.4-2.2-0.4l-1.6 0l0-2.4l1.6 0q1.1 0 1.9-0.3q0.8-0.4 1.2-1.1q0.5-0.6 0.5-1.6q0-0.8-0.4-1.5q-0.4-0.6-1.1-1q-0.8-0.3-1.7-0.3q-0.9 0-1.7 0.3q-0.8 0.3-1.3 0.9q-0.5 0.6-0.6 1.5l-2.7 0q0-1.5 0.9-2.7q0.8-1.2 2.3-1.8q1.4-0.7 3.1-0.7q1.8 0 3.2 0.7q1.3 0.8 2 1.9q0.8 1.2 0.8 2.6q0 1.6-0.9 2.7q-0.9 1.1-2.4 1.5l0 0.1q1.3 0.2 2.2 0.8q0.8 0.6 1.3 1.6q0.5 0.9 0.5 2.1q0 1.6-0.9 2.8q-0.9 1.2-2.4 1.9q-1.5 0.8-3.4 0.8zm16.9 0q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9z"/><g class="on"><path fill="var(--illos-accent,var(--_accent))" stroke="none" d="M337.1 200.5l-12 0l0-2.4l5 0l0-13.9l-0.1 0l-4.5 3.3l0-2.9l4.1-3l3.4 0l0 16.5l4.1 0zm10.5 0.3q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9zm12.4 2.4q-0.7 0-1.3-0.6q-0.5-0.5-0.5-1.3q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.3q-0.6 0.6-1.4 0.6zm0-10q-0.7 0-1.3-0.5q-0.5-0.6-0.5-1.4q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.4q-0.6 0.5-1.4 0.5zm12.3 10.1q-2 0-3.4-0.7q-1.5-0.7-2.4-1.8q-0.9-1.2-0.9-2.8l2.9 0q0.1 0.9 0.6 1.5q0.5 0.6 1.3 0.9q0.8 0.4 1.8 0.4q1.1 0 2-0.4q0.8-0.4 1.3-1.1q0.5-0.7 0.5-1.6q0-0.9-0.5-1.7q-0.4-0.7-1.4-1.1q-0.9-0.4-2.2-0.4l-1.6 0l0-2.4l1.6 0q1.1 0 1.9-0.3q0.8-0.4 1.2-1.1q0.5-0.6 0.5-1.6q0-0.8-0.4-1.5q-0.4-0.6-1.1-1q-0.8-0.3-1.7-0.3q-0.9 0-1.7 0.3q-0.8 0.3-1.3 0.9q-0.5 0.6-0.6 1.5l-2.7 0q0-1.5 0.9-2.7q0.8-1.2 2.3-1.8q1.4-0.7 3.1-0.7q1.8 0 3.2 0.7q1.3 0.8 2 1.9q0.8 1.2 0.8 2.6q0 1.6-0.9 2.7q-0.9 1.1-2.4 1.5l0 0.1q1.3 0.2 2.2 0.8q0.8 0.6 1.3 1.6q0.5 0.9 0.5 2.1q0 1.6-0.9 2.8q-0.9 1.2-2.4 1.9q-1.5 0.8-3.4 0.8zm16.9 0q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9z"/></g></g></g><rect data-pill="" x="448" y="160" width="144" height="62" rx="31" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><path fill="var(--illos-ink,var(--_ink))" stroke="none" d="M497.1 200.5l-12 0l0-2.4l5 0l0-13.9l-0.1 0l-4.5 3.3l0-2.9l4.1-3l3.4 0l0 16.5l4.1 0zm16.8 0l-12 0l0-2.4l5 0l0-13.9l-0.1 0l-4.5 3.3l0-2.9l4.1-3l3.4 0l0 16.5l4.1 0zm6.1 0.2q-0.7 0-1.3-0.6q-0.5-0.5-0.5-1.3q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.3q-0.6 0.6-1.4 0.6zm0-10q-0.7 0-1.3-0.5q-0.5-0.6-0.5-1.4q0-0.8 0.5-1.3q0.6-0.5 1.3-0.5q0.8 0 1.4 0.5q0.5 0.5 0.5 1.3q0 0.8-0.5 1.4q-0.6 0.5-1.4 0.5zm12.3 10.1q-2 0-3.4-0.7q-1.5-0.7-2.4-1.8q-0.9-1.2-0.9-2.8l2.9 0q0.1 0.9 0.6 1.5q0.5 0.6 1.3 0.9q0.8 0.4 1.8 0.4q1.1 0 2-0.4q0.8-0.4 1.3-1.1q0.5-0.7 0.5-1.6q0-0.9-0.5-1.7q-0.4-0.7-1.4-1.1q-0.9-0.4-2.2-0.4l-1.6 0l0-2.4l1.6 0q1.1 0 1.9-0.3q0.8-0.4 1.2-1.1q0.5-0.6 0.5-1.6q0-0.8-0.4-1.5q-0.4-0.6-1.1-1q-0.8-0.3-1.7-0.3q-0.9 0-1.7 0.3q-0.8 0.3-1.3 0.9q-0.5 0.6-0.6 1.5l-2.7 0q0-1.5 0.9-2.7q0.8-1.2 2.3-1.8q1.4-0.7 3.1-0.7q1.8 0 3.2 0.7q1.3 0.8 2 1.9q0.8 1.2 0.8 2.6q0 1.6-0.9 2.7q-0.9 1.1-2.4 1.5l0 0.1q1.3 0.2 2.2 0.8q0.8 0.6 1.3 1.6q0.5 0.9 0.5 2.1q0 1.6-0.9 2.8q-0.9 1.2-2.4 1.9q-1.5 0.8-3.4 0.8zm16.9 0q-2.2 0-3.7-1.2q-1.5-1.1-2.3-3.3q-0.8-2.2-0.8-5.2q0-3.1 0.8-5.3q0.8-2.2 2.3-3.3q1.5-1.2 3.7-1.2q2.2 0 3.7 1.2q1.6 1.1 2.4 3.3q0.7 2.2 0.7 5.3q0 3-0.7 5.2q-0.8 2.2-2.3 3.3q-1.6 1.2-3.8 1.2zm0-2.5q1.3 0 2.2-0.9q0.9-0.8 1.4-2.4q0.4-1.6 0.4-3.9q0-2.4-0.4-4q-0.5-1.6-1.4-2.5q-0.9-0.8-2.2-0.8q-1.3 0-2.2 0.8q-0.9 0.9-1.3 2.5q-0.5 1.6-0.5 4q0 2.3 0.5 3.9q0.4 1.6 1.3 2.4q0.9 0.9 2.2 0.9z"/><rect data-pill="" x="128" y="236" width="144" height="62" rx="31" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><text x="200" y="277" fill="var(--illos-ink,var(--_ink))" font-size="24" font-weight="500" text-anchor="middle">13:00</text><rect data-pill="" x="288" y="236" width="144" height="62" rx="31" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><text x="360" y="277" fill="var(--illos-ink,var(--_ink))" font-size="24" font-weight="500" text-anchor="middle">14:30</text><rect data-pill="" x="448" y="236" width="144" height="62" rx="31" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><text x="520" y="277" fill="var(--illos-ink,var(--_ink))" font-size="24" font-weight="500" text-anchor="middle">16:00</text><g class="pick"><text x="130" y="360" fill="var(--illos-if-muted,var(--_if-muted))" font-size="22" font-weight="500" text-anchor="start">시간을 골라 주세요</text></g><g class="booked"><rect data-pill="" x="128" y="322" width="183.78" height="58" rx="29" fill="var(--illos-if-accent-fill,var(--_if-accent-auto-fill,var(--_if-accent-fill)))" stroke="none" stroke-width="2"/><g data-icon="CalendarCheck01" transform="translate(150,334) scale(1.4167)" fill="none"><path d="M16 2V6M8 2V6" stroke="var(--illos-accent,var(--_accent))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.412"/><path d="M3 10H21" stroke="var(--illos-accent,var(--_accent))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.412"/><path d="M21 14V12C21 8.22876 21 6.34315 19.8284 5.17157C18.6569 4 16.7712 4 13 4H11C7.22876 4 5.34315 4 4.17157 5.17157C3 6.34315 3 8.22876 3 12V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22H12" stroke="var(--illos-accent,var(--_accent))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.412"/><path d="M15 20.3333C15 20.3333 15.875 20.3333 16.75 22C16.75 22 19.5294 17.8333 22 17" stroke="var(--illos-accent,var(--_accent))" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.412"/></g><text x="194" y="359" fill="var(--illos-accent,var(--_accent))" font-size="22" font-weight="600" text-anchor="start">예약 확정</text></g><g class="cancel"><path d="M483.2,322 H564.8 C587.38,322 592,326.62 592,349.2 V352.8 C592,375.38 587.38,380 564.8,380 H483.2 C460.62,380 456,375.38 456,352.8 V349.2 C456,326.62 460.62,322 483.2,322 Z" fill="var(--illos-if-raised,var(--_if-raised))" stroke="var(--illos-if-line,var(--_if-line))" stroke-width="2"/><text x="524" y="359" fill="var(--illos-ink,var(--_ink))" font-size="22" font-weight="500" text-anchor="middle">취소</text></g><g class="cur-move"><g class="cur-press"><g data-icon="Cursor01" transform="translate(-15.19,-4) scale(2)" fill="var(--illos-if-cursor,var(--_if-cursor))"><path d="M5.10772 14.3857L5.58594 7.91256C5.61875 7.46854 5.64642 7.05187 5.67232 6.66186C5.85017 3.98379 5.94481 2.55876 7.04807 2.10979C8.15132 1.66082 9.2022 2.61969 11.1771 4.42168C11.4647 4.68413 11.772 4.96446 12.1018 5.26093L16.9102 9.58273C18.2626 10.7983 18.9389 11.4062 18.9934 11.9885C19.0309 12.3882 18.9067 12.7862 18.6489 13.0924C18.2733 13.5385 17.3734 13.6473 15.5737 13.8647C14.8156 13.9563 14.4365 14.0021 14.2073 14.2038C14.0479 14.344 13.9376 14.5321 13.8925 14.7404C13.8277 15.0399 13.9707 15.3964 14.2567 16.1095L15.7394 19.8058C15.9107 20.2328 15.9963 20.4464 15.995 20.6429C15.9932 20.9078 15.8865 21.1609 15.6986 21.3462C15.5591 21.4837 15.3471 21.57 14.9232 21.7425C14.4993 21.915 14.2873 22.0013 14.0921 22C13.8292 21.9982 13.5778 21.8907 13.3939 21.7015C13.2574 21.561 13.1717 21.3475 13.0004 20.9204L11.5177 17.2241C11.2317 16.5111 11.0887 16.1545 10.8355 15.9844C10.6595 15.8662 10.4503 15.8081 10.239 15.8187C9.935 15.834 9.63074 16.0663 9.02224 16.5308C7.57763 17.6337 6.85532 18.1851 6.27746 18.1269C5.88085 18.0871 5.51701 17.8877 5.26831 17.574C4.90595 17.1169 4.9732 16.2065 5.10772 14.3857Z" stroke="var(--illos-if-cursor-edge,var(--_if-cursor-edge))" stroke-linejoin="round" stroke-width="1"/></g></g></g>
</svg>`;

export default function IllosCalendarBooking({ className, style }: { className?: string; style?: CSSProperties }) {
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
