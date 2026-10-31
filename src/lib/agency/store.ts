"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_PERSONAL_CATEGORIES, phasesFor } from "./constants";
import { isoDay, periodOf } from "./format";
import type {
  AgencyData,
  Client,
  PersonalCategory,
  PersonalEntry,
  Phase,
  Proposal,
  RetainerEntry,
  RevenueEntry,
} from "./types";

/**
 * Step 2 data layer.
 *
 * Backed by localStorage so the whole dashboard is genuinely clickable before
 * any database work. Components never touch this directly — they read through
 * the hooks below, which is what makes the Step 3 swap to Prisma a change to
 * this file alone.
 *
 * Implemented as an external store rather than context + useEffect so that
 * nothing sets state during an effect (the lint rule this repo already trips
 * over) and server rendering stays clean.
 */

const KEY = "shan-agency-v1";

export const EMPTY: AgencyData = {
  clients: [],
  phases: [],
  retainerLog: [],
  revenue: [],
  personal: [],
  personalCategories: DEFAULT_PERSONAL_CATEGORIES,
  proposals: [],
};

let snapshot: AgencyData = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();

function id(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

function read(): AgencyData {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<AgencyData>;
    // Spread over EMPTY so a store written by an earlier shape still loads.
    return {
      ...EMPTY,
      ...parsed,
      personalCategories: parsed.personalCategories?.length
        ? parsed.personalCategories
        : DEFAULT_PERSONAL_CATEGORIES,
    };
  } catch {
    return EMPTY;
  }
}

function write(next: AgencyData) {
  snapshot = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode or a full quota. Keep the in-memory copy working.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): AgencyData {
  if (!hydrated && typeof window !== "undefined") {
    snapshot = read();
    hydrated = true;
  }
  return snapshot;
}

function getServerSnapshot(): AgencyData {
  return EMPTY;
}

/** Read the whole store. Re-renders on any change. */
export function useAgencyData(): AgencyData {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * True once localStorage has been read. Screens use this to hold back empty
 * states for one frame rather than flashing "no clients" at you on every load.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => {
      getSnapshot();
      return hydrated;
    },
    () => false,
  );
}

function mutate(fn: (data: AgencyData) => AgencyData) {
  write(fn(getSnapshot()));
}

/* ── Actions ───────────────────────────────────────────────────── */

export type NewClientInput = Omit<Client, "id" | "createdAt"> & {
  /**
   * What they have already paid. THE one automatic link in the app: this
   * lands in agency revenue and never in the personal ledger.
   */
  paidUpfront?: number;
};

export const actions = {
  addClient(input: NewClientInput): string {
    const clientId = id();
    const now = new Date();
    const { paidUpfront, ...rest } = input;

    const client: Client = { ...rest, id: clientId, createdAt: now.toISOString() };

    // Website work gets its phase list immediately; a revamp has no phase 0.
    const phases: Phase[] =
      client.serviceType === "retainer"
        ? []
        : phasesFor(client.websiteVariant ?? "new").map((p) => ({
            id: id(),
            clientId,
            number: p.number,
            name: p.name,
            status: "todo" as const,
          }));

    const revenue: RevenueEntry[] = [];
    if (paidUpfront && paidUpfront > 0) {
      revenue.push({
        id: id(),
        clientId,
        period: periodOf(now),
        amount: paidUpfront,
        kind: client.serviceType === "retainer" ? "retainer" : "build",
        status: "received",
        receivedOn: isoDay(now),
        note: "Received on signup",
      });
    }

    mutate((d) => ({
      ...d,
      clients: [...d.clients, client],
      phases: [...d.phases, ...phases],
      revenue: [...d.revenue, ...revenue],
    }));

    return clientId;
  },

  updateClient(clientId: string, patch: Partial<Client>) {
    mutate((d) => ({
      ...d,
      clients: d.clients.map((c) =>
        c.id === clientId ? { ...c, ...patch } : c,
      ),
    }));
  },

  removeClient(clientId: string) {
    mutate((d) => ({
      ...d,
      clients: d.clients.filter((c) => c.id !== clientId),
      phases: d.phases.filter((p) => p.clientId !== clientId),
      retainerLog: d.retainerLog.filter((r) => r.clientId !== clientId),
      revenue: d.revenue.filter((r) => r.clientId !== clientId),
    }));
  },

  /** Phases advance by toggling done; progress % follows automatically. */
  setPhaseStatus(phaseId: string, status: Phase["status"]) {
    mutate((d) => ({
      ...d,
      phases: d.phases.map((p) =>
        p.id === phaseId
          ? {
              ...p,
              status,
              completedAt: status === "done" ? isoDay() : undefined,
            }
          : p,
      ),
    }));
  },

  addRetainerEntry(entry: Omit<RetainerEntry, "id">) {
    mutate((d) => ({
      ...d,
      retainerLog: [...d.retainerLog, { ...entry, id: id() }],
    }));
  },

  updateRetainerEntry(entryId: string, patch: Partial<RetainerEntry>) {
    mutate((d) => ({
      ...d,
      retainerLog: d.retainerLog.map((r) =>
        r.id === entryId ? { ...r, ...patch } : r,
      ),
    }));
  },

  removeRetainerEntry(entryId: string) {
    mutate((d) => ({
      ...d,
      retainerLog: d.retainerLog.filter((r) => r.id !== entryId),
    }));
  },

  addRevenue(entry: Omit<RevenueEntry, "id">) {
    mutate((d) => ({ ...d, revenue: [...d.revenue, { ...entry, id: id() }] }));
  },

  updateRevenue(entryId: string, patch: Partial<RevenueEntry>) {
    mutate((d) => ({
      ...d,
      revenue: d.revenue.map((r) =>
        r.id === entryId ? { ...r, ...patch } : r,
      ),
    }));
  },

  removeRevenue(entryId: string) {
    mutate((d) => ({
      ...d,
      revenue: d.revenue.filter((r) => r.id !== entryId),
    }));
  },

  /** Answer the monthly retainer question: received, or not. */
  settleRetainer(
    clientId: string,
    period: string,
    amount: number,
    received: boolean,
  ) {
    mutate((d) => {
      const existing = d.revenue.find(
        (r) =>
          r.clientId === clientId &&
          r.period === period &&
          r.kind === "retainer",
      );
      const next: RevenueEntry = {
        id: existing?.id ?? id(),
        clientId,
        period,
        amount,
        kind: "retainer",
        status: received ? "received" : "skipped",
        receivedOn: received ? isoDay() : undefined,
      };
      return {
        ...d,
        revenue: existing
          ? d.revenue.map((r) => (r.id === existing.id ? next : r))
          : [...d.revenue, next],
      };
    });
  },

  /* Personal ledger — manual only. Nothing above ever writes here. */

  addPersonal(entry: Omit<PersonalEntry, "id">) {
    mutate((d) => ({ ...d, personal: [...d.personal, { ...entry, id: id() }] }));
  },

  removePersonal(entryId: string) {
    mutate((d) => ({
      ...d,
      personal: d.personal.filter((p) => p.id !== entryId),
    }));
  },

  addPersonalCategory(name: string, direction: PersonalCategory["direction"]) {
    mutate((d) => ({
      ...d,
      personalCategories: [
        ...d.personalCategories,
        { id: id(), name, direction },
      ],
    }));
  },

  removePersonalCategory(categoryId: string) {
    mutate((d) => ({
      ...d,
      personalCategories: d.personalCategories.filter(
        (c) => c.id !== categoryId,
      ),
    }));
  },

  /* Proposals */

  addProposal(proposal: Omit<Proposal, "id">) {
    mutate((d) => ({
      ...d,
      proposals: [...d.proposals, { ...proposal, id: id() }],
    }));
  },

  updateProposal(proposalId: string, patch: Partial<Proposal>) {
    mutate((d) => ({
      ...d,
      proposals: d.proposals.map((p) =>
        p.id === proposalId ? { ...p, ...patch } : p,
      ),
    }));
  },

  removeProposal(proposalId: string) {
    mutate((d) => ({
      ...d,
      proposals: d.proposals.filter((p) => p.id !== proposalId),
    }));
  },

  /** Replace the whole store — used by export/import and Settings reset. */
  replaceAll(next: AgencyData) {
    write({ ...EMPTY, ...next });
  },

  reset() {
    write(EMPTY);
  },
};
