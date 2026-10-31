import { DEFAULT_PERSONAL_CATEGORIES, phasesFor } from "./constants";
import { isoDay, periodOf, recentPeriods } from "./format";
import type {
  AgencyData,
  Client,
  PersonalEntry,
  Phase,
  RevenueEntry,
} from "./types";

/**
 * Fictional sample data, loaded only when you press the button in Settings.
 *
 * It exists so the design can be judged with something on screen — the real
 * dashboard starts empty and stays that way until you add your own records.
 * Every business here is invented.
 */

let counter = 0;
const id = (prefix: string) => `sample-${prefix}-${++counter}`;

function dayAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return isoDay(d);
}

export function sampleData(): AgencyData {
  counter = 0;

  const clients: Client[] = [
    {
      id: id("client"),
      businessName: "Clifton Plumbing",
      address: "14 Regent Street, Bristol BS8 4HG",
      phone: "0117 946 2210",
      website: "cliftonplumbing.co.uk",
      contactName: "Sarah Whitfield",
      contactEmail: "sarah@cliftonplumbing.co.uk",
      serviceType: "both",
      websiteVariant: "new",
      hasAds: true,
      monthlyFee: 450,
      projectFee: 2500,
      status: "active",
      startDate: dayAgo(190),
      notes: "Wants the blog kept to two posts a month. Prefers a call to email.",
      createdAt: new Date(Date.now() - 190 * 864e5).toISOString(),
    },
    {
      id: id("client"),
      businessName: "Bedminster Roofing",
      address: "3 Cannon Street, Bristol BS3 1BN",
      phone: "0117 377 4408",
      website: "bedminsterroofing.co.uk",
      contactName: "Dave Mitchell",
      contactEmail: "dave@bedminsterroofing.co.uk",
      serviceType: "retainer",
      hasAds: false,
      monthlyFee: 395,
      status: "active",
      startDate: dayAgo(120),
      createdAt: new Date(Date.now() - 120 * 864e5).toISOString(),
    },
    {
      id: id("client"),
      businessName: "Harbourside Dental",
      address: "2 Narrow Quay, Bristol BS1 4QA",
      phone: "0117 925 6677",
      website: "harboursidedental.co.uk",
      contactName: "Dr Priya Nair",
      contactEmail: "priya@harboursidedental.co.uk",
      serviceType: "both",
      websiteVariant: "revamp",
      hasAds: true,
      monthlyFee: 550,
      projectFee: 1800,
      status: "active",
      startDate: dayAgo(64),
      notes: "Revamp only — they keep their existing domain and hosting.",
      createdAt: new Date(Date.now() - 64 * 864e5).toISOString(),
    },
    {
      id: id("client"),
      businessName: "Totterdown Joinery",
      phone: "0117 300 1192",
      website: "totterdownjoinery.co.uk",
      contactName: "Mark Easton",
      serviceType: "website",
      websiteVariant: "new",
      hasAds: false,
      projectFee: 2200,
      status: "finished",
      startDate: dayAgo(260),
      createdAt: new Date(Date.now() - 260 * 864e5).toISOString(),
    },
  ];

  const [clifton, bedminster, harbourside, totterdown] = clients;

  /** Mark the first `done` phases complete and the next one active. */
  function buildPhases(client: Client, done: number): Phase[] {
    const list = phasesFor(client.websiteVariant ?? "new");
    return list.map((p, i) => ({
      id: id("phase"),
      clientId: client.id,
      number: p.number,
      name: p.name,
      status: i < done ? "done" : i === done ? "active" : "todo",
      completedAt: i < done ? dayAgo(60 - i * 8) : undefined,
    }));
  }

  const phases: Phase[] = [
    ...buildPhases(clifton, 4),
    ...buildPhases(harbourside, 2),
    ...buildPhases(totterdown, phasesFor("new").length),
  ];

  /* Revenue — retainers each month, plus build instalments. */
  const periods = recentPeriods(8);
  const revenue: RevenueEntry[] = [];

  for (const [index, period] of periods.entries()) {
    const isCurrent = period === periodOf();

    for (const client of [clifton, bedminster, harbourside]) {
      // Harbourside only joined two months ago.
      if (client.id === harbourside.id && index < periods.length - 3) continue;

      revenue.push({
        id: id("rev"),
        clientId: client.id,
        period,
        amount: client.monthlyFee ?? 0,
        kind: "retainer",
        // Leave the current month unanswered so the retainer prompt shows.
        status: isCurrent ? "draft" : "received",
        receivedOn: isCurrent ? undefined : `${period}-05`,
      });
    }
  }

  revenue.push(
    {
      id: id("rev"),
      clientId: clifton.id,
      period: periods[1],
      amount: 1250,
      kind: "build",
      status: "received",
      receivedOn: `${periods[1]}-12`,
      note: "Website deposit",
    },
    {
      id: id("rev"),
      clientId: clifton.id,
      period: periods[5],
      amount: 1250,
      kind: "build",
      status: "received",
      receivedOn: `${periods[5]}-02`,
      note: "Balance on launch",
    },
    {
      id: id("rev"),
      clientId: harbourside.id,
      period: periods[6],
      amount: 900,
      kind: "build",
      status: "received",
      receivedOn: `${periods[6]}-18`,
      note: "Revamp deposit",
    },
    {
      id: id("rev"),
      clientId: clifton.id,
      period: periods[6],
      amount: 250,
      kind: "ads",
      status: "received",
      receivedOn: `${periods[6]}-18`,
      note: "Ads management",
    },
  );

  /* Retainer log — a few weeks of work, some of it client-visible. */
  const retainerLog = [
    {
      clientId: clifton.id,
      date: dayAgo(1),
      workstream: 2 as const,
      note: "Published 'How to spot a failing boiler' and linked it from the services page.",
      clientVisible: true,
    },
    {
      clientId: clifton.id,
      date: dayAgo(1),
      workstream: 1 as const,
      note: "Checked Search Console — no coverage errors this week.",
      clientVisible: false,
    },
    {
      clientId: bedminster.id,
      date: dayAgo(2),
      workstream: 1 as const,
      note: "Added eight new photos to the Google Business Profile and replied to two reviews.",
      clientVisible: true,
    },
    {
      clientId: harbourside.id,
      date: dayAgo(3),
      workstream: 3 as const,
      note: "Three new local citations live: Yell, Thomson Local and the Bristol Chamber directory.",
      clientVisible: true,
    },
    {
      clientId: bedminster.id,
      date: dayAgo(8),
      workstream: 2 as const,
      note: "Drafted next month's blog on flat-roof repair costs.",
      clientVisible: false,
    },
    {
      clientId: clifton.id,
      date: dayAgo(9),
      workstream: 3 as const,
      note: "Built two supplier links and cleaned up a duplicate listing.",
      clientVisible: true,
    },
    {
      clientId: harbourside.id,
      date: dayAgo(14),
      workstream: 1 as const,
      note: "Monthly profile audit — hours corrected for the bank holiday.",
      clientVisible: true,
    },
  ].map((entry) => ({ ...entry, id: id("log") }));

  /* Proposals — a realistic mix of outcomes. */
  const proposals = [
    {
      businessName: "Southville Electrical",
      contact: "Tom Reeves",
      contactEmail: "tom@southvilleelectrical.co.uk",
      service: "Website + Retainer",
      amount: 3200,
      sentOn: dayAgo(6),
      status: "sent" as const,
    },
    {
      businessName: "Redland Garden Care",
      contact: "Helen Brooks",
      service: "Monthly Retainer",
      amount: 395,
      sentOn: dayAgo(12),
      status: "sent" as const,
    },
    {
      businessName: "Fishponds Motor Works",
      contact: "Ash Patel",
      service: "Website",
      amount: 2400,
      sentOn: dayAgo(28),
      status: "declined" as const,
      notes: "Went with a cheaper freelancer. Worth a follow-up in six months.",
    },
    {
      businessName: "Harbourside Dental",
      contact: "Dr Priya Nair",
      service: "Website + Retainer",
      amount: 1800,
      sentOn: dayAgo(70),
      status: "accepted" as const,
      convertedClientId: harbourside.id,
    },
    {
      businessName: "Kingswood Tyres",
      service: "Google Ads",
      amount: 300,
      sentOn: dayAgo(45),
      status: "no-response" as const,
    },
  ].map((p) => ({ ...p, id: id("prop") }));

  /* Personal ledger — typed by hand, never fed by the agency side. */
  const personal: PersonalEntry[] = periods.slice(-6).flatMap((period) => [
    {
      id: id("pers"),
      date: `${period}-28`,
      direction: "in" as const,
      category: "Agency draw",
      amount: 2200,
    },
    {
      id: id("pers"),
      date: `${period}-01`,
      direction: "out" as const,
      category: "Rent",
      amount: 950,
    },
    {
      id: id("pers"),
      date: `${period}-03`,
      direction: "out" as const,
      category: "Subscriptions",
      amount: 180,
      note: "Hosting, Adobe, Ahrefs",
    },
    {
      id: id("pers"),
      date: `${period}-28`,
      direction: "out" as const,
      category: "Savings",
      amount: 400,
    },
  ]);

  personal.push({
    id: id("pers"),
    date: dayAgo(20),
    direction: "in" as const,
    category: "Freelance",
    amount: 600,
    note: "One-off landing page",
  });

  return {
    clients,
    phases,
    retainerLog,
    revenue,
    personal,
    personalCategories: DEFAULT_PERSONAL_CATEGORIES,
    proposals,
  };
}
