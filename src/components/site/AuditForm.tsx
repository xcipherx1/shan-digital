"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { site } from "@/config/site";
import { RANK_COLOUR } from "@/components/map/rank";
import { btn } from "./Section";

const trades = ["Roofer", "Plumber", "Electrician", "Builder", "Taxi firm", "Clinic", "Shop", "Something else"];
const towns = ["Bristol", "Bath", "London", "Cardiff", "Birmingham"];

/** Weights add up to 100. `gap` is what a "no" tells us; `fix` is what we'd do about it. */
const questions = [
  { q: "Do you have a Google Business Profile?", w: 25, gap: "No Google Business Profile", fix: "Claim and fill in your profile: it's what shows on the map." },
  { q: "Do you have more than 20 Google reviews?", w: 20, gap: "Fewer than 20 reviews", fix: "Ask every happy customer, with a link that opens the review box." },
  { q: "Does each service you offer have its own page on your website?", w: 20, gap: "No page for each service", fix: "Give every service its own page, so each one can rank." },
  { q: "Does your website load in under 3 seconds on a phone?", w: 15, gap: "Slow on phones", fix: "Speed the site up; most of your visitors are on a phone." },
  { q: "Have you posted on your Google profile in the last month?", w: 10, gap: "Profile not kept active", fix: "Post photos of real jobs every week." },
  { q: "Are your name, address and number the same everywhere online?", w: 10, gap: "Listings don't match", fix: "Make every directory listing match your profile exactly." },
] as const;

type Answer = 0 | 0.5 | 1;
const card = "night scroll-mt-28 rounded-3xl p-6 md:p-9 dark:bg-surface";
const chip =
  "cursor-pointer rounded-xl border-2 border-white/25 px-4 py-3 text-lg font-semibold transition-colors duration-150 hover:border-lime focus-visible:border-lime focus-visible:outline-none";
const field =
  "w-full rounded-xl border-2 border-white/25 bg-transparent px-4 py-3 text-lg text-white placeholder:text-white/65 focus:border-lime focus:outline-none";

const scoreColour = (n: number) => (n >= 75 ? RANK_COLOUR.found : n >= 40 ? RANK_COLOUR.climb : RANK_COLOUR.lost);

/**
 * Free Google visibility check: tap through, see a score straight away,
 * then leave one contact detail for the full check. Posts a `check` lead.
 */
export default function AuditForm() {
  const [trade, setTrade] = useState("");
  const [town, setTown] = useState("");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  // Step: 0 trade, 1 town, 2..7 questions, 8 result.
  const step = !trade ? 0 : !town ? 1 : 2 + answers.length;
  const total = 2 + questions.length;
  const done = step >= total;
  const score = Math.round(answers.reduce<number>((sum, a, i) => sum + a * questions[i].w, 0));
  const gaps = questions.filter((_, i) => answers[i] !== undefined && answers[i] < 1);

  function back() {
    if (answers.length) setAnswers(answers.slice(0, -1));
    else if (town) setTown("");
    else setTrade("");
  }

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "check", trade, town, score, gaps: gaps.map((g) => g.gap), contact: f.contact, business: f.business, company: f.company }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.message ?? "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : `Please email ${site.email}.`);
      setStatus("error");
    }
  }

  return (
    <div id="audit" className={card}>
      <div className="flex items-center gap-2">
        {step > 0 && status !== "done" && (
          <button type="button" onClick={back} className="-ml-2 grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg hover:text-lime" aria-label="Back">
            <ArrowLeft className="size-5" strokeWidth={2.4} />
          </button>
        )}
        <p className="font-display text-2xl font-bold tracking-[-0.03em] md:text-3xl">Free Google visibility check</p>
      </div>
      {/* Progress as a strip that fills lime, like a ranking climbing. */}
      <div className="mt-4 flex gap-1.5" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={step} aria-label="Progress">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className="h-2 flex-1 rounded-full transition-colors duration-300" style={{ background: i < step ? RANK_COLOUR.found : "rgb(255 255 255 / 0.18)" }} />
        ))}
      </div>

      <div className="mt-7 min-h-[300px]" aria-live="polite">
        {step === 0 && (
          <fieldset>
            <legend className="text-xl font-semibold">What do you do?</legend>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {trades.map((t) => (
                <button key={t} type="button" onClick={() => setTrade(t)} className={chip}>
                  {t}
                </button>
              ))}
            </div>
            <p className="mt-5">Eight taps, about a minute. You see your score before we ask for anything.</p>
          </fieldset>
        )}

        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const v = String(new FormData(e.currentTarget).get("town") ?? "").trim();
              if (v.length > 1) setTown(v);
            }}
          >
            <label htmlFor="check-town" className="text-xl font-semibold">
              Which town do you want more work in?
            </label>
            <div className="mt-4 flex gap-2.5">
              <input id="check-town" name="town" required minLength={2} maxLength={80} autoComplete="address-level2" placeholder="e.g. Bristol" className={`${field} min-w-0 flex-1`} />
              <button type="submit" className={`${btn} shrink-0 cursor-pointer px-6 py-3`}>
                Next
              </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {towns.map((t) => (
                <button key={t} type="button" onClick={() => setTown(t)} className="cursor-pointer rounded-lg border-2 border-white/25 px-3 py-1.5 font-semibold hover:border-lime">
                  {t}
                </button>
              ))}
            </div>
          </form>
        )}

        {step >= 2 && !done && (
          <div key={step} className="animate-[rise_.35s_ease-out]">
            <p className="font-semibold">
              Question {step - 1} of {questions.length}
            </p>
            <p className="mt-2 text-2xl font-bold leading-snug tracking-[-0.02em] md:text-[1.75rem]">{questions[step - 2].q}</p>
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {(
                [
                  ["Yes", 1],
                  ["No", 0],
                  ["Not sure", 0.5],
                ] as const
              ).map(([label, v]) => (
                <button key={label} type="button" onClick={() => setAnswers([...answers, v])} className={chip}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {done && status !== "done" && (
          <div className="animate-[rise_.35s_ease-out]">
            <div className="flex items-center gap-5">
              <div className="grid size-24 shrink-0 place-items-center rounded-full font-display text-4xl font-bold text-black" style={{ background: scoreColour(score) }}>
                {score}
              </div>
              <div>
                <p className="text-2xl font-bold tracking-[-0.02em]">{score >= 75 ? "Strong foundations." : score >= 40 ? "Room to climb." : "Hard for Google to find."}</p>
                <p className="mt-1">
                  Out of 100, from your answers, for {trade === "Something else" ? "your business" : trade.toLowerCase()} in {town}.
                </p>
              </div>
            </div>
            {gaps.length > 0 && (
              <ul className="mt-6 space-y-2.5">
                {gaps.slice(0, 3).map((g) => (
                  <li key={g.gap} className="flex gap-3">
                    <span className="mt-2 size-2.5 shrink-0 rounded-full" style={{ background: RANK_COLOUR.lost }} aria-hidden />
                    <span>
                      <strong>{g.gap}.</strong> {g.fix}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <form onSubmit={send} className="mt-7 border-t border-white/20 pt-6">
              <label htmlFor="check-contact" className="text-lg font-semibold">
                Want to see where you actually rank in {town}? We&apos;ll check by hand and send it over.
              </label>
              <input id="check-contact" name="contact" required maxLength={120} autoComplete="email" placeholder="Email or phone number" className={`${field} mt-3`} />
              <input name="business" maxLength={120} autoComplete="organization" placeholder="Business name (optional)" aria-label="Business name, optional" className={`${field} mt-2.5`} />
              <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <button type="submit" disabled={status === "sending"} className={`${btn} mt-4 w-full cursor-pointer disabled:cursor-wait disabled:opacity-70`}>
                {status === "sending" ? "Sending…" : "Send me my full check"}
              </button>
              {status === "error" && (
                <p className="mt-3 font-semibold text-[#ff8a70]" role="alert">
                  {error}
                </p>
              )}
              <p className="mt-3 text-center">
                Free, from a real person, within 1 working day. Or call{" "}
                <a href={`tel:${site.phoneHref}`} className="font-semibold underline underline-offset-4">
                  {site.phone}
                </a>
              </p>
            </form>
          </div>
        )}

        {status === "done" && (
          <div role="status">
            <Check className="size-12 text-lime" strokeWidth={3} />
            <p className="mt-4 font-display text-3xl font-bold tracking-[-0.03em]">Got it. We&apos;re on it.</p>
            <p className="mt-3 text-lg">We&apos;ll look at where you rank in {town} and send the three fixes that would move you most, within 1 working day.</p>
          </div>
        )}
      </div>
    </div>
  );
}
