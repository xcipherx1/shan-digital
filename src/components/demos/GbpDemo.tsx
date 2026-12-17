"use client";

import { useState } from "react";
import { MapPin, Star } from "lucide-react";
import Frame, { seg } from "./Frame";

const tasks = ["Right primary category", "Every service listed", "Real job photos", "20+ fresh reviews", "Weekly posts", "Hours, phone, website"];
const rivals = [
  { name: "Northgate Roofing", stars: 4.8, count: 64 },
  { name: "A1 Roof Repairs", stars: 4.6, count: 41 },
  { name: "Westside Roofers", stars: 4.9, count: 23 },
  { name: "City Roofline Ltd", stars: 4.4, count: 17 },
  { name: "Harbour Roofing", stars: 4.7, count: 12 },
  { name: "Redcliffe Roof Co", stars: 4.3, count: 9 },
];

/** Tick off profile work and watch "your" listing climb the map pack. */
export default function GbpDemo() {
  const [done, setDone] = useState<string[]>([]);
  const place = Math.max(1, 7 - done.length); // 7th with nothing done, 1st with everything
  const reviews = done.includes("20+ fresh reviews");
  const you = { name: "Your business", stars: reviews ? 5 : 4.2, count: reviews ? 27 : 4, you: true };
  const list = [...rivals.slice(0, place - 1), you, ...rivals.slice(place - 1)];

  return (
    <Frame caption="An illustration of how profile work feeds the map pack. Real gains depend on your area and competitors.">
      <div className="rounded-2xl bg-ground p-3">
        <p className="px-1 pb-2 font-semibold">roofer near me · Places</p>
        <ol className="space-y-1.5">
          {list.slice(0, 4).map((l, i) => (
            <li
              key={l.name}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-300 ${"you" in l ? "bg-lime text-black" : i < 3 ? "" : "opacity-60"}`}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-current font-bold">{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-bold">{l.name}</span>
                <span className="flex items-center gap-1 text-sm font-semibold">
                  {l.stars.toFixed(1)} <Star className="size-3.5 fill-current" /> ({l.count})
                </span>
              </span>
              <MapPin className="size-5 shrink-0" strokeWidth={2.4} />
            </li>
          ))}
        </ol>
        {place > 4 && (
          <p className="mt-2 rounded-xl bg-lime px-3 py-2.5 font-bold text-black">
            You: number {place}, below the fold. Most people never tap “more places”.
          </p>
        )}
      </div>
      <p className="mt-5 font-semibold">Tick off what we&apos;d do on your profile:</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tasks.map((t) => (
          <button key={t} type="button" aria-pressed={done.includes(t)} onClick={() => setDone((d) => (d.includes(t) ? d.filter((x) => x !== t) : [...d, t]))} className={seg(done.includes(t))}>
            {t}
          </button>
        ))}
      </div>
    </Frame>
  );
}
