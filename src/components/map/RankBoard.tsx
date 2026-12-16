"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { MapPin } from "lucide-react";
import { CELLS, SIDE, rankAt, rankColour, rankLabel } from "./rank";

const DONE = 0.95;

/** The rank grid, flat: climbs when it comes into view, and re-ranks around your cursor. */
export default function RankBoard({ seed = 1, className = "" }: { seed?: number; className?: string }) {
  const at = useRef<[number, number]>([2 + (seed % 3), 2 + (seed % 2)]);
  const home: [number, number] = [2 + (seed % 3), 2 + (seed % 2)];
  const board = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLSpanElement>(null);
  const run = useRef(() => {});

  useEffect(() => {
    const el = board.current;
    if (!el) return;
    const discs = [...el.querySelectorAll<HTMLElement>("[data-cell]")];
    const shown = discs.map((_, i) => rankAt(i, at.current, 0, seed));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setInterval> | undefined;

    run.current = () => {
      timer ??= setInterval(() => {
        let busy = false;
        discs.forEach((d, i) => {
          const gap = rankAt(i, at.current, DONE, seed) - shown[i];
          if (!gap) return;
          busy = true;
          shown[i] += still ? gap : Math.sign(gap) * Math.max(1, Math.round(Math.abs(gap) / 5));
          d.textContent = rankLabel(shown[i]);
          d.style.backgroundColor = rankColour(shown[i]);
        });
        if (!busy) {
          clearInterval(timer);
          timer = undefined;
        }
      }, 45);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        run.current();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [seed]);

  function move(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const on = (v: number) => Math.min(SIDE - 1, Math.max(0, v * SIDE - 0.5));
    at.current = [on((e.clientX - r.left) / r.width), on((e.clientY - r.top) / r.height)];
    if (pin.current) {
      pin.current.style.left = `${((at.current[0] + 0.5) / SIDE) * 100}%`;
      pin.current.style.top = `${((at.current[1] + 0.5) / SIDE) * 100}%`;
    }
    run.current();
  }

  return (
    <figure className={className}>
      <div ref={board} onPointerMove={move} onPointerDown={move} className="relative grid aspect-square touch-pan-y grid-cols-7 rounded-3xl bg-surface p-[3%]" aria-hidden>
        {Array.from({ length: CELLS }, (_, i) => {
          const rank = rankAt(i, home, 0, seed);
          return (
            <span key={i} className="grid place-items-center p-[9%]">
              <span
                data-cell
                className="grid size-full place-items-center rounded-full text-[clamp(0.8rem,1.35vw,1.25rem)] font-bold text-black transition-colors duration-200"
                style={{ backgroundColor: rankColour(rank) }}
              >
                {rankLabel(rank)}
              </span>
            </span>
          );
        })}
        <span
          ref={pin}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-[92%] transition-[left,top] duration-200 ease-out"
          style={{ left: `${((home[0] + 0.5) / SIDE) * 100}%`, top: `${((home[1] + 0.5) / SIDE) * 100}%` }}
        >
          <MapPin className="size-14 fill-fg text-ground md:size-20 [&>circle]:fill-lime" strokeWidth={1.2} />
        </span>
      </div>
      <figcaption className="mt-4 font-medium">Move the business and watch it re-rank across town. Illustration only.</figcaption>
    </figure>
  );
}
