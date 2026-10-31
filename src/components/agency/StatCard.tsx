"use client";

import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import CountUp from "./CountUp";
import { Label } from "./primitives";

/**
 * The KPI card. One figure, one caption, optional month-on-month delta.
 *
 * A delta of `null` renders nothing rather than "0%" — with no prior month to
 * compare against, a percentage would be an invention.
 */
export default function StatCard({
  label,
  value,
  kind = "money",
  icon: Icon,
  delta,
  hint,
  accent = false,
}: {
  label: string;
  value: number;
  kind?: "money" | "number" | "percent";
  icon?: LucideIcon;
  delta?: number | null;
  hint?: string;
  accent?: boolean;
}) {
  const up = (delta ?? 0) >= 0;
  const DeltaIcon = up ? ArrowUpRight : ArrowDownRight;

  return (
    <div
      className={`rounded-3xl border p-5 transition-colors ${
        accent
          ? "border-lime/25 bg-lime/[0.07]"
          : "border-line bg-ink-2/60 hover:border-line/80"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <Label>{label}</Label>
        {Icon ? (
          <Icon className={`size-4 ${accent ? "text-lime" : "text-muted"}`} />
        ) : null}
      </div>

      <p className="mt-3 font-display text-[1.75rem] font-bold leading-none tracking-tight text-mist sm:text-[2rem]">
        <CountUp value={value} kind={kind} />
      </p>

      {delta !== null && delta !== undefined ? (
        <p
          className={`mt-2.5 inline-flex items-center gap-1 text-xs ${
            up ? "text-lime" : "text-red-300"
          }`}
        >
          <DeltaIcon className="size-3.5" />
          {Math.abs(delta)}%
          <span className="text-muted">vs last month</span>
        </p>
      ) : hint ? (
        <p className="mt-2.5 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}
