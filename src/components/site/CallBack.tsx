"use client";

import { useState, type FormEvent } from "react";
import { Check, PhoneCall } from "lucide-react";
import { site } from "@/config/site";
import { btn } from "./Section";

const slots = ["As soon as you can", "Today, after 5pm", "Tomorrow morning", "Tomorrow afternoon"];
const topics = ["Local SEO", "A new website", "Google Ads", "Social media", "Not sure yet"];
const pick = "cursor-pointer rounded-xl border-2 px-4 py-2.5 font-semibold transition-colors duration-150";

/** Book a call-back in three taps and a phone number. Posts a `callback` lead. */
export default function CallBack() {
  const [when, setWhen] = useState(slots[0]);
  const [about, setAbout] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "callback", phone: f.phone, name: f.name, when, about, company: f.company }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.message ?? "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : `Please call ${site.phone}.`);
      setStatus("error");
    }
  }

  if (status === "done")
    return (
      <div role="status" className="rounded-3xl bg-surface p-6 md:p-9">
        <Check className="size-10" strokeWidth={3} />
        <p className="mt-3 font-display text-3xl font-bold tracking-[-0.03em]">Booked. We&apos;ll ring you {when.toLowerCase()}.</p>
      </div>
    );

  const choice = (on: boolean) => `${pick} ${on ? "border-fg bg-fg text-ground" : "border-line hover:border-fg"}`;
  return (
    <form onSubmit={send} className="rounded-3xl bg-surface p-6 md:p-9">
      <p className="flex items-center gap-3 font-display text-3xl font-bold tracking-[-0.03em]">
        <PhoneCall className="size-7" strokeWidth={2.4} /> Book a call-back
      </p>
      <fieldset className="mt-6">
        <legend className="font-semibold">When suits you?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {slots.map((s) => (
            <button key={s} type="button" aria-pressed={when === s} onClick={() => setWhen(s)} className={choice(when === s)}>
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-5">
        <legend className="font-semibold">What&apos;s it about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((t) => (
            <button key={t} type="button" aria-pressed={about === t} onClick={() => setAbout(about === t ? "" : t)} className={choice(about === t)}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
        <input name="phone" type="tel" required autoComplete="tel" placeholder="Your phone number" aria-label="Your phone number" className="rounded-xl border-2 border-line bg-ground px-4 py-3 text-lg text-fg placeholder:text-fg/70 focus:border-fg focus:outline-none" />
        <input name="name" autoComplete="given-name" placeholder="Your name (optional)" aria-label="Your name, optional" className="rounded-xl border-2 border-line bg-ground px-4 py-3 text-lg text-fg placeholder:text-fg/70 focus:border-fg focus:outline-none" />
      </div>
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button type="submit" disabled={status === "sending"} className={`${btn} mt-5 w-full cursor-pointer disabled:cursor-wait disabled:opacity-70`}>
        {status === "sending" ? "Booking…" : "Call me back"}
      </button>
      {status === "error" && (
        <p className="mt-3 font-semibold text-bad" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
