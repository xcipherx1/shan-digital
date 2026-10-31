import type {
  ClientStatus,
  PersonalCategory,
  ProposalStatus,
  RevenueKind,
  RevenueStatus,
  WebsiteVariant,
} from "./types";

/**
 * Base path for the dashboard.
 *
 * Temporarily `/agency` so the live leads board at `/dashboard` keeps working
 * until its `Lead` rows are exported. Every link is built from this, so
 * switching to `/dashboard` later is a one-line change here (plus the folder
 * rename and the `proxy.ts` matcher).
 */
export const BASE = "/agency";

/* ── Services ──────────────────────────────────────────────────── */

/**
 * Website bundle. Fixed — the only variable is whether phase 0 applies.
 * A revamp has no domain to buy, so it starts at Research.
 */
export const WEBSITE_PHASES = [
  { number: 0, name: "Domain & Hosting purchase", short: "Domain & Hosting" },
  { number: 1, name: "Research", short: "Research" },
  { number: 2, name: "Content", short: "Content" },
  { number: 3, name: "Design", short: "Design" },
  { number: 4, name: "Imagery, Testing & Publishing", short: "Build & Launch" },
  {
    number: 5,
    name: "Google Business Profile Optimisation",
    short: "GBP Optimisation",
  },
] as const;

export function phasesFor(variant: WebsiteVariant) {
  return variant === "revamp"
    ? WEBSITE_PHASES.filter((p) => p.number !== 0)
    : [...WEBSITE_PHASES];
}

/** Monthly retainer does three things. Not four, not five. */
export const WORKSTREAMS = [
  {
    id: 1,
    name: "Site & Google Business Profile Management",
    short: "Site & GBP",
  },
  { id: 2, name: "Content & Blog", short: "Content & Blog" },
  { id: 3, name: "Off-Page Foundations", short: "Off-Page" },
] as const;

export type WorkstreamId = (typeof WORKSTREAMS)[number]["id"];

export function workstream(id: number) {
  return WORKSTREAMS.find((w) => w.id === id) ?? WORKSTREAMS[0];
}

export const SERVICE_LABELS = {
  website: "Website",
  retainer: "Monthly Retainer",
  both: "Website + Retainer",
} as const;

export const VARIANT_LABELS = {
  new: "New build",
  revamp: "Revamp",
} as const;

/* ── Status vocabularies ───────────────────────────────────────── */

export const CLIENT_STATUS: Record<
  ClientStatus,
  { label: string; tone: "lime" | "amber" | "muted" }
> = {
  active: { label: "Active", tone: "lime" },
  paused: { label: "Paused", tone: "amber" },
  finished: { label: "Finished", tone: "muted" },
};

export const REVENUE_STATUS: Record<
  RevenueStatus,
  { label: string; tone: "lime" | "amber" | "muted" }
> = {
  received: { label: "Received", tone: "lime" },
  draft: { label: "Awaiting", tone: "amber" },
  skipped: { label: "Skipped", tone: "muted" },
};

export const REVENUE_KIND_LABELS: Record<RevenueKind, string> = {
  retainer: "Retainer",
  build: "Website build",
  ads: "Google Ads",
  other: "Other",
};

export const PROPOSAL_STATUS: Record<
  ProposalStatus,
  { label: string; tone: "lime" | "amber" | "red" | "muted" }
> = {
  accepted: { label: "Accepted", tone: "lime" },
  sent: { label: "Sent", tone: "amber" },
  declined: { label: "Declined", tone: "red" },
  "no-response": { label: "No response", tone: "muted" },
};

/* ── Personal ledger ───────────────────────────────────────────── */

/** The six defaults. Editable in Settings. */
export const DEFAULT_PERSONAL_CATEGORIES: PersonalCategory[] = [
  { id: "agency-draw", name: "Agency draw", direction: "in" },
  { id: "freelance", name: "Freelance", direction: "in" },
  { id: "other-income", name: "Other income", direction: "in" },
  { id: "rent", name: "Rent", direction: "out" },
  { id: "subscriptions", name: "Subscriptions", direction: "out" },
  { id: "savings", name: "Savings", direction: "out" },
];

/* ── Chart palette ─────────────────────────────────────────────── */

/** Series colours, drawn from the brand tokens already in globals.css. */
export const CHART_COLOURS = [
  "#c9f73a", // lime
  "#2dd4bf", // teal
  "#fbbf24", // amber
  "#a78bfa", // violet
  "#f472b6", // pink
  "#60a5fa", // blue
] as const;
