"use client";

import { useRef, useState } from "react";
import {
  AlertTriangle,
  Database,
  Download,
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import Modal from "@/components/agency/Modal";
import PageHeader from "@/components/agency/PageHeader";
import {
  Button,
  Card,
  Field,
  Input,
  Label,
  Pill,
  SectionHeading,
  ViewToggle,
} from "@/components/agency/primitives";
import { isoDay } from "@/lib/agency/format";
import { sampleData } from "@/lib/agency/sample";
import { actions, useAgencyData } from "@/lib/agency/store";
import type { AgencyData, Direction } from "@/lib/agency/types";

export default function SettingsPage() {
  const data = useAgencyData();
  const fileInput = useRef<HTMLInputElement>(null);
  const [newCategory, setNewCategory] = useState("");
  const [direction, setDirection] = useState<Direction>("out");
  const [confirmReset, setConfirmReset] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const income = data.personalCategories.filter((c) => c.direction === "in");
  const outgoings = data.personalCategories.filter((c) => c.direction === "out");

  const recordCount =
    data.clients.length +
    data.revenue.length +
    data.personal.length +
    data.retainerLog.length +
    data.proposals.length;

  function exportJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `shan-agency-backup-${isoDay()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function importJson(file: File) {
    try {
      const parsed = JSON.parse(await file.text()) as AgencyData;
      if (!Array.isArray(parsed.clients)) {
        setNotice("That file is not an agency backup.");
        return;
      }
      actions.replaceAll(parsed);
      setNotice("Backup restored.");
    } catch {
      setNotice("Could not read that file.");
    }
  }

  const addCategory = () => {
    const name = newCategory.trim();
    if (!name) return;
    actions.addPersonalCategory(name, direction);
    setNewCategory("");
  };

  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Categories, backups and the reset switch."
        chips={[{ label: "Records", value: String(recordCount) }]}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* ── Personal categories ──────────────────────────────── */}
        <Card>
          <SectionHeading
            title="Personal categories"
            hint="Used only by the personal ledger, never by agency revenue."
          />

          <div className="space-y-5">
            <div>
              <Label className="mb-2 block">Income</Label>
              <div className="flex flex-wrap gap-2">
                {income.map((c) => (
                  <CategoryChip key={c.id} id={c.id} name={c.name} tone="lime" />
                ))}
                {income.length === 0 ? (
                  <p className="text-sm text-muted">None.</p>
                ) : null}
              </div>
            </div>

            <div>
              <Label className="mb-2 block">Outgoings</Label>
              <div className="flex flex-wrap gap-2">
                {outgoings.map((c) => (
                  <CategoryChip key={c.id} id={c.id} name={c.name} tone="red" />
                ))}
                {outgoings.length === 0 ? (
                  <p className="text-sm text-muted">None.</p>
                ) : null}
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              addCategory();
            }}
            className="mt-6 space-y-4 border-t border-line pt-5"
          >
            <Field label="Add a category">
              <Input
                value={newCategory}
                onChange={setNewCategory}
                placeholder="Equipment"
              />
            </Field>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ViewToggle
                value={direction}
                onChange={setDirection}
                options={[
                  { value: "in", label: "Income" },
                  { value: "out", label: "Outgoing" },
                ]}
              />
              <Button
                type="submit"
                variant="primary"
                icon={Plus}
                disabled={!newCategory.trim()}
              >
                Add
              </Button>
            </div>
          </form>
        </Card>

        {/* ── Data ─────────────────────────────────────────────── */}
        <div className="space-y-6">
          <Card>
            <SectionHeading
              title="Backups"
              hint="Everything in one JSON file."
            />
            <div className="flex flex-wrap gap-3">
              <Button variant="ghost" icon={Download} onClick={exportJson}>
                Export
              </Button>
              <Button
                variant="ghost"
                icon={Upload}
                onClick={() => fileInput.current?.click()}
              >
                Import
              </Button>
              <input
                ref={fileInput}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void importJson(file);
                  e.target.value = "";
                }}
              />
            </div>
            {notice ? (
              <p className="mt-4 text-sm text-lime">{notice}</p>
            ) : null}
          </Card>

          {/* Where the data actually is, stated plainly */}
          <Card className="border-amber-400/25 bg-amber-400/[0.05]">
            <div className="flex gap-3">
              <Database className="mt-0.5 size-4 shrink-0 text-amber-300" />
              <div>
                <h3 className="font-display text-base font-bold text-mist">
                  This data lives in your browser
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  The dashboard is at the design stage, so records are kept in
                  this browser only — not on a server, and not shared between
                  devices. Clearing site data wipes them. Export a backup before
                  you rely on anything here.
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <SectionHeading
              title="Sample data"
              hint="For judging the design, not for keeping."
            />
            <p className="mb-4 text-sm leading-relaxed text-muted">
              Loads four invented clients with phases, revenue, a retainer log
              and proposals, so you can see every screen populated. It replaces
              whatever is currently stored, so export first if you have real
              records.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="subtle"
                icon={Sparkles}
                onClick={() => {
                  actions.replaceAll(sampleData());
                  setNotice("Sample data loaded.");
                }}
              >
                Load sample data
              </Button>
            </div>
          </Card>

          <Card>
            <SectionHeading title="Reset" />
            <p className="mb-4 text-sm leading-relaxed text-muted">
              Empties every record and returns the dashboard to day one.
            </p>
            <Button
              variant="danger"
              icon={AlertTriangle}
              onClick={() => setConfirmReset(true)}
            >
              Erase everything
            </Button>
          </Card>
        </div>
      </div>

      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Erase everything?"
        description={`${recordCount} records will be deleted. This cannot be undone.`}
      >
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setConfirmReset(false)}>
            Keep my data
          </Button>
          <Button
            variant="danger"
            icon={Trash2}
            onClick={() => {
              actions.reset();
              setConfirmReset(false);
              setNotice("Everything erased.");
            }}
          >
            Erase everything
          </Button>
        </div>
      </Modal>
    </>
  );
}

function CategoryChip({
  id,
  name,
  tone,
}: {
  id: string;
  name: string;
  tone: "lime" | "red";
}) {
  return (
    <span className="group inline-flex items-center gap-1.5">
      <Pill tone={tone}>{name}</Pill>
      <button
        onClick={() => actions.removePersonalCategory(id)}
        aria-label={`Remove ${name}`}
        className="grid size-6 place-items-center rounded-full text-muted opacity-0 transition-all hover:bg-red-500/10 hover:text-red-300 focus-visible:opacity-100 group-hover:opacity-100"
      >
        <Trash2 className="size-3" />
      </button>
    </span>
  );
}
