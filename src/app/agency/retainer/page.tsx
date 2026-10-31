"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Plus,
  Trash2,
} from "lucide-react";
import PageHeader from "@/components/agency/PageHeader";
import {
  Button,
  Card,
  EmptyState,
  Field,
  Label,
  Pill,
  SectionHeading,
  Select,
  TextArea,
  Toggle,
} from "@/components/agency/primitives";
import {
  BASE,
  WORKSTREAMS,
  workstream,
  type WorkstreamId,
} from "@/lib/agency/constants";
import { dayHeading, isoDay } from "@/lib/agency/format";
import { logForClientDay, loggedDays, retainerClients } from "@/lib/agency/selectors";
import { actions, useAgencyData, useHydrated } from "@/lib/agency/store";
import type { Client } from "@/lib/agency/types";

function shiftDay(day: string, days: number): string {
  const d = new Date(`${day}T12:00:00`);
  d.setDate(d.getDate() + days);
  return isoDay(d);
}

/**
 * Retainer log — one screen for the whole day.
 *
 * Open it once, tick off what happened against each client, close it. Silence
 * is meaningful: no entry simply means nothing happened that day, and there is
 * no backfill prompt to feel guilty about.
 */
export default function RetainerPage() {
  const data = useAgencyData();
  const hydrated = useHydrated();
  const [day, setDay] = useState(() => isoDay());

  const clients = retainerClients(data);
  const today = isoDay();
  const entriesToday = data.retainerLog.filter((e) => e.date === day);
  const days = loggedDays(data).slice(0, 8);

  return (
    <>
      <PageHeader
        title="Retainer Log"
        subtitle="Open the day, record what was done, close it. An empty day is a valid day."
        chips={[
          { label: "Retainer clients", value: String(clients.length) },
          { label: "Logged today", value: String(entriesToday.length) },
        ]}
        action={
          day !== today ? (
            <Button variant="ghost" onClick={() => setDay(today)}>
              Jump to today
            </Button>
          ) : null
        }
      />

      {hydrated && clients.length === 0 ? (
        <EmptyState
          icon={CalendarCheck}
          title="No retainer clients yet"
          body="The log lists clients on a monthly retainer. Add one with a monthly figure and they appear here."
          action={
            <Link href={`${BASE}/clients`}>
              <Button variant="primary" icon={Plus}>
                Add a client
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="space-y-7">
          {/* Day picker */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-ink-2/60 p-4">
            <div>
              <Label>Logging</Label>
              <p className="font-display text-lg font-bold text-mist">
                {dayHeading(day)}
                {day === today ? (
                  <span className="ml-2 font-label text-[10px] uppercase tracking-[0.16em] text-lime">
                    Today
                  </span>
                ) : null}
              </p>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full border border-line bg-ink p-1">
              <button
                onClick={() => setDay((d) => shiftDay(d, -1))}
                aria-label="Previous day"
                className="grid size-8 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-mist"
              >
                <ChevronLeft className="size-4" />
              </button>
              <input
                type="date"
                value={day}
                onChange={(e) => e.target.value && setDay(e.target.value)}
                className="bg-transparent px-2 text-sm text-mist focus:outline-none"
              />
              <button
                onClick={() => setDay((d) => shiftDay(d, 1))}
                aria-label="Next day"
                className="grid size-8 place-items-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-mist"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          {/* One block per client */}
          <div className="space-y-4">
            {clients.map((client) => (
              <ClientDayBlock key={client.id} client={client} day={day} />
            ))}
          </div>

          {/* Recent days */}
          {days.length > 0 ? (
            <Card>
              <SectionHeading
                title="Recently logged"
                hint="Days with at least one entry."
              />
              <div className="flex flex-wrap gap-2">
                {days.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDay(d)}
                    className={`rounded-full border px-3 py-1.5 font-label text-[11px] tracking-wide transition-colors ${
                      d === day
                        ? "border-lime/40 bg-lime/12 text-lime"
                        : "border-line text-muted hover:text-mist"
                    }`}
                  >
                    {dayHeading(d)}
                  </button>
                ))}
              </div>
            </Card>
          ) : null}
        </div>
      )}
    </>
  );
}

/* ── One client, one day ───────────────────────────────────────── */

function ClientDayBlock({ client, day }: { client: Client; day: string }) {
  const data = useAgencyData();
  const [open, setOpen] = useState(false);
  const [stream, setStream] = useState<WorkstreamId>(1);
  const [note, setNote] = useState("");
  const [visible, setVisible] = useState(false);

  const entries = logForClientDay(data, client.id, day);
  const valid = note.trim().length > 0;

  const submit = () => {
    if (!valid) return;
    actions.addRetainerEntry({
      clientId: client.id,
      date: day,
      workstream: stream,
      note: note.trim(),
      clientVisible: visible,
    });
    setNote("");
    setVisible(false);
    setOpen(false);
  };

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={`${BASE}/clients/${client.id}`}
            className="font-display text-base font-bold text-mist transition-colors hover:text-lime"
          >
            {client.businessName}
          </Link>
          <p className="font-label text-[11px] tracking-wide text-muted">
            {entries.length === 0
              ? "Nothing logged for this day"
              : `${entries.length} ${entries.length === 1 ? "entry" : "entries"}`}
          </p>
        </div>
        <Button
          size="sm"
          variant={open ? "ghost" : "subtle"}
          icon={open ? undefined : Plus}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Cancel" : "Log work"}
        </Button>
      </div>

      {entries.length > 0 ? (
        <ul className="mt-4 space-y-2.5 border-t border-line pt-4">
          {entries.map((entry) => (
            <li key={entry.id} className="group flex items-start gap-3">
              <Pill tone={entry.workstream === 1 ? "lime" : entry.workstream === 2 ? "teal" : "amber"}>
                {workstream(entry.workstream).short}
              </Pill>
              <p className="min-w-0 flex-1 text-sm leading-snug text-mist">
                {entry.note}
              </p>
              <button
                onClick={() =>
                  actions.updateRetainerEntry(entry.id, {
                    clientVisible: !entry.clientVisible,
                  })
                }
                title={
                  entry.clientVisible
                    ? "Shown on the progress sheet"
                    : "Internal only"
                }
                aria-label={
                  entry.clientVisible
                    ? "Hide from progress sheet"
                    : "Show on progress sheet"
                }
                className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors ${
                  entry.clientVisible
                    ? "text-lime hover:bg-lime/10"
                    : "text-muted hover:bg-white/5 hover:text-mist"
                }`}
              >
                {entry.clientVisible ? (
                  <Eye className="size-3.5" />
                ) : (
                  <EyeOff className="size-3.5" />
                )}
              </button>
              <button
                onClick={() => actions.removeRetainerEntry(entry.id)}
                aria-label="Remove entry"
                className="grid size-8 shrink-0 place-items-center rounded-full text-muted opacity-0 transition-all hover:bg-red-500/10 hover:text-red-300 focus-visible:opacity-100 group-hover:opacity-100"
              >
                <Trash2 className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {open ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="mt-4 space-y-4 border-t border-line pt-4"
        >
          <Field label="Workstream">
            <Select
              value={String(stream)}
              onChange={(v) => setStream(Number(v) as WorkstreamId)}
              options={WORKSTREAMS.map((w) => ({
                value: String(w.id),
                label: `${w.id} · ${w.name}`,
              }))}
            />
          </Field>

          <Field label="What was done">
            <TextArea
              value={note}
              onChange={setNote}
              rows={2}
              placeholder="Published the October blog and refreshed the GBP photos."
            />
          </Field>

          <div className="rounded-2xl border border-line bg-ink/60 p-4">
            <Toggle
              checked={visible}
              onChange={setVisible}
              label="Show on the progress sheet"
              hint="Off by default, so internal notes stay internal."
            />
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={!valid}>
              Add to the day
            </Button>
          </div>
        </form>
      ) : null}
    </Card>
  );
}
