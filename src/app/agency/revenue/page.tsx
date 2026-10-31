"use client";

import { useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  TrendingUp,
  Wallet,
} from "lucide-react";
import Modal from "@/components/agency/Modal";
import PageHeader from "@/components/agency/PageHeader";
import StatCard from "@/components/agency/StatCard";
import { BreakdownBars, MonthlyBars } from "@/components/agency/charts";
import {
  Button,
  Card,
  EmptyState,
  Field,
  Input,
  Pill,
  Select,
  SectionHeading,
  TextArea,
  Toggle,
  ViewToggle,
} from "@/components/agency/primitives";
import {
  REVENUE_KIND_LABELS,
  REVENUE_STATUS,
} from "@/lib/agency/constants";
import {
  deltaPercent,
  isoDay,
  money,
  periodLabel,
  periodOf,
  recentPeriods,
  shiftPeriod,
} from "@/lib/agency/format";
import {
  clientById,
  pendingRetainers,
  periodTotal,
  revenueByClient,
  revenueByService,
  revenueSeries,
  yearTotal,
} from "@/lib/agency/selectors";
import { actions, useAgencyData, useHydrated } from "@/lib/agency/store";
import type { RevenueKind } from "@/lib/agency/types";

export default function RevenuePage() {
  const data = useAgencyData();
  const hydrated = useHydrated();
  const [range, setRange] = useState<"6" | "12">("6");
  const [breakdown, setBreakdown] = useState<"client" | "service">("client");
  const [period, setPeriod] = useState(() => periodOf());
  const [adding, setAdding] = useState(false);

  const now = new Date();
  const thisPeriod = periodOf(now);
  const monthTotal = periodTotal(data, period);
  const previousTotal = periodTotal(data, shiftPeriod(period, -1));
  const ytd = yearTotal(data, now.getFullYear());
  const pending = pendingRetainers(data, thisPeriod);
  const series = revenueSeries(data, Number(range));

  const periods = recentPeriods(Number(range));
  const byClient = revenueByClient(data, periods);
  const byService = revenueByService(data, periods);

  const entries = data.revenue
    .filter((e) => e.period === period)
    .sort((a, b) => b.amount - a.amount);

  const noClients = data.clients.length === 0;
  const noRevenue = data.revenue.length === 0;

  return (
    <>
      <PageHeader
        title="Revenue"
        subtitle="Agency money. Only what has actually been received counts toward a total."
        chips={[
          { label: periodLabel(period), value: money(monthTotal) },
          { label: `${now.getFullYear()} total`, value: money(ytd) },
        ]}
        action={
          <Button
            variant="primary"
            icon={Plus}
            onClick={() => setAdding(true)}
            disabled={noClients}
          >
            Add payment
          </Button>
        }
      />

      {!hydrated ? (
        <div className="h-64 animate-pulse rounded-3xl bg-ink-2" />
      ) : noClients ? (
        <EmptyState
          icon={Wallet}
          title="Add a client first"
          body="Revenue is recorded against a client, so there is nothing to attach a payment to yet."
        />
      ) : (
        <div className="space-y-7">
          {/* The monthly retainer question */}
          {pending.length > 0 ? (
            <Card className="border-lime/25 bg-lime/[0.06]">
              <SectionHeading
                title={`Retainers for ${periodLabel(thisPeriod)}`}
                hint="Set once when you added them. Confirm whether it landed."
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
                        {money(amount)} monthly
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="primary"
                      icon={Check}
                      onClick={() =>
                        actions.settleRetainer(client.id, thisPeriod, amount, true)
                      }
                    >
                      Received
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        actions.settleRetainer(client.id, thisPeriod, amount, false)
                      }
                    >
                      Not yet
                    </Button>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard
              label={periodLabel(period)}
              value={monthTotal}
              icon={TrendingUp}
              delta={deltaPercent(monthTotal, previousTotal)}
              accent
            />
            <StatCard
              label={`${now.getFullYear()} to date`}
              value={ytd}
              icon={Wallet}
              delta={null}
              hint="Received only"
            />
          </div>

          {/* Monthly chart */}
          <Card>
            <SectionHeading
              title="By month"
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
          </Card>

          {/* Breakdown */}
          <Card>
            <SectionHeading
              title="Breakdown"
              hint={`Last ${range} months of received payments.`}
              action={
                <ViewToggle
                  value={breakdown}
                  onChange={setBreakdown}
                  options={[
                    { value: "client", label: "By client" },
                    { value: "service", label: "By service" },
                  ]}
                />
              }
            />
            {(breakdown === "client" ? byClient : byService).length === 0 ? (
              <p className="py-8 text-center text-sm text-muted">
                Nothing received in this window yet.
              </p>
            ) : (
              <BreakdownBars
                data={breakdown === "client" ? byClient : byService}
              />
            )}
          </Card>

          {/* Month ledger */}
          <Card>
            <SectionHeading
              title="Payments"
              action={
                <div className="inline-flex items-center gap-1 rounded-full border border-line bg-ink p-1">
                  <button
                    onClick={() => setPeriod((p) => shiftPeriod(p, -1))}
                    aria-label="Previous month"
                    className="grid size-7 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-mist"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <span className="min-w-[88px] text-center font-label text-[11px] uppercase tracking-[0.14em] text-mist">
                    {periodLabel(period)}
                  </span>
                  <button
                    onClick={() => setPeriod((p) => shiftPeriod(p, 1))}
                    aria-label="Next month"
                    className="grid size-7 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-mist"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              }
            />

            {entries.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted">
                Nothing recorded for {periodLabel(period)}.
              </p>
            ) : (
              <ul className="divide-y divide-line">
                {entries.map((entry) => {
                  const status = REVENUE_STATUS[entry.status];
                  const client = clientById(data, entry.clientId);

                  return (
                    <li
                      key={entry.id}
                      className="group flex flex-wrap items-center gap-3 py-3.5 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-mist">
                          {client?.businessName ?? "Unknown client"}
                        </p>
                        <p className="font-label text-[11px] tracking-wide text-muted">
                          {REVENUE_KIND_LABELS[entry.kind]}
                          {entry.note ? ` · ${entry.note}` : ""}
                        </p>
                      </div>
                      <Pill tone={status.tone}>{status.label}</Pill>
                      <p className="w-20 text-right font-display text-sm font-bold text-mist">
                        {money(entry.amount)}
                      </p>
                      <button
                        onClick={() => actions.removeRevenue(entry.id)}
                        aria-label="Remove payment"
                        className="grid size-8 place-items-center rounded-full text-muted opacity-0 transition-all hover:bg-red-500/10 hover:text-red-300 focus-visible:opacity-100 group-hover:opacity-100"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          {noRevenue ? (
            <p className="text-center text-sm text-muted">
              No payments recorded yet. Add one, or answer a retainer above.
            </p>
          ) : null}
        </div>
      )}

      <AddPaymentModal
        open={adding}
        onClose={() => setAdding(false)}
        defaultPeriod={period}
      />
    </>
  );
}

/* ── Add payment ───────────────────────────────────────────────── */

function AddPaymentModal({
  open,
  onClose,
  defaultPeriod,
}: {
  open: boolean;
  onClose: () => void;
  defaultPeriod: string;
}) {
  const data = useAgencyData();
  const [clientId, setClientId] = useState("");
  const [period, setPeriod] = useState(defaultPeriod);
  const [amount, setAmount] = useState("");
  const [kind, setKind] = useState<RevenueKind>("build");
  const [received, setReceived] = useState(true);
  const [note, setNote] = useState("");

  const chosen = clientId || data.clients[0]?.id || "";
  const value = Number(amount);
  const valid = chosen !== "" && amount.trim() !== "" && value > 0;

  const submit = () => {
    if (!valid) return;
    actions.addRevenue({
      clientId: chosen,
      period,
      amount: value,
      kind,
      status: received ? "received" : "draft",
      receivedOn: received ? isoDay() : undefined,
      note: note.trim() || undefined,
    });
    setAmount("");
    setNote("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add a payment"
      description="Agency revenue. This never reaches your personal ledger."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="space-y-4"
      >
        <Field label="Client">
          <Select
            value={chosen}
            onChange={setClientId}
            options={data.clients.map((c) => ({
              value: c.id,
              label: c.businessName,
            }))}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Month">
            <Input type="month" value={period} onChange={setPeriod} />
          </Field>
          <Field label="Amount (£)">
            <Input
              type="number"
              min={0}
              step="1"
              value={amount}
              onChange={setAmount}
              placeholder="450"
            />
          </Field>
        </div>

        <Field label="What for">
          <Select
            value={kind}
            onChange={setKind}
            options={(
              Object.keys(REVENUE_KIND_LABELS) as RevenueKind[]
            ).map((k) => ({ value: k, label: REVENUE_KIND_LABELS[k] }))}
          />
        </Field>

        <div className="rounded-2xl border border-line bg-ink/60 p-4">
          <Toggle
            checked={received}
            onChange={setReceived}
            label="Already received"
            hint="Leave off to record it as still awaited."
          />
        </div>

        <Field label="Note">
          <TextArea
            value={note}
            onChange={setNote}
            rows={2}
            placeholder="Deposit, final instalment, and so on."
          />
        </Field>

        <div className="flex justify-end gap-3 border-t border-line pt-5">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={!valid}>
            Add payment
          </Button>
        </div>
      </form>
    </Modal>
  );
}
