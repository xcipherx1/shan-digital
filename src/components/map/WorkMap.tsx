"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import type { Work } from "@/config/agency";
import WorkTile from "./WorkTile";

/** Projects listed by what their customers search for. The picture opens outwards like a dropped pin. */
export default function WorkMap({ items }: { items: readonly Work[] }) {
  const [on, setOn] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setOn(rows.current.indexOf(e.target as HTMLLIElement))),
      { rootMargin: "-48% 0px -48% 0px" },
    );
    rows.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-x-16 lg:grid-cols-[1fr_1.25fr]">
      <ol>
        {items.map((w, i) => (
          <li
            key={w.slug}
            ref={(el) => {
              rows.current[i] = el;
            }}
            className="py-10 lg:flex lg:min-h-[52vh] lg:items-center lg:py-0"
          >
            <Link href={`/work/${w.slug}`} className="group block w-full">
              <span
                className={`inline-flex items-center gap-2.5 rounded-xl px-4 py-2.5 font-semibold transition-colors duration-500 ${on === i ? "bg-btn text-btn-ink" : "bg-surface"}`}
              >
                <Search className="size-4" strokeWidth={2.4} aria-hidden />
                {w.search ?? w.client.toLowerCase()}
              </span>
              <h3 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                {w.client}{" "}
                <ArrowUpRight className="inline size-[0.75em] align-baseline transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
              </h3>
              <p className="mt-4 max-w-[44ch] text-lg leading-relaxed">{w.outcome}</p>
              <WorkTile w={w} className="mt-6 aspect-[16/10] w-full rounded-2xl lg:hidden" />
            </Link>
          </li>
        ))}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-[14vh] h-[72vh] overflow-hidden rounded-3xl bg-surface" aria-hidden>
          {items.map((w, i) => (
            <div
              key={w.slug}
              className="absolute inset-0 transition-[clip-path] duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ clipPath: `circle(${i <= on ? 150 : 0}% at 12% 50%)`, zIndex: i }}
            >
              <WorkTile w={w} className="size-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
