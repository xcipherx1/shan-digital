"use client";

import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/useTheme";

/** Switches theme; the new one opens outwards from the button like a dropped pin. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const dark = useTheme() === "dark";

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const next = dark ? "light" : "dark";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {} // private mode: the choice just lasts for this visit
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document
      .startViewTransition(apply)
      .ready.then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
          { duration: 700, easing: "cubic-bezier(0.2,0.8,0.2,1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
  }

  return (
    <button type="button" onClick={toggle} aria-label="Dark theme" aria-pressed={dark} className={`grid cursor-pointer place-items-center ${className}`}>
      <Sun className="hidden size-6 dark:block" aria-hidden />
      <Moon className="size-6 dark:hidden" aria-hidden />
    </button>
  );
}
