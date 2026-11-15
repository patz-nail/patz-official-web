"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Starts a timeline once the element is half in view, and replays it on hover
// (fine pointers only). Returns a run counter: bump it and the timeline restarts.
export function usePlayInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [run, setRun] = useState(0);
  const busyRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const start = () => {
      if (busyRef.current) return;
      setRun((r) => r + 1);
    };
    const io = new IntersectionObserver(([e]) => e.isIntersecting && start(), { threshold: 0.5 });
    io.observe(el);
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (hover) el.addEventListener("mouseenter", start);
    return () => {
      io.disconnect();
      if (hover) el.removeEventListener("mouseenter", start);
    };
  }, []);

  // a timeline marks itself busy so hovering does not restart it halfway
  const setBusy = useCallback((b: boolean) => {
    busyRef.current = b;
  }, []);

  return { ref, run, setBusy };
}

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
