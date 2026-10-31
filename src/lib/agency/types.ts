/**
 * Domain types for the agency dashboard.
 *
 * These mirror the Prisma models in CRM-MASTER.md §6 so that Step 3 can swap
 * the local store for real queries without touching a single component.
 *
 * Money is held as a plain number of pounds. No VAT, no tax logic — flat GBP,
 * by design.
 */

export type ServiceType = "website" | "retainer" | "both";
export type WebsiteVariant = "new" | "revamp";
export type ClientStatus = "active" | "paused" | "finished";

export type PhaseStatus = "todo" | "active" | "done";

/** What a revenue line is for. */
export type RevenueKind = "retainer" | "build" | "ads" | "other";

/**
 * `draft` is a retainer the dashboard pre-filled and is waiting on your
 * yes/no. Only `received` counts toward any total.
 */
export type RevenueStatus = "draft" | "received" | "skipped";

export type ProposalStatus = "sent" | "accepted" | "declined" | "no-response";

/** Personal ledger direction. Never written to by agency data. */
export type Direction = "in" | "out";

export interface Client {
  id: string;
  businessName: string;
  /** NAP — the local-SEO essentials. */
  address?: string;
  phone?: string;
  website?: string;
  contactName?: string;
  contactEmail?: string;
  serviceType: ServiceType;
  websiteVariant?: WebsiteVariant;
  hasAds: boolean;
  /** Retainer figure, typed once. */
  monthlyFee?: number;
  /** One-off build figure. */
  projectFee?: number;
  status: ClientStatus;
  startDate?: string;
  notes?: string;
  createdAt: string;
}

export interface Phase {
  id: string;
  clientId: string;
  number: number;
  name: string;
  status: PhaseStatus;
  completedAt?: string;
}

export interface RetainerEntry {
  id: string;
  clientId: string;
  /** ISO date, day precision. */
  date: string;
  workstream: 1 | 2 | 3;
  note: string;
  /** Off by default, so internal notes stay internal. */
  clientVisible: boolean;
}

export interface RevenueEntry {
  id: string;
  clientId: string;
  /** `YYYY-MM`. */
  period: string;
  amount: number;
  kind: RevenueKind;
  status: RevenueStatus;
  receivedOn?: string;
  note?: string;
}

export interface PersonalEntry {
  id: string;
  date: string;
  direction: Direction;
  category: string;
  amount: number;
  note?: string;
}

export interface Proposal {
  id: string;
  businessName: string;
  contact?: string;
  contactEmail?: string;
  service: string;
  amount: number;
  sentOn: string;
  status: ProposalStatus;
  /** Set when converted, so a proposal is never counted twice. */
  convertedClientId?: string;
  notes?: string;
}

export interface PersonalCategory {
  id: string;
  name: string;
  direction: Direction;
}

/** Everything the dashboard holds. One object, so export is trivial. */
export interface AgencyData {
  clients: Client[];
  phases: Phase[];
  retainerLog: RetainerEntry[];
  revenue: RevenueEntry[];
  personal: PersonalEntry[];
  personalCategories: PersonalCategory[];
  proposals: Proposal[];
}
