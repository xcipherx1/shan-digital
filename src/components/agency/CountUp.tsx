"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { money, moneyShort } from "@/lib/agency/format";

type Kind = "money" | "moneyShort" | "number" | "percent";

/**
 * Figures count up on mount — the one piece of Rapport's motion that earns its
 * place on a dashboard, because it draws the eye to the number that changed.
 *
 * `kind` rather than a formatter prop: a function prop would be a new value on
 * every render and re-trigger the tween forever.
 */
function render(kind: Kind, n: number): string {
  switch (kind) {
    case "money":
      return money(Math.round(n));
    case "moneyShort":
      return moneyShort(Math.round(n));
    case "percent":
      return `${Math.round(n)}%`;
    default:
      return String(Math.round(n));
  }
}

export default function CountUp({
  value,
  kind = "number",
  duration = 0.9,
}: {
  value: number;
  kind?: Kind;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      if (reduced) {
        el.textContent = render(kind, value);
        return;
      }

      const proxy = { n: 0 };
      const tween = gsap.to(proxy, {
        n: value,
        duration,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = render(kind, proxy.n);
        },
      });

      // Kill on cleanup, or StrictMode's double-mount leaves two tweens
      // fighting over the same element.
      return () => {
        tween.kill();
      };
    },
    { dependencies: [value, kind, duration, reduced] },
  );

  // Rendered server-side as the final value, so the figure is correct even
  // before JavaScript runs.
  return <span ref={ref}>{render(kind, value)}</span>;
}
