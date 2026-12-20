"use client";

import { useEffect, useRef, useState } from "react";

// Partner feature tabs. Each tab plays a clip recorded from the owner app
// (`video` is the path without extension: .mp4 plus a .jpg poster); when a clip ends the next tab takes over, and the bar shows progress.
export type PartnerTab = { key: string; label: string; title: string; points: string[]; video: string };

export default function PartnerTabs({ tabs }: { tabs: PartnerTab[] }) {
  const [i, setI] = useState(0);
  const [progress, setProgress] = useState(0);
  const video = useRef<HTMLVideoElement>(null);

  const go = (k: number) => {
    setProgress(0);
    setI(k);
  };

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  }, [i]);

  const tab = tabs[i];

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
      <div>
        <div role="tablist" aria-label="사장님 센터 기능" className="flex flex-col gap-1.5">
          {tabs.map((t, k) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              id={`ptab-${t.key}`}
              aria-selected={k === i}
              aria-controls="ptab-panel"
              onClick={() => go(k)}
              className={`press relative overflow-hidden rounded-2xl px-5 py-4 text-left transition-colors ${k === i ? "bg-white/10" : "hover:bg-white/5"}`}
            >
              <span className="flex items-baseline gap-3">
                <span className={`text-[17px] font-semibold md:text-[18px] ${k === i ? "text-white" : "text-white/55"}`}>{t.label}</span>
              </span>
              {/* Inactive details stay in the HTML (hidden) so crawlers read every feature */}
              {(
                <span className={`mt-3 ${k === i ? "block" : "hidden"}`}>
                  <span className="block text-[15px] leading-[1.6] font-medium text-white/90 break-keep">{t.title}</span>
                  <span className="mt-2 flex flex-col gap-1.5">
                    {t.points.map((p) => (
                      <span key={p} className="flex gap-2 text-[14px] leading-[1.55] text-white/60 break-keep">
                        <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-brand-pink" />
                        {p}
                      </span>
                    ))}
                  </span>
                </span>
              )}
              {k === i && (
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-[2px] bg-brand-pink" style={{ width: `${progress * 100}%` }} />
              )}
            </button>
          ))}
        </div>
      </div>

      <div id="ptab-panel" role="tabpanel" aria-labelledby={`ptab-${tab.key}`} className="flex items-center justify-center rounded-[24px] bg-white/[0.06] px-6 py-10 md:rounded-[28px] md:py-14">
        <video
          ref={video}
          key={tab.video}
          src={`${tab.video}.mp4`}
          poster={`${tab.video}.jpg`}
          muted
          playsInline
          autoPlay
          preload="metadata"
          aria-label={`${tab.label} 기능 시연 영상`}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress(v.currentTime / v.duration);
          }}
          onEnded={() => go((i + 1) % tabs.length)}
          className="aspect-[402/874] w-[240px] rounded-[12.5%/5.8%] bg-white object-cover object-top shadow-[0_0_0_7px_#05061a,0_0_0_8px_rgb(255_255_255/0.14),0_40px_80px_-24px_rgb(0_0_0/0.7)] md:w-[300px]"
        />
      </div>
    </div>
  );
}
