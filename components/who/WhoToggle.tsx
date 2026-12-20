"use client";

import { useSyncExternalStore } from "react";
import WhoIcon from "./WhoIcon";
import { switchWho, type Who } from "./who";

const SIDES: [Who, string][] = [["guest", "손님"], ["owner", "사장님"]];
const watch = (on: () => void) => {
  const mo = new MutationObserver(on);
  mo.observe(document.documentElement, { attributeFilter: ["data-who"] });
  return () => mo.disconnect();
};

// Both sides in every menu. A pink pill slides to the chosen one; the other stays readable beside it.
export default function WhoToggle({ className = "", onDone }: { className?: string; onDone?: () => void }) {
  const who = useSyncExternalStore(watch, () => document.documentElement.dataset.who, () => undefined);
  return (
    <div className={`wt ${className}`} role="group" aria-label="손님 화면과 사장님 화면 바꾸기">
      {SIDES.map(([w, t]) => (
        <button
          key={w}
          type="button"
          data-side={w}
          aria-pressed={who === w}
          onClick={() => {
            onDone?.();
            if (who === w) return;
            if (location.hash || location.search) history.replaceState(null, "", location.pathname);
            switchWho(w);
          }}
        >
          <WhoIcon who={w} />
          {t}
        </button>
      ))}
    </div>
  );
}
