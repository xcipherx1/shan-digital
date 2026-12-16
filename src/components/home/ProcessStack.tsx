"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { rankColour } from "@/components/map/rank";
import { process as agencyProcess } from "@/config/agency";

const tones = ["bg-surface text-fg", "lime", "bg-fg text-ground", "lime"];
const tilt = [-3, 2.5, -2, 3];

/** The steps as a deck: each card sticks, the next lands on top. The disc climbs from 20 to 1 as you go. */
export default function ProcessStack({ items = agencyProcess }: { items?: readonly { step: string; time: string; body: string }[] }) {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-p-card]");
        cards.forEach((card, i) => {
          gsap.fromTo(card, { rotate: tilt[i % tilt.length] * 2, y: 80 }, { rotate: tilt[i % tilt.length], y: 0, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "top 20%", scrub: 0.6 } });
          const next = cards[i + 1];
          if (next)
            gsap.to(card, {
              scale: 0.9,
              y: -30,
              ease: "none",
              scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: 0.6 },
            });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="mx-auto max-w-3xl">
      {items.map((p, i) => {
        const rank = Math.max(1, Math.round(20 * Math.pow(1 - i / Math.max(1, items.length - 1), 1.4)));
        return (
          <li
            key={p.step}
            data-p-card
            className={`sticky top-[16vh] mb-[12vh] origin-top rounded-3xl p-8 md:p-14 ${tones[i % tones.length]}`}
            style={{ rotate: `${tilt[i % tilt.length]}deg` }}
          >
            <div className="flex items-center justify-between text-lg font-semibold">
              <span
                className="grid size-16 place-items-center rounded-full border-2 border-black text-2xl font-bold text-black md:size-20 md:text-3xl"
                style={{ backgroundColor: rankColour(rank) }}
                aria-hidden
              >
                {rank}
              </span>
              <span>{p.time}</span>
            </div>
            <h3 className="mt-8 font-display text-5xl font-bold tracking-[-0.035em] md:text-7xl">{p.step}</h3>
            <p className="mt-5 max-w-xl text-lg leading-relaxed md:text-xl">{p.body}</p>
          </li>
        );
      })}
    </ol>
  );
}
