"use client";

import { useState } from "react";
import Frame, { seg } from "./Frame";

const from = ["Bristol centre", "Clifton", "Bath"] as const;
const to = { "Bristol Airport": 28, "Heathrow": 145, "Gatwick": 180 } as const;
type To = keyof typeof to;

/** A working quote-and-book widget, the kind we wire into dispatch and booking systems. */
export default function BuildDemo() {
  const [a, setA] = useState<(typeof from)[number]>(from[0]);
  const [b, setB] = useState<To>("Bristol Airport");
  const [people, setPeople] = useState(2);
  const [back, setBack] = useState(false);
  const [sent, setSent] = useState(false);
  const big = people > 4;
  const fare = Math.round((to[b] + (a === "Bath" ? 22 : a === "Clifton" ? 4 : 0)) * (big ? 1.4 : 1) * (back ? 1.9 : 1));

  return (
    <Frame caption="Demo fares. We build quote forms, booking widgets and API links like this, from £400 + VAT.">
      <div className="rounded-2xl bg-ground p-4">
        <p className="font-semibold">Pick-up</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {from.map((x) => (
            <button key={x} type="button" aria-pressed={a === x} onClick={() => { setA(x); setSent(false); }} className={seg(a === x)}>
              {x}
            </button>
          ))}
        </div>
        <p className="mt-4 font-semibold">Going to</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {(Object.keys(to) as To[]).map((x) => (
            <button key={x} type="button" aria-pressed={b === x} onClick={() => { setB(x); setSent(false); }} className={seg(b === x)}>
              {x}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 font-semibold">
            Passengers
            <input type="number" min={1} max={8} value={people} onChange={(e) => { setPeople(Math.min(8, Math.max(1, Number(e.target.value) || 1))); setSent(false); }} className="w-16 rounded-lg border-2 border-line bg-surface px-2 py-1 text-fg" />
          </label>
          <label className="flex cursor-pointer items-center gap-2 font-semibold">
            <input type="checkbox" checked={back} onChange={(e) => { setBack(e.target.checked); setSent(false); }} className="size-5 accent-[var(--hot)]" />
            Return
          </label>
        </div>
        <div className="mt-5 flex items-end justify-between gap-4 border-t border-line pt-4">
          <div>
            <p className="text-sm font-semibold">{big ? "8-seat MPV" : "Saloon"} · fixed fare</p>
            <p className="font-display text-5xl font-bold tracking-[-0.04em]">£{fare}</p>
          </div>
          <button type="button" onClick={() => setSent(true)} className="cursor-pointer rounded-xl bg-btn px-5 py-3 text-lg font-bold text-btn-ink hover:bg-btn-hover">
            Book
          </button>
        </div>
      </div>
      <pre className={`mt-3 overflow-x-auto rounded-2xl bg-black p-4 text-[0.8rem] leading-relaxed text-lime transition-opacity duration-300 ${sent ? "opacity-100" : "opacity-40"}`} aria-live="polite">
        {sent
          ? `POST /dispatch/bookings  200 OK\n${JSON.stringify({ pickup: a, dropoff: b, passengers: people, vehicle: big ? "MPV" : "Saloon", return: back, fare }, null, 2)}`
          : "// Press Book: the job goes straight into dispatch."}
      </pre>
    </Frame>
  );
}
