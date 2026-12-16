"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { rankColour } from "./rank";

/** The wordmark. Its dot is a live ranking: 20 at the top of the page, 1 when you reach the audit. */
export default function LiveLogo() {
  const dot = useRef<HTMLSpanElement>(null);
  const path = usePathname();

  useEffect(() => {
    const update = () => {
      if (!dot.current) return;
      const bottom = document.documentElement.scrollHeight - window.innerHeight;
      const goal = document.getElementById("audit");
      const at = goal ? goal.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.6 : bottom;
      // On the contact page the form is already on screen, so count down to the end instead.
      const end = at > 0 ? at : bottom;
      const p = end > 0 ? Math.min(1, window.scrollY / end) : 1;
      const rank = Math.max(1, Math.round(20 - 19 * p));
      dot.current.textContent = String(rank);
      dot.current.style.backgroundColor = rankColour(rank);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [path]);

  return (
    <span className="flex items-end gap-1.5" aria-hidden>
      <span className="font-display text-[2rem] font-extrabold leading-none tracking-[-0.04em] lg:text-[2.5rem]">Shan</span>
      <span
        ref={dot}
        className="mb-0.5 grid size-6 place-items-center rounded-full text-xs font-bold leading-none text-black transition-colors duration-300 lg:size-[1.875rem] lg:text-[0.95rem]"
        style={{ backgroundColor: rankColour(20) }}
      >
        20
      </span>
    </span>
  );
}
