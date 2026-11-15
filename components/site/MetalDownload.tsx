"use client";

import dynamic from "next/dynamic";
import "@designcodeio/threeui/style.css";
import { APP_STORE_URL } from "@/lib/constants";

// ThreeUI Liquid Metal Button for the one primary action on the page. It renders in
// an iframe and reports clicks by message, so it opens the App Store itself; a real
// link sits alongside for crawlers, screen readers and no-JS visitors.
const LiquidMetalButton = dynamic(
  () => import("@designcodeio/threeui/components/LiquidMetalButton").then((m) => m.LiquidMetalButton),
  {
    ssr: false,
    loading: () => <span className="block h-full w-full rounded-full bg-white/90" />,
  },
);

export default function MetalDownload() {
  return (
    <div className="relative">
      <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="sr-only">
        App Store에서 파츠 앱 다운로드
      </a>
      {/* The frame needs room for the bloom (~324×234 for a 52px pill) and paints on
          near-black; negative margins keep the layout at button size, and screen
          blending drops the black so only the metal and its glow show. */}
      <div aria-hidden="true" className="-mx-[47px] -my-[91px] h-[234px] w-[324px] mix-blend-screen">
        <LiquidMetalButton
          variant="pill"
          text="앱 다운로드"
          embedded={false}
          onClick={() => window.open(APP_STORE_URL, "_blank", "noopener,noreferrer")}
        />
      </div>
    </div>
  );
}
