"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, MOTION_OK } from "@/lib/gsap";

/** The one motion vocabulary. Every page uses these timings, nothing else. */
export const MOTION = { ease: "expo.out", dur: 1.1, stagger: 0.07, start: "top 88%" } as const;

const fmt = (n: number, dec: number) =>
  n.toLocaleString("en-GB", { minimumFractionDigits: dec, maximumFractionDigits: dec });

/**
 * Site-wide scroll choreography, driven by data attributes:
 *  data-split     masked word reveal (see Split)
 *  data-fade      rise + fade (data-reveal is an alias)
 *  data-drop      falls into place like a map pin
 *  data-countup   number counts up; data-prefix / data-suffix kept
 *  data-parallax  drifts by N% while scrolling past
 *  data-unveil    image opens from a rounded inset and settles
 * Anything inside [data-hero] is left to the hero's own timeline.
 */
export default function Choreo() {
  const path = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const free = (sel: string) => gsap.utils.toArray<HTMLElement>(sel).filter((el) => !el.closest("[data-hero]"));

      free("[data-split]").forEach((el) => {
        gsap.from(el.querySelectorAll(".split-line > span"), {
          yPercent: 115,
          duration: MOTION.dur,
          ease: MOTION.ease,
          stagger: 0.045,
          scrollTrigger: { trigger: el, start: MOTION.start, once: true },
        });
      });

      const fades = free("[data-fade],[data-reveal]");
      if (fades.length) gsap.set(fades, { y: 48, autoAlpha: 0 });
      ScrollTrigger.batch(fades, {
        start: MOTION.start,
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { y: 0, autoAlpha: 1, duration: MOTION.dur, ease: MOTION.ease, stagger: MOTION.stagger, overwrite: true }),
      });

      free("[data-drop]").forEach((el) => {
        gsap.from(el, { y: -90, autoAlpha: 0, duration: 0.9, ease: "back.out(1.4)", scrollTrigger: { trigger: el, start: "top 80%", once: true } });
      });

      free("[data-countup]").forEach((el) => {
        const raw = el.dataset.countup ?? "0";
        const target = parseFloat(raw);
        const dec = (raw.split(".")[1] ?? "").length;
        const pre = el.dataset.prefix ?? "";
        const suf = el.dataset.suffix ?? "";
        const o = { n: 0 };
        el.textContent = pre + fmt(0, dec) + suf;
        gsap.to(o, {
          n: target,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => {
            el.textContent = pre + fmt(o.n, dec) + suf;
          },
        });
      });

      free("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: parseFloat(el.dataset.parallax ?? "10") },
          { yPercent: -parseFloat(el.dataset.parallax ?? "10"), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      free("[data-unveil]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(10% 8% 10% 8% round 28px)", scale: 1.06 },
          { clipPath: "inset(0% 0% 0% 0% round 28px)", scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 40%", scrub: 0.6 } },
        );
      });
    });

    // Pinned sections register their own triggers; order and measure once all exist.
    const id = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    return () => {
      cancelAnimationFrame(id);
      mm.revert();
    };
  }, [path]);

  return null;
}
