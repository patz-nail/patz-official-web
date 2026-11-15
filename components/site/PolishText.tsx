"use client";

import dynamic from "next/dynamic";
import "@designcodeio/threeui/style.css";

// Headline letters filled with moving nail polish (ThreeUI LiquidForm, MIT).
// Inside one isolated group: a pink base, the liquid render screened on top for the
// gloss, then the real <h1> as white-on-black multiplied over it — so the polish only
// shows inside the letterforms. The group is screened onto the ink hero, which drops
// the black. Before WebGL loads (or without it) the letters are plain polish pink.
const LiquidFormBackground = dynamic(
  () => import("@designcodeio/threeui/components/LiquidFormBackground").then((m) => m.LiquidFormBackground),
  { ssr: false },
);

export default function PolishText({ lines, className }: { lines: string[]; className: string }) {
  return (
    <div className="relative isolate mix-blend-screen">
      <div aria-hidden="true" className="absolute inset-0 bg-[#d4145a]" />
      {/* the shader tone-maps its backdrop to grey; crush it to black so only gloss is added */}
      <div aria-hidden="true" className="absolute inset-0 mix-blend-screen [&_canvas]:[filter:brightness(0.85)_contrast(2.1)_saturate(0)]">
        <LiquidFormBackground morph={1.1} speed={0.6} metal={1} camera={2.4} mouseAmount={0.45} noiseScale={1.2} />
      </div>
      <h1 className={`relative bg-black text-white mix-blend-multiply ${className}`}>
        {lines.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </h1>
    </div>
  );
}
