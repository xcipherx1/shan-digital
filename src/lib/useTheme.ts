"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const read = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};

/** The theme on <html data-theme>, set before first paint by the script in the root layout. */
export const useTheme = () => useSyncExternalStore(subscribe, read, () => "light" as Theme);
