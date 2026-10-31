import { REVENUE_KIND_LABELS } from "./constants";
import {
  periodOf,
  periodShort,
  progressOf,
  receivedTotal,
  recentPeriods,
} from "./format";
import type { AgencyData, Client, Phase, RevenueKind } from "./types";

/**
 * Everything derived from the store. Pure functions over `AgencyData`, so the
 * same selectors work unchanged once the data comes from Prisma.
 *
 * Nothing in here is persisted — totals, progress percentages and pending
 * retainers are always recomputed, which is the point: they cannot drift out
 * of step with the records they summarise.
 */

/* ── Clients ───────────────────────────────────────────────────── */

export function clientById(data: AgencyData, clientId: string): Client | undefined {
  return data.clients.find((c) => c.id === clientId);
}

export function phasesOf(data: AgencyData, clientId: string): Phase[] {
  return data.phases
    .filter((p) => p.clientId === clientId)
    .sort((a, b) => a.number - b.number);
}

export function clientProgress(data: AgencyData, clientId: string) {
  return progressOf(phasesOf(data, clientId));
}

/** The phase currently in play — first `active`, else first unfinished. */
export function currentPhase(data: AgencyData, clientId: string): Phase | undefined {
  const phases = phasesOf(data, clientId);
  return (
    phases.find((p) => p.status === "active") ??
    phases.find((p) => p.status !== "done")
  );
}

export function isRetainerClient(c: Client): boolean {
  return (
    (c.serviceType === "retainer" || c.serviceType === "both") &&
    (c.monthlyFee ?? 0) > 0
  );
}

export function retainerClients(data: AgencyData): Client[] {
  return data.clients.filter((c) => isRetainerClient(c) && c.status === "active");
}

export function activeProjects(data: AgencyData): Client[] {
  return data.clients.filter(
    (c) => c.status === "active" && c.serviceType !== "retainer",
  );
}

/* ── Agency revenue ────────────────────────────────────────────── */

/** Received total for one month. */
export function periodTotal(data: AgencyData, period: string): number {
  return receivedTotal(data.revenue.filter((r) => r.period === period));
}

/** Received total for a calendar year. */
export function yearTotal(data: AgencyData, year: number): number {
  return receivedTotal(
    data.revenue.filter((r) => r.period.startsWith(String(year))),
  );
}

/** Monthly series for the 6M / 12M chart toggle, oldest month first. */
export function revenueSeries(data: AgencyData, months: number) {
  return recentPeriods(months).map((period) => ({
    period,
    label: periodShort(period),
    total: periodTotal(data, period),
  }));
}

/** Breakdown by client over a set of periods, largest first. */
export function revenueByClient(data: AgencyData, periods: string[]) {
  const wanted = new Set(periods);
  const totals = new Map<string, number>();

  for (const entry of data.revenue) {
    if (entry.status !== "received" || !wanted.has(entry.period)) continue;
    totals.set(entry.clientId, (totals.get(entry.clientId) ?? 0) + entry.amount);
  }

  return [...totals.entries()]
    .map(([clientId, total]) => ({
      clientId,
      name: clientById(data, clientId)?.businessName ?? "Unknown client",
      total,
    }))
    .sort((a, b) => b.total - a.total);
}

/** Breakdown by what the money was for, largest first. */
export function revenueByService(data: AgencyData, periods: string[]) {
  const wanted = new Set(periods);
  const totals = new Map<RevenueKind, number>();

  for (const entry of data.revenue) {
    if (entry.status !== "received" || !wanted.has(entry.period)) continue;
    totals.set(entry.kind, (totals.get(entry.kind) ?? 0) + entry.amount);
  }

  return [...totals.entries()]
    .map(([kind, total]) => ({ kind, name: REVENUE_KIND_LABELS[kind], total }))
    .sort((a, b) => b.total - a.total);
}

export function revenueOf(data: AgencyData, clientId: string) {
  return data.revenue
    .filter((r) => r.clientId === clientId)
    .sort((a, b) => b.period.localeCompare(a.period));
}

/**
 * The monthly retainer question, derived rather than stored.
 *
 * A retainer client with no entry for the period is "pending": the figure was
 * typed once when they were added, so all that is left is yes or no. Nothing
 * is written until you answer, which means there are never stale drafts to
 * clean up.
 */
export function pendingRetainers(data: AgencyData, period: string) {
  return retainerClients(data)
    .filter((client) => {
      // Do not ask about months before the client existed.
      const start = client.startDate
        ? periodOf(new Date(client.startDate))
        : periodOf(new Date(client.createdAt));
      if (period < start) return false;

      return !data.revenue.some(
        (r) =>
          r.clientId === client.id &&
          r.period === period &&
          r.kind === "retainer",
      );
    })
    .map((client) => ({
      client,
      period,
      amount: client.monthlyFee ?? 0,
    }));
}

/* ── Personal ledger — separate by design ──────────────────────── */

export function personalSeries(data: AgencyData, months: number) {
  return recentPeriods(months).map((period) => {
    const inMonth = data.personal.filter((e) => e.date.startsWith(period));
    const income = inMonth
      .filter((e) => e.direction === "in")
      .reduce((s, e) => s + e.amount, 0);
    const outgoings = inMonth
      .filter((e) => e.direction === "out")
      .reduce((s, e) => s + e.amount, 0);

    return {
      period,
      label: periodShort(period),
      income,
      outgoings,
      net: income - outgoings,
    };
  });
}

export function personalTotals(data: AgencyData, period: string) {
  const inMonth = data.personal.filter((e) => e.date.startsWith(period));
  const income = inMonth
    .filter((e) => e.direction === "in")
    .reduce((s, e) => s + e.amount, 0);
  const outgoings = inMonth
    .filter((e) => e.direction === "out")
    .reduce((s, e) => s + e.amount, 0);

  return { income, outgoings, net: income - outgoings };
}

export function personalByCategory(data: AgencyData, period: string) {
  const totals = new Map<string, { total: number; direction: "in" | "out" }>();

  for (const entry of data.personal) {
    if (!entry.date.startsWith(period)) continue;
    const existing = totals.get(entry.category);
    totals.set(entry.category, {
      total: (existing?.total ?? 0) + entry.amount,
      direction: entry.direction,
    });
  }

  return [...totals.entries()]
    .map(([category, v]) => ({ category, ...v }))
    .sort((a, b) => b.total - a.total);
}

/* ── Retainer log ──────────────────────────────────────────────── */

export function logForDay(data: AgencyData, day: string) {
  return data.retainerLog.filter((e) => e.date === day);
}

export function logForClientDay(data: AgencyData, clientId: string, day: string) {
  return data.retainerLog.filter(
    (e) => e.clientId === clientId && e.date === day,
  );
}

/** Days that have at least one entry, newest first. */
export function loggedDays(data: AgencyData): string[] {
  return [...new Set(data.retainerLog.map((e) => e.date))].sort((a, b) =>
    b.localeCompare(a),
  );
}

/**
 * What a client is allowed to see for a month: only entries explicitly marked
 * client-visible. Internal notes stay internal.
 */
export function clientVisibleWork(
  data: AgencyData,
  clientId: string,
  period: string,
) {
  return data.retainerLog
    .filter(
      (e) =>
        e.clientId === clientId &&
        e.clientVisible &&
        e.date.startsWith(period),
    )
    .sort((a, b) => a.date.localeCompare(b.date));
}

/* ── Proposals ─────────────────────────────────────────────────── */

export function proposalStats(data: AgencyData, period: string) {
  const sentThisMonth = data.proposals.filter((p) =>
    p.sentOn.startsWith(period),
  );
  const outstanding = data.proposals.filter((p) => p.status === "sent");
  const accepted = data.proposals.filter((p) => p.status === "accepted");
  const decided = data.proposals.filter(
    (p) => p.status === "accepted" || p.status === "declined",
  );

  return {
    sentThisMonth: sentThisMonth.length,
    outstanding: outstanding.length,
    accepted: accepted.length,
    pipelineValue: outstanding.reduce((s, p) => s + p.amount, 0),
    wonValue: accepted.reduce((s, p) => s + p.amount, 0),
    conversionRate:
      decided.length === 0
        ? null
        : Math.round((accepted.length / decided.length) * 100),
  };
}
