"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Search } from "lucide-react";
import { process, rating } from "@/config/agency";
import { site } from "@/config/site";
import { btn } from "@/components/site/Section";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useTheme } from "@/lib/useTheme";
import { CELLS, RANK_COLOUR, foundCount, rankAt } from "./rank";
import type { PinState } from "./RankScene";

const RankScene = dynamic(
  async () => {
    // The disc numbers are painted onto canvases, so the typeface has to be in first.
    await document.fonts.load(`700 76px ${getComputedStyle(document.body).fontFamily}`).catch(() => {});
    return import("./RankScene");
  },
  { ssr: false },
);

const trades: { name: string; query: string; at: [number, number]; seed: number }[] = [
  { name: "Roofer", query: "roofer near me", at: [3.5, 3], seed: 1 },
  { name: "Taxi firm", query: "airport taxi near me", at: [4.5, 2], seed: 2 },
  { name: "Clinic", query: "skin clinic near me", at: [4.5, 4], seed: 3 },
  { name: "Plumber", query: "emergency plumber near me", at: [1.5, 4], seed: 4 },
];

const key = [
  { colour: RANK_COLOUR.lost, label: "11 or lower" },
  { colour: RANK_COLOUR.climb, label: "4 to 10" },
  { colour: RANK_COLOUR.found, label: "Top three" },
];

const meaning = (rank: number) => {
  if (rank <= 3) return `Number ${rank}. They see you first.`;
  if (rank <= 10) return `Number ${rank}. Below the three Google shows.`;
  return `${rank > 20 ? "Lower than 20" : `Number ${rank}`}. Hardly anyone scrolls this far.`;
};

/**
 * The opening: one town, one business, 49 places to search from. Pick the pin up and the
 * whole town re-ranks around it; scroll and the work gets done.
 */
export default function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const tip = useRef<HTMLParagraphElement>(null);
  const progress = useRef(0);
  const pin = useRef<PinState>({ at: trades[0].at, seed: trades[0].seed, drops: 0, dragging: false });
  const [trade, setTrade] = useState(trades[0]);
  const [active, setActive] = useState(true);
  const still = usePrefersReducedMotion();
  const theme = useTheme();

  const recount = useCallback(() => {
    if (count.current) count.current.textContent = String(foundCount(pin.current.at, progress.current, pin.current.seed));
  }, []);

  const onPin = useCallback(
    (change: Partial<PinState>) => {
      Object.assign(pin.current, change);
      recount();
    },
    [recount],
  );

  const onHover = useCallback((cell: number | null, x: number, y: number) => {
    const el = tip.current;
    if (!el) return;
    el.style.opacity = cell === null ? "0" : "1";
    if (cell === null) return;
    el.textContent = meaning(rankAt(cell, pin.current.at, progress.current, pin.current.seed));
    el.style.transform = `translate(${x}px, ${y}px) translate(-50%, calc(-100% - 34px))`;
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      // Finished a little before the last card leaves, so the lime grid gets its moment.
      progress.current = Math.min(1, Math.max(0, -r.top / ((r.height - window.innerHeight) * 0.92)));
      recount();
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(el);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      io.disconnect();
    };
  }, [recount]);

  function pick(t: (typeof trades)[number]) {
    setTrade(t);
    onPin({ at: t.at, seed: t.seed, drops: pin.current.drops + 1, dragging: false });
  }

  return (
    <div ref={root} className="relative bg-surface dark:bg-ground">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <RankScene progress={progress} pin={pin} theme={theme} active={active} still={still} onPin={onPin} onHover={onHover} />
        <p
          ref={tip}
          className="pointer-events-none absolute left-0 top-0 hidden whitespace-nowrap rounded-xl bg-fg px-4 py-2.5 font-semibold text-ground opacity-0 transition-opacity duration-150 lg:block"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden items-end justify-end px-8 pb-6 lg:flex">
          <div className="flex items-center gap-6 rounded-2xl bg-ground px-6 py-4 text-[15px] font-medium dark:bg-surface">
            {key.map((k) => (
              <span key={k.label} className="flex items-center gap-2">
                <span className="size-3.5 rounded-full" style={{ background: k.colour }} aria-hidden />
                {k.label}
              </span>
            ))}
            <span className="border-l border-line pl-6">
              Top three in <span ref={count} className="inline-block min-w-[2ch] text-right font-bold">0</span> of {CELLS} places
            </span>
          </div>
        </div>
      </div>

      <div className="pointer-events-none relative z-10 -mt-[100svh]">
        {/* Quiets the rooftops behind the opening copy, then scrolls away with it. */}
        <div
          className="absolute inset-x-0 top-0 -z-10 h-[100svh] bg-gradient-to-b from-surface from-42% to-transparent to-52% dark:from-ground lg:w-[58%] lg:bg-gradient-to-r lg:from-70% lg:to-100% xl:from-35%"
          aria-hidden
        />
        <section className="mx-auto flex min-h-[108svh] max-w-[1440px] flex-col px-5 pb-8 pt-28 md:px-10 lg:min-h-[100svh] lg:justify-center lg:pt-32">
          <div className="pointer-events-auto max-w-[620px] lg:max-w-[430px] xl:max-w-[620px]">
            <h1 className="font-display text-[clamp(2.4rem,4.7vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-balance">
              Local SEO agency putting UK trades on the map
            </h1>
            <p className="mt-4 max-w-[42ch] text-[1.0625rem] font-medium leading-normal lg:mt-5 lg:text-xl lg:leading-relaxed">
              Each number is where one business ranks when somebody searches from that street.{" "}
              <span className="hidden lg:inline">Drag the pin and try another.</span>
              <span className="lg:hidden">Tap the map to move it.</span>
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-7">
              <Link href="/#audit" className={btn}>
                See where you rank, free
              </Link>
              <a href={`tel:${site.phoneHref}`} className="hidden py-2 font-semibold underline decoration-2 underline-offset-4 sm:block">
                {site.phone}
              </a>
            </div>
          </div>

          <fieldset className="pointer-events-auto mt-auto w-full max-w-[540px] rounded-2xl border-2 lg:max-w-[450px] xl:max-w-[540px] border-fg bg-ground p-3 lg:mt-9">
            <legend className="sr-only">Pick a trade to see its map</legend>
            <p className="flex items-center gap-3 px-3 pb-3 pt-2 text-lg font-semibold" aria-live="polite">
              <Search className="size-5 shrink-0" strokeWidth={2.4} aria-hidden />
              <span key={trade.query} className="type-in">
                {trade.query}
              </span>
            </p>
            <div className="grid grid-cols-4 gap-1 rounded-xl bg-surface p-1">
              {trades.map((t) => (
                <label
                  key={t.name}
                  className="cursor-pointer rounded-lg px-1 py-3 text-center text-sm font-semibold transition-colors hover:bg-ground has-checked:bg-btn has-checked:text-btn-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-fg"
                >
                  <input type="radio" name="trade" className="sr-only" checked={t === trade} onChange={() => pick(t)} />
                  {t.name}
                </label>
              ))}
            </div>
          </fieldset>
          <p className="pointer-events-auto mt-4 text-sm font-medium">
            <Link href="/reviews" className="font-semibold underline underline-offset-4">
              Rated {rating.score} on Google
            </Link>{" "}
            from {rating.count} reviews. The map is an illustration, not client data.
          </p>
        </section>

        <h2 className="sr-only">How we get you into the top three</h2>
        {process.map((p) => (
          <section key={p.step} className="mx-auto flex min-h-[100svh] max-w-[1440px] items-end px-5 pb-8 md:px-10 lg:items-center lg:pb-0">
            <div className="pointer-events-auto w-full max-w-[520px] rounded-3xl bg-ground p-7 dark:bg-surface lg:p-11">
              <h3 className="font-display text-[clamp(2.5rem,4.8vw,4.75rem)] font-bold leading-none tracking-[-0.035em]">{p.step}</h3>
              <p className="mt-3 font-semibold text-hot">{p.time}</p>
              <p className="mt-5 text-lg leading-relaxed">{p.body}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
