"use client";

import { useState } from "react";
import Frame, { seg } from "./Frame";

const trades = {
  Roofer: { brand: "Avon Roofing", site: "avonroofing.co.uk", services: ["Roof repairs", "Flat roofs", "Guttering", "Chimney repairs", "Emergency roofer"] },
  Plumber: { brand: "Severn Plumbing", site: "severnplumbing.co.uk", services: ["Boiler repairs", "Leak detection", "Bathroom fitting", "Blocked drains", "Emergency plumber"] },
  "Taxi firm": { brand: "Harbour Cars", site: "harbourcars.co.uk", services: ["Airport transfers", "Heathrow taxi", "School runs", "Business accounts", "Wheelchair taxi"] },
} as const;
type Trade = keyof typeof trades;
const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

/** Pick services and see the page, and the Google result, each one gets. */
export default function WebDemo() {
  const [trade, setTrade] = useState<Trade>("Roofer");
  const [town, setTown] = useState("Bristol");
  const t = trades[trade];
  const [on, setOn] = useState<string[]>([t.services[0], t.services[1]]);
  const pages = t.services.filter((s) => on.includes(s));

  function pickTrade(n: Trade) {
    setTrade(n);
    setOn([trades[n].services[0], trades[n].services[1]]);
  }

  return (
    <Frame caption="Each service you tick becomes its own page, written to rank for its own search. Example businesses.">
      <div className="flex flex-wrap gap-2">
        {(Object.keys(trades) as Trade[]).map((n) => (
          <button key={n} type="button" aria-pressed={trade === n} onClick={() => pickTrade(n)} className={seg(trade === n)}>
            {n}
          </button>
        ))}
        <input
          value={town}
          onChange={(e) => setTown(e.target.value.slice(0, 24))}
          aria-label="Town"
          className="w-28 min-w-0 flex-1 rounded-xl border-2 border-line bg-ground px-3 py-2 font-semibold text-fg focus:border-fg focus:outline-none"
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {t.services.map((s) => (
          <button key={s} type="button" aria-pressed={on.includes(s)} onClick={() => setOn((o) => (o.includes(s) ? o.filter((x) => x !== s) : [...o, s]))} className={`cursor-pointer rounded-lg border-2 px-2.5 py-1 text-sm font-semibold ${on.includes(s) ? "border-hot bg-lime text-black" : "border-line"}`}>
            {on.includes(s) ? "✓ " : "+ "}
            {s}
          </button>
        ))}
      </div>
      <div className="mt-4 max-h-[330px] space-y-2.5 overflow-y-auto rounded-2xl bg-ground p-4" aria-live="polite">
        <p className="text-sm font-semibold">Google results for your site · {pages.length + 1} pages</p>
        {[{ name: "Home", path: "" }, ...pages.map((p) => ({ name: p, path: slug(p) }))].map((p) => (
          <div key={p.name} className="animate-[rise_.3s_ease-out]">
            <p className="truncate text-sm">
              {t.site}
              {p.path && ` › ${p.path}`}
            </p>
            <p className="truncate text-lg font-bold text-hot">{p.path ? `${p.name} in ${town || "your town"} | ${t.brand}` : `${trade === "Taxi firm" ? "Taxis" : `${trade}s`} in ${town || "your town"} | ${t.brand}`}</p>
            <p className="line-clamp-2 text-[0.95rem]">
              {p.path ? `${p.name} across ${town || "your town"} and nearby. Fixed quotes, local team, call today.` : `${t.brand}: ${t.services.slice(0, 3).join(", ").toLowerCase()} and more in ${town || "your town"}.`}
            </p>
          </div>
        ))}
      </div>
    </Frame>
  );
}
