"use client";

import { useState } from "react";
import Frame, { seg } from "./Frame";

const types = [
  { name: "Before & after", colour: "#c9f73a" },
  { name: "Reels", colour: "#ff5a3c" },
  { name: "Reviews", colour: "#ffb42e" },
  { name: "Behind the scenes", colour: "#8ab4ff" },
] as const;
const days = ["M", "T", "W", "T", "F", "S", "S"];
const plan: Record<number, number[]> = { 2: [1, 4], 3: [0, 2, 4], 5: [0, 1, 2, 3, 4] };

/** Build a posting plan and watch the month and the feed fill up. */
export default function SocialDemo() {
  const [perWeek, setPerWeek] = useState(3);
  const [mix, setMix] = useState<string[]>(["Before & after", "Reels", "Reviews"]);
  const used = types.filter((t) => mix.includes(t.name));
  const posts = perWeek * 4;
  const colourAt = (i: number) => used[i % Math.max(1, used.length)]?.colour ?? "var(--line)";

  return (
    <Frame caption="A month at the rhythm you choose. We plan, shoot or design, write and post it.">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-semibold">Posts a week</span>
        {[2, 3, 5].map((n) => (
          <button key={n} type="button" aria-pressed={perWeek === n} onClick={() => setPerWeek(n)} className={seg(perWeek === n)}>
            {n}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {types.map((t) => (
          <button key={t.name} type="button" aria-pressed={mix.includes(t.name)} onClick={() => setMix((m) => (m.includes(t.name) ? m.filter((x) => x !== t.name) : [...m, t.name]))} className={`flex cursor-pointer items-center gap-2 rounded-lg border-2 px-2.5 py-1 text-sm font-semibold ${mix.includes(t.name) ? "border-fg" : "border-line opacity-60"}`}>
            <span className="size-3 rounded-full" style={{ background: t.colour }} />
            {t.name}
          </button>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-[1fr_1.1fr] gap-3">
        <div className="rounded-2xl bg-ground p-3">
          <p className="text-sm font-semibold">This month</p>
          <div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs font-bold">
            {days.map((d, i) => (
              <span key={i}>{d}</span>
            ))}
            {Array.from({ length: 28 }, (_, i) => {
              const k = Math.floor(i / 7) * perWeek + plan[perWeek].indexOf(i % 7);
              const on = plan[perWeek].includes(i % 7);
              return <span key={i} className="aspect-square rounded-md transition-colors duration-300" style={{ background: on ? colourAt(k) : "var(--line)" }} />;
            })}
          </div>
          <p className="mt-3 font-display text-3xl font-bold tracking-[-0.03em]">{posts} posts</p>
        </div>
        <div className="rounded-[1.4rem] border-4 border-fg bg-ground p-2">
          <p className="truncate px-1 pb-1.5 text-sm font-bold">@yourbusiness</p>
          <div className="grid grid-cols-3 gap-1">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="aspect-[4/5] rounded-[3px] transition-colors duration-300" style={{ background: i < posts ? colourAt(posts - 1 - i) : "var(--line)", transitionDelay: `${i * 25}ms` }} />
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}
