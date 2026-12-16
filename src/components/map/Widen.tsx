"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** One line of type that opens from condensed to expanded as it crosses the screen. */
export default function Widen({ children, className = "" }: { children: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        ref.current,
        { "--wdth": 75 },
        { "--wdth": 125, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 95%", end: "top 35%", scrub: 0.4 } },
      );
    });
    return () => mm.revert();
  });
  return (
    <span ref={ref} className={`widen block whitespace-nowrap ${className}`}>
      {children}
    </span>
  );
}
