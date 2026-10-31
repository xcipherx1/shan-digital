"use client";

import type { ReactNode } from "react";

/**
 * Large display title with inline KPI chips alongside it — the Rapport page
 * header, which puts the headline figures in the same glance as the title
 * instead of a row of cards below it.
 */
export default function PageHeader({
  title,
  subtitle,
  chips,
  action,
}: {
  title: string;
  subtitle?: string;
  chips?: { label: string; value: string }[];
  action?: ReactNode;
}) {
  return (
    <header className="mb-7 lg:mb-9">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-display text-[2rem] font-extrabold leading-[1.05] tracking-tight text-mist sm:text-[2.6rem]">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              {subtitle}
            </p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>

      {chips?.length ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {chips.map((chip) => (
            <div
              key={chip.label}
              className="inline-flex items-baseline gap-2 rounded-full border border-line bg-ink-2/60 px-3.5 py-2"
            >
              <span className="font-label text-[10px] uppercase tracking-[0.16em] text-muted">
                {chip.label}
              </span>
              <span className="font-display text-sm font-bold text-mist">
                {chip.value}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </header>
  );
}
