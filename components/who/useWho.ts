"use client";

import { useSyncExternalStore } from "react";

const watch = (on: () => void) => {
  const mo = new MutationObserver(on);
  mo.observe(document.documentElement, { attributeFilter: ["data-who"] });
  return () => mo.disconnect();
};

// The side showing now, kept up to date when it changes. Undefined until one is picked.
export const useWho = () => useSyncExternalStore(watch, () => document.documentElement.dataset.who, () => undefined);
