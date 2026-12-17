"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import Frame from "./Frame";

const searches = ["emergency roofer", "24 hour plumber", "airport taxi bristol"];

/** Google Ads, worked backwards from the visitor's own numbers. */
export default function AdsDemo() {
  const [q, setQ] = useState(searches[0]);
  const [budget, setBudget] = useState(600);
  const [cpc, setCpc] = useState(4);
  const [rate, setRate] = useState(10);
  const clicks = Math.floor(budget / cpc);
  const leads = Math.floor((clicks * rate) / 100);
  const each = leads ? Math.round(budget / leads) : 0;

  const slider = (label: string, value: string, v: number, set: (n: number) => void, min: number, max: number, step: number) => (
    <label className="block">
      <span className="flex justify-between font-semibold">
        <span>{label}</span>
        <span>{value}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="mt-2 w-full accent-[var(--hot)]" />
    </label>
  );

  return (
    <Frame caption="Your numbers, not ours. We look up the real cost per click for your searches in the free check.">
      <div className="rounded-2xl bg-ground p-4">
        <p className="flex items-center gap-3 rounded-full border border-line px-4 py-2.5 font-semibold">
          <Search className="size-5" strokeWidth={2.4} /> {q}
        </p>
        <div className="mt-4 border-l-4 border-hot pl-3">
          <p className="text-sm font-bold">Sponsored · yourbusiness.co.uk</p>
          <p className="mt-0.5 text-lg font-bold capitalize text-hot underline underline-offset-2">{q}: we answer, 24/7</p>
          <p className="text-[0.95rem]">Local, insured, on the phone now. Call for a same-day quote.</p>
        </div>
        <div className="mt-3 space-y-1.5" aria-hidden>
          <span className="block h-2.5 w-2/3 rounded-full bg-line" />
          <span className="block h-2.5 w-1/2 rounded-full bg-line" />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {searches.map((s) => (
          <button key={s} type="button" onClick={() => setQ(s)} aria-pressed={q === s} className={`cursor-pointer rounded-lg border-2 px-3 py-1.5 text-sm font-semibold ${q === s ? "border-fg" : "border-line"}`}>
            {s}
          </button>
        ))}
      </div>
      <div className="mt-5 space-y-4">
        {slider("Monthly ad budget", `£${budget.toLocaleString("en-GB")}`, budget, setBudget, 200, 3000, 50)}
        {slider("Cost per click", `£${cpc.toFixed(2)}`, cpc, setCpc, 0.5, 12, 0.25)}
        {slider("Clicks that become a call", `${rate}%`, rate, setRate, 2, 25, 1)}
      </div>
      <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
        {[
          ["Clicks", clicks.toLocaleString("en-GB")],
          ["Enquiries", String(leads)],
          ["Per enquiry", each ? `£${each}` : "–"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-ground px-2 py-3">
            <dd className="font-display text-3xl font-bold tracking-[-0.03em]">{v}</dd>
            <dt className="text-sm font-semibold">{k} a month</dt>
          </div>
        ))}
      </dl>
    </Frame>
  );
}
