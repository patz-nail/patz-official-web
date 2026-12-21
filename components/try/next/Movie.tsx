"use client";

import { useEffect, useRef } from "react";

// A phone-shaped clip. It only downloads and plays while it is the chosen one and on screen.
// With onEnd it plays once and hands over instead of looping; onTime reports 0..1 along the way.
export default function Movie({ name, alt, on = true, className = "", onEnd, onTime }: { name: string; alt: string; on?: boolean; className?: string; onEnd?: () => void; onTime?: (p: number) => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.controls = true;
      return;
    }
    if (!on) {
      v.pause();
      return;
    }
    v.currentTime = 0;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [on]);
  return <video ref={ref} className={`ow-clip ${className}`} src={`/videos/app-${name}.mp4`} poster={`/videos/app-${name}.jpg`} aria-label={alt} muted loop={!onEnd} onEnded={onEnd} onTimeUpdate={onTime && ((e) => onTime(e.currentTarget.currentTime / (e.currentTarget.duration || 1)))} playsInline preload="none" />;
}
