"use client";

import { useState } from "react";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  ChevronLeft,
  ChevronRight,
  Lock,
  Plus,
  Scale,
  Trash2,
  Wallet,
} from "lucide-react";
import Modal from "@/components/agency/Modal";
import PageHeader from "@/components/agency/PageHeader";
import StatCard from "@/components/agency/StatCard";
import { BreakdownBars, IncomeVsOutgoings } from "@/components/agency/charts";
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
  ViewToggle,
} from "@/components/agency/primitives";
import {
  dateLabel,
  isoDay,
  money,
  periodLabel,
  periodOf,
  shiftPeriod,
} from "@/lib/agency/format";
import {
  personalByCategory,
  personalSeries,
  personalTotals,
} from "@/lib/agency/selectors";
import { actions, useAgencyData, useHydrated } from "@/lib/agency/store";
import type { Direction } from "@/lib/agency/types";

/**
 * Personal revenue — a private manual calculator.
 *
 * Nothing in the agency side ever writes here. Adding a paying client does not
 * touch this screen, which is the single most important rule in the app.
 */
export default function PersonalPage() {
  const data = useAgencyData();
  const hydrated = useHydrated();
  const [range, setRange] = useState<"6" | "12">("6");
  const [period, setPeriod] = useState(() => periodOf());
  const [adding, setAdding] = useState(false);

  const totals = personalTotals(data, period);
  const series = personalSeries(data, Number(range));
  const categories = personalByCategory(data, period);

  const entries = data.personal
    .filter((e) => e.date.startsWith(period))
    .sort((a, b) => b.date.localeCompare(a.date));

  const isEmpty = data.personal.length === 0;

  // Default a new entry to today when viewing this month, else the 1st.
  const entryDate = period === periodOf() ? isoDay() : `${period}-01`;

  return (
    <>
      <PageHeader
        title="Personal"
        subtitle="Your own calculator. Entirely manual, and completely separate from agency revenue."
        chips={[
          { label: "In", value: money(totals.income) },
          { label: "Out", value: money(totals.outgoings) },
          { label: "Net", value: money(totals.net) },
        ]}
        action={
          <Button variant="primary" icon={Plus} onClick={() => setAdding(true)}>
            Add entry
          </Button>
        }
      />

      <div className="mb-6 flex gap-2.5 rounded-2xl border border-teal/20 bg-teal/[0.06] p-4 text-xs leading-relaxed text-muted">
        <Lock className="mt-0.5 size-4 shrink-0 text-teal" />
        <span>
          Nothing on this screen is fed by client payments. Everything here is
          typed by you, including outgoings.
        </span>
      </div>

      {hydrated && isEmpty ? (
        <EmptyState
          icon={Wallet}
          title="Your ledger is empty"
          body="Add income or an outgoing and the charts build from there. Categories are editable in Settings."
          action={
            <Button variant="primary" icon={Plus} onClick={() => setAdding(true)}>
              Add your first entry
            </Button>
          }
        />
      ) : (
        <div className="space-y-7">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard
              label={`In · ${periodLabel(period)}`}
              value={totals.income}
              icon={ArrowUpCircle}
              delta={null}
            />
            <StatCard
              label={`Out · ${periodLabel(period)}`}
              value={totals.outgoings}
              icon={ArrowDownCircle}
              delta={null}
            />
            <StatCard
              label="Net position"
              value={totals.net}
              icon={Scale}
              delta={null}
              hint={totals.net >= 0 ? "In the black" : "In the red"}
              accent
            />
          </div>

          <Card>
            <SectionHeading
              title="Income against outgoings"
              hint="The line is your net position each month."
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
            <IncomeVsOutgoings data={series} />
          </Card>

          <Card>
            <SectionHeading
              title="By category"
              hint={periodLabel(period)}
            />
            {categories.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted">
                Nothing recorded for {periodLabel(period)}.
              </p>
            ) : (
              <BreakdownBars
                data={categories.map((c) => ({
                  name: c.category,
                  total: c.total,
                }))}
              />
            )}
          </Card>

          <Card>
            <SectionHeading
              title="Entries"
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
                {entries.map((entry) => (
                  <li
                    key={entry.id}
                    className="group flex flex-wrap items-center gap-3 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-mist">
                        {entry.category}
                      </p>
                      <p className="font-label text-[11px] tracking-wide text-muted">
                        {dateLabel(entry.date)}
                        {entry.note ? ` · ${entry.note}` : ""}
                      </p>
                    </div>
                    <Pill tone={entry.direction === "in" ? "lime" : "red"}>
                      {entry.direction === "in" ? "In" : "Out"}
                    </Pill>
                    <p
                      className={`w-20 text-right font-display text-sm font-bold ${
                        entry.direction === "in" ? "text-mist" : "text-red-300"
                      }`}
                    >
                      {entry.direction === "in" ? "" : "−"}
                      {money(entry.amount)}
                    </p>
                    <button
                      onClick={() => actions.removePersonal(entry.id)}
                      aria-label="Remove entry"
                      className="grid size-8 place-items-center rounded-full text-muted opacity-0 transition-all hover:bg-red-500/10 hover:text-red-300 focus-visible:opacity-100 group-hover:opacity-100"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      )}

      <AddPersonalModal
        open={adding}
        onClose={() => setAdding(false)}
        defaultDate={entryDate}
      />
    </>
  );
}

/* ── Add entry ─────────────────────────────────────────────────── */

function AddPersonalModal({
  open,
  onClose,
  defaultDate,
}: {
  open: boolean;
  onClose: () => void;
  defaultDate: string;
}) {
  const data = useAgencyData();
  const [direction, setDirection] = useState<Direction>("in");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(defaultDate);
  const [note, setNote] = useState("");

  const available = data.personalCategories.filter(
    (c) => c.direction === direction,
  );
  const chosen = category || available[0]?.name || "";
  const value = Number(amount);
  const valid = chosen !== "" && amount.trim() !== "" && value > 0;

  const submit = () => {
    if (!valid) return;
    actions.addPersonal({
      date,
      direction,
      category: chosen,
      amount: value,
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
      title="Add a personal entry"
      description="Private to you. Never mixed with agency figures."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="space-y-4"
      >
        <Field label="Direction">
          <ViewToggle
            value={direction}
            onChange={(v) => {
              setDirection(v);
              setCategory("");
            }}
            options={[
              { value: "in", label: "Income" },
              { value: "out", label: "Outgoing" },
            ]}
          />
        </Field>

        <Field label="Category" hint="Editable in Settings.">
          <Select
            value={chosen}
            onChange={setCategory}
            options={available.map((c) => ({ value: c.name, label: c.name }))}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Amount (£)">
            <Input
              type="number"
              min={0}
              step="1"
              value={amount}
              onChange={setAmount}
              placeholder="1200"
            />
          </Field>
          <Field label="Date">
            <Input type="date" value={date} onChange={setDate} />
          </Field>
        </div>

        <Field label="Note">
          <TextArea value={note} onChange={setNote} rows={2} />
        </Field>

        <div className="flex justify-end gap-3 border-t border-line pt-5">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={!valid}>
            Add entry
          </Button>
        </div>
      </form>
    </Modal>
  );
}
