"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/config/site";
import { btn } from "./Section";

type Status = { kind: "idle" | "sending" | "done" | "error"; message?: string };

const fields = [
  { name: "business", label: "Business name", required: true, minLength: 2, autoComplete: "organization", wide: true },
  { name: "website", label: "Website, if you have one" },
  { name: "location", label: "Town you cover", required: true, minLength: 2 },
  { name: "name", label: "Your name", required: true, minLength: 2, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
];

const card = "night scroll-mt-28 rounded-3xl p-6 md:p-9 dark:bg-surface";

/** Free-audit form. Posts the existing `audit` lead to /api/lead. */
export default function AuditForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "audit", ...data }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.message ?? "Something went wrong.");
      setStatus({ kind: "done" });
    } catch (err) {
      setStatus({
        kind: "error",
        message: err instanceof Error ? err.message : `Please email ${site.email}.`,
      });
    }
  }

  if (status.kind === "done") {
    return (
      <div id="audit" className={card} role="status">
        <p className="font-display text-3xl font-bold tracking-[-0.03em]">Got it. Your audit is on its way.</p>
        <p className="mt-3 text-lg">We&apos;ll email it within one working day. Want it sooner? Call {site.phone}.</p>
      </div>
    );
  }

  return (
    <form id="audit" onSubmit={onSubmit} className={card}>
      <p className="font-display text-3xl font-bold tracking-[-0.03em]">Free local SEO audit</p>
      <p className="mt-2 text-lg">Where you rank, who&apos;s beating you, and what to fix first.</p>
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {fields.map(({ label, wide, ...f }) => (
          <label key={f.name} className={wide ? "sm:col-span-2" : ""}>
            <span className="block font-semibold">{label}</span>
            <input {...f} className="mt-1.5 w-full rounded-xl border-2 border-line bg-ground px-4 py-3 text-lg text-fg focus:border-lime focus:outline-none" />
          </label>
        ))}
        {/* Honeypot: humans never see it. */}
        <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      </div>
      <button type="submit" disabled={status.kind === "sending"} className={`${btn} mt-6 w-full cursor-pointer disabled:cursor-wait disabled:opacity-70`}>
        {status.kind === "sending" ? "Sending…" : "Get my free audit"}
      </button>
      {status.kind === "error" && (
        <p className="mt-3 font-medium text-bad" role="alert">
          {status.message}
        </p>
      )}
      <p className="mt-4 text-center">Free, no obligation, reply within 1 working day.</p>
    </form>
  );
}
