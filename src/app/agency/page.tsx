"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Check,
  FolderKanban,
  Send,
  TrendingUp,
  Wallet,
} from "lucide-react";
import PageHeader from "@/components/agency/PageHeader";
import ProgressRing from "@/components/agency/ProgressRing";
import StatCard from "@/components/agency/StatCard";
import { MonthlyBars } from "@/components/agency/charts";
import {
  Button,
  Card,
  EmptyState,
  Label,
  Pill,
  SectionHeading,
  ViewToggle,
} from "@/components/agency/primitives";
import { BASE } from "@/lib/agency/constants";
import {
  deltaPercent,
  money,
  periodLabel,
  periodOf,
  shiftPeriod,
} from "@/lib/agency/format";
import {
  activeProjects,
  clientProgress,
  currentPhase,
  pendingRetainers,
  periodTotal,
  proposalStats,
  revenueSeries,
  yearTotal,
} from "@/lib/agency/selectors";
import { actions, useAgencyData, useHydrated } from "@/lib/agency/store";

/**
 * Overview — the one screen that answers "where am I" without opening
 * anything else.
 *
 * The retainer question sits at the top because it is the only thing here
 * that needs a decision rather than a read.
 */
export default function OverviewPage() {
  const data = useAgencyData();
  const hydrated = useHydrated();
  const [range, setRange] = useState<"6" | "12">("6");

  const now = new Date();
  const thisPeriod = periodOf(now);
  const previousPeriod = shiftPeriod(thisPeriod, -1);

  const monthTotal = periodTotal(data, thisPeriod);
  const previousTotal = periodTotal(data, previousPeriod);
  const ytd = yearTotal(data, now.getFullYear());
  const pending = pendingRetainers(data, thisPeriod);
  const projects = activeProjects(data);
  const proposals = proposalStats(data, thisPeriod);
  const series = revenueSeries(data, Number(range));

  const isNew =
    data.clients.length === 0 &&
    data.revenue.length === 0 &&
    data.proposals.length === 0;

  if (!hydrated) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-12 w-64 rounded-2xl bg-ink-2" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-3xl bg-ink-2" />
          ))}
        </div>
        <div className="h-72 rounded-3xl bg-ink-2" />
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title="Overview"
        subtitle={`Where the agency stands in ${periodLabel(thisPeriod)}.`}
        chips={[
          { label: "This month", value: money(monthTotal) },
          { label: "Year to date", value: money(ytd) },
        ]}
        action={
          <Link href={`${BASE}/clients`}>
            <Button variant="primary" icon={Building2}>
              Add client
            </Button>
          </Link>
        }
      />

      {isNew ? (
        <EmptyState
          icon={Building2}
          title="Nothing in here yet"
          body="Add your first client and the figures, phases and charts all follow from it. Nothing is invented — what you see is what you have entered."
          action={
            <Link href={`${BASE}/clients`}>
              <Button variant="primary" icon={ArrowRight}>
                Add your first client
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-7">
          {/* ── The monthly retainer question ──────────────────── */}
          {pending.length > 0 ? (
            <Card className="border-lime/25 bg-lime/[0.06]">
              <SectionHeading
                title={`Retainers for ${periodLabel(thisPeriod)}`}
                hint="The figure is already set. Just tell me whether it landed."
              />
              <ul className="divide-y divide-line">
                {pending.map(({ client, amount }) => (
                  <li
                    key={client.id}
                    className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-mist">
                        {client.businessName}
                      </p>
                      <p className="font-label text-[11px] tracking-wide text-muted">
                        {money(amount)} monthly retainer
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="primary"
                        icon={Check}
                        onClick={() =>
                          actions.settleRetainer(
                            client.id,
                            thisPeriod,
                            amount,
                            true,
                          )
                        }
                      >
                        Received
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          actions.settleRetainer(
                            client.id,
                            thisPeriod,
                            amount,
                            false,
                          )
                        }
                      >
                        Not yet
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}

          {/* ── KPIs ───────────────────────────────────────────── */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="This month"
              value={monthTotal}
              icon={TrendingUp}
              delta={deltaPercent(monthTotal, previousTotal)}
              hint={`vs ${periodLabel(previousPeriod)}`}
              accent
            />
            <StatCard
              label={`${now.getFullYear()} to date`}
              value={ytd}
              icon={Wallet}
              delta={null}
              hint="Received only"
            />
            <StatCard
              label="Projects in flight"
              value={projects.length}
              kind="number"
              icon={FolderKanban}
              delta={null}
              hint={`${data.clients.length} clients in total`}
            />
            <StatCard
              label="Proposals out"
              value={proposals.outstanding}
              kind="number"
              icon={Send}
              delta={null}
              hint={
                proposals.pipelineValue > 0
                  ? `${money(proposals.pipelineValue)} in play`
                  : "Awaiting a reply"
              }
            />
          </div>

          {/* ── Revenue chart ──────────────────────────────────── */}
          <Card>
            <SectionHeading
              title="Agency revenue"
              hint="Money actually received, by month."
              action={
                <ViewToggle
                  value={range}
                  onChange={setRange}
                  options={[
                    { value: "6", label: "6M" },
                    { value: "12", label: "12M" },
                  ]}
                />
              }
            />
            <MonthlyBars data={series} />
            <div className="mt-4 flex justify-end">
              <Link
                href={`${BASE}/revenue`}
                className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-lime"
              >
                Open revenue
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </Card>

          {/* ── Projects in flight ─────────────────────────────── */}
          <div>
            <SectionHeading
              title="Projects in flight"
              hint="Progress is derived from completed phases."
            />
            {projects.length === 0 ? (
              <EmptyState
                icon={FolderKanban}
                title="No website projects open"
                body="Retainer-only clients do not have phases. Add a website build or revamp and its phase list appears here."
                action={
                  <Link href={`${BASE}/clients`}>
                    <Button variant="ghost">Go to clients</Button>
                  </Link>
                }
              />
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {projects.map((client) => {
                  const progress = clientProgress(data, client.id);
                  const phase = currentPhase(data, client.id);

                  return (
                    <Link
                      key={client.id}
                      href={`${BASE}/clients/${client.id}`}
                      className="group rounded-3xl border border-line bg-ink-2/60 p-5 transition-colors hover:border-lime/30"
                    >
                      <div className="flex items-start gap-4">
                        <ProgressRing
                          percent={progress.percent}
                          size={72}
                          stroke={6}
                          sublabel={`${progress.done}/${progress.total}`}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-base font-bold text-mist">
                            {client.businessName}
                          </p>
                          <Label className="mt-1 block">
                            {client.websiteVariant === "revamp"
                              ? "Revamp"
                              : "New build"}
                          </Label>
                          <p className="mt-2.5 truncate text-xs text-muted">
                            {phase
                              ? `Now: ${phase.name}`
                              : "All phases complete"}
                          </p>
                        </div>
                      </div>
                      {client.hasAds ? (
                        <div className="mt-4">
                          <Pill tone="teal">Google Ads</Pill>
                        </div>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* ── Shortcut to the day's log ──────────────────────── */}
          <Card className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-bold text-mist">
                Log today&apos;s retainer work
              </h3>
              <p className="mt-1 text-sm text-muted">
                One screen for the whole day. Nothing logged means nothing
                happened, which is fine.
              </p>
            </div>
            <Link href={`${BASE}/retainer`}>
              <Button variant="ghost" icon={CalendarCheck}>
                Open the log
              </Button>
            </Link>
          </Card>
        </div>
      )}
    </>
  );
}
