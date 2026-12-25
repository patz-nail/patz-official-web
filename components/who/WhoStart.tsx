"use client";

import { useEffect, useLayoutEffect } from "react";
import { readWho, switchWho, type Who } from "./who";
import "./who.css";

// Same rules as readWho(), run before first paint so the other side never flashes.
const BOOT = `(function(){var q=new URLSearchParams(location.search).get("who"),h=location.hash,w=q==="guest"||q==="owner"?q:/^#(partner|apply|join|feat|flow|gather|fit|.+-owner)$/.test(h)?"owner":h&&h!=="#top"?"guest":null;try{if(w)sessionStorage.setItem("patz-who",w);else w=sessionStorage.getItem("patz-who")}catch(e){}document.documentElement.dataset.who=w==="owner"?w:"guest"})()`;

// Opens the main page on the guests' side, or on the side the address or this tab already chose.
export default function WhoStart() {
  // The script above does not run when the page is reached from another page of the site.
  useLayoutEffect(() => {
    readWho();
  }, []);

  // A link to the other side's section (사장님 센터 보기) switches sides first.
  useEffect(() => {
    const on = () => {
      const h = location.hash;
      const w: Who | null = /^#(partner|apply|join|feat|flow|gather|fit|.+-owner)$/.test(h) ? "owner" : h.length > 1 && document.getElementById(h.slice(1))?.closest<HTMLElement>("[data-for]")?.dataset.for === "guest" ? "guest" : null;
      if (w && document.documentElement.dataset.who !== w) switchWho(w, h === "#partner" ? undefined : h);
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  return <script dangerouslySetInnerHTML={{ __html: BOOT }} />;
}
