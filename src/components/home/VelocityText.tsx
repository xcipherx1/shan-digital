"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { team } from "@/config/agency";

function Face({ i }: { i: number }) {
  return (
    <Image src={team[i].photo} alt="" width={300} height={300} className="mx-[0.15em] inline-block h-[0.8em] w-[0.8em] rounded-[0.18em] object-cover align-[-0.05em]" />
  );
}

/** Giant statement that slides sideways with the scroll, the founders set into the type. */
export default function VelocityText() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo("[data-v-row]", { xPercent: 5 }, { xPercent: -35, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.5 } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <div ref={root} className="overflow-hidden bg-ground py-16 md:py-24" aria-label="Found first. Called first.">
      <p data-v-row className="whitespace-nowrap font-display text-[clamp(4rem,13vw,13rem)] font-bold leading-none tracking-[-0.04em]" aria-hidden>
        Found first <Face i={0} /> Called first <Face i={1} /> Booked first
      </p>
    </div>
  );
}
