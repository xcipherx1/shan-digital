import type { Phase, RevenueEntry } from "./types";

/* ── Money ─────────────────────────────────────────────────────── */

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

const gbpPence = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
});

/** £1,250 — the default everywhere. Agency figures are whole pounds. */
export function money(amount: number): string {
  return gbp.format(amount);
}

/** £1,250.00 — only where pennies genuinely matter. */
export function moneyExact(amount: number): string {
  return gbpPence.format(amount);
}

/** Compact axis labels: £1.2k. */
export function moneyShort(amount: number): string {
  if (Math.abs(amount) >= 1000) {
    const k = amount / 1000;
    return `£${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return `£${amount}`;
}

/* ── Periods and dates ─────────────────────────────────────────── */

/** `YYYY-MM` for a given date, defaulting to now. */
export function periodOf(date: Date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

/** "Nov 2026" from `2026-11`. */
export function periodLabel(period: string): string {
  const [y, m] = period.split("-").map(Number);
  if (!y || !m) return period;
  return new Date(y, m - 1, 1).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });
}

/** "Nov" — for dense chart axes. */
export function periodShort(period: string): string {
  const [y, m] = period.split("-").map(Number);
  if (!y || !m) return period;
  return new Date(y, m - 1, 1).toLocaleDateString("en-GB", { month: "short" });
}

/** The last `count` periods ending with the current month, oldest first. */
export function recentPeriods(count: number, from: Date = new Date()): string[] {
  const out: string[] = [];
  for (let i = count - 1; i >= 0; i--) {
    out.push(periodOf(new Date(from.getFullYear(), from.getMonth() - i, 1)));
  }
  return out;
}

/** Shift a period by `months`, which may be negative. */
export function shiftPeriod(period: string, months: number): string {
  const [y, m] = period.split("-").map(Number);
  return periodOf(new Date(y, m - 1 + months, 1));
}

/** "1 Nov 2026". */
export function dateLabel(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** "Sunday 1 November" — the retainer log's day heading. */
export function dayHeading(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

/** ISO day string (`YYYY-MM-DD`) in local time, not UTC. */
export function isoDay(date: Date = new Date()): string {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${m}-${d}`;
}

/* ── Derived figures — computed, never stored ──────────────────── */

/**
 * Progress from completed phases. The spec is explicit that this is derived,
 * so there is no field to let it drift out of step with the phase list.
 */
export function progressOf(phases: Phase[]): {
  done: number;
  total: number;
  percent: number;
} {
  const total = phases.length;
  const done = phases.filter((p) => p.status === "done").length;
  return {
    done,
    total,
    percent: total === 0 ? 0 : Math.round((done / total) * 100),
  };
}

/** Only `received` money counts. Drafts and skips are excluded on purpose. */
export function receivedTotal(entries: RevenueEntry[]): number {
  return entries
    .filter((e) => e.status === "received")
    .reduce((sum, e) => sum + e.amount, 0);
}

/** Percentage change, or null when there is no basis for comparison. */
export function deltaPercent(
  current: number,
  previous: number,
): number | null {
  if (previous === 0) return null;
  return Math.round(((current - previous) / previous) * 100);
}
