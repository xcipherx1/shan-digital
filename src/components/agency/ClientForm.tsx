"use client";

import { useState } from "react";
import { Info } from "lucide-react";
import {
  Button,
  Field,
  Input,
  Label,
  Select,
  TextArea,
  Toggle,
} from "./primitives";
import { SERVICE_LABELS, VARIANT_LABELS } from "@/lib/agency/constants";
import { isoDay } from "@/lib/agency/format";
import type { NewClientInput } from "@/lib/agency/store";
import type {
  Client,
  ClientStatus,
  ServiceType,
  WebsiteVariant,
} from "@/lib/agency/types";

/**
 * The Universal Client Profile — one template, every client.
 *
 * Business facts only. No credentials field exists anywhere in this app, by
 * instruction and because holding client logins is a liability.
 */
type FormState = {
  businessName: string;
  address: string;
  phone: string;
  website: string;
  contactName: string;
  contactEmail: string;
  serviceType: ServiceType;
  websiteVariant: WebsiteVariant;
  hasAds: boolean;
  monthlyFee: string;
  projectFee: string;
  paidUpfront: string;
  status: ClientStatus;
  startDate: string;
  notes: string;
};

/**
 * `client` means we are editing an existing record; `prefill` seeds a new one,
 * which is how an accepted proposal carries its name and figure across.
 */
function initialState(
  client?: Client,
  prefill?: Partial<Client>,
): FormState {
  const base = client ?? prefill;

  return {
    businessName: base?.businessName ?? "",
    address: base?.address ?? "",
    phone: base?.phone ?? "",
    website: base?.website ?? "",
    contactName: base?.contactName ?? "",
    contactEmail: base?.contactEmail ?? "",
    serviceType: base?.serviceType ?? "website",
    websiteVariant: base?.websiteVariant ?? "new",
    hasAds: base?.hasAds ?? false,
    monthlyFee: base?.monthlyFee ? String(base.monthlyFee) : "",
    projectFee: base?.projectFee ? String(base.projectFee) : "",
    paidUpfront: "",
    status: base?.status ?? "active",
    startDate: base?.startDate ?? isoDay(),
    notes: base?.notes ?? "",
  };
}

function toNumber(value: string): number | undefined {
  const n = Number(value);
  return value.trim() === "" || Number.isNaN(n) || n <= 0 ? undefined : n;
}

export default function ClientForm({
  client,
  prefill,
  onSubmit,
  onCancel,
}: {
  /** Present when editing. The upfront-payment field is hidden in that case. */
  client?: Client;
  /** Seeds a new client, e.g. from an accepted proposal. */
  prefill?: Partial<Client>;
  onSubmit: (input: NewClientInput) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<FormState>(() =>
    initialState(client, prefill),
  );
  const editing = Boolean(client);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const needsRetainer =
    form.serviceType === "retainer" || form.serviceType === "both";
  const needsWebsite =
    form.serviceType === "website" || form.serviceType === "both";

  const submit = () => {
    if (!form.businessName.trim()) return;

    onSubmit({
      businessName: form.businessName.trim(),
      address: form.address.trim() || undefined,
      phone: form.phone.trim() || undefined,
      website: form.website.trim() || undefined,
      contactName: form.contactName.trim() || undefined,
      contactEmail: form.contactEmail.trim() || undefined,
      serviceType: form.serviceType,
      websiteVariant: needsWebsite ? form.websiteVariant : undefined,
      hasAds: form.hasAds,
      monthlyFee: needsRetainer ? toNumber(form.monthlyFee) : undefined,
      projectFee: needsWebsite ? toNumber(form.projectFee) : undefined,
      status: form.status,
      startDate: form.startDate || undefined,
      notes: form.notes.trim() || undefined,
      paidUpfront: editing ? undefined : toNumber(form.paidUpfront),
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="space-y-6"
    >
      {/* NAP — the local-SEO essentials */}
      <section className="space-y-4">
        <Label>Business</Label>
        <Field label="Business name">
          <Input
            value={form.businessName}
            onChange={(v) => set("businessName", v)}
            placeholder="Bristol Roofing Co."
            required
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Phone">
            <Input
              value={form.phone}
              onChange={(v) => set("phone", v)}
              placeholder="0117 123 4567"
            />
          </Field>
          <Field label="Website">
            <Input
              value={form.website}
              onChange={(v) => set("website", v)}
              placeholder="example.co.uk"
            />
          </Field>
        </div>
        <Field label="Address" hint="Used for the Google Business Profile.">
          <Input
            value={form.address}
            onChange={(v) => set("address", v)}
            placeholder="12 Park Street, Bristol BS1 5JA"
          />
        </Field>
      </section>

      <section className="space-y-4 border-t border-line pt-6">
        <Label>Primary contact</Label>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name">
            <Input
              value={form.contactName}
              onChange={(v) => set("contactName", v)}
              placeholder="Dave Mitchell"
            />
          </Field>
          <Field label="Email">
            <Input
              type="email"
              value={form.contactEmail}
              onChange={(v) => set("contactEmail", v)}
              placeholder="dave@example.co.uk"
            />
          </Field>
        </div>
      </section>

      {/* Service bundle */}
      <section className="space-y-4 border-t border-line pt-6">
        <Label>Service</Label>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="What they opted for">
            <Select
              value={form.serviceType}
              onChange={(v) => set("serviceType", v)}
              options={[
                { value: "website", label: SERVICE_LABELS.website },
                { value: "retainer", label: SERVICE_LABELS.retainer },
                { value: "both", label: SERVICE_LABELS.both },
              ]}
            />
          </Field>

          {needsWebsite ? (
            <Field
              label="Website type"
              hint="A revamp skips phase 0, since there is no domain to buy."
            >
              <Select
                value={form.websiteVariant}
                onChange={(v) => set("websiteVariant", v)}
                options={[
                  { value: "new", label: VARIANT_LABELS.new },
                  { value: "revamp", label: VARIANT_LABELS.revamp },
                ]}
              />
            </Field>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {needsRetainer ? (
            <Field
              label="Monthly retainer (£)"
              hint="Typed once. Each month you only confirm whether it landed."
            >
              <Input
                type="number"
                min={0}
                step="1"
                value={form.monthlyFee}
                onChange={(v) => set("monthlyFee", v)}
                placeholder="450"
              />
            </Field>
          ) : null}

          {needsWebsite ? (
            <Field label="Project figure (£)" hint="The agreed build total.">
              <Input
                type="number"
                min={0}
                step="1"
                value={form.projectFee}
                onChange={(v) => set("projectFee", v)}
                placeholder="2500"
              />
            </Field>
          ) : null}
        </div>

        <div className="rounded-2xl border border-line bg-ink/60 p-4">
          <Toggle
            checked={form.hasAds}
            onChange={(v) => set("hasAds", v)}
            label="Google Ads"
            hint="Some opt in, some do not. No spend tracking here."
          />
        </div>
      </section>

      {/* The one automatic connection in the app */}
      {!editing ? (
        <section className="space-y-4 border-t border-line pt-6">
          <Label>Payment</Label>
          <Field label="Already paid (£)" hint="Leave blank if nothing has been received yet.">
            <Input
              type="number"
              min={0}
              step="1"
              value={form.paidUpfront}
              onChange={(v) => set("paidUpfront", v)}
              placeholder="0"
            />
          </Field>
          <p className="flex gap-2.5 rounded-2xl border border-lime/20 bg-lime/[0.06] p-3.5 text-xs leading-relaxed text-muted">
            <Info className="mt-0.5 size-4 shrink-0 text-lime" />
            <span>
              This is the only figure in the app that moves on its own. It is
              recorded as <strong className="text-mist">agency revenue</strong>{" "}
              for this month and never touches your personal ledger.
            </span>
          </p>
        </section>
      ) : null}

      <section className="space-y-4 border-t border-line pt-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Status">
            <Select
              value={form.status}
              onChange={(v) => set("status", v)}
              options={[
                { value: "active", label: "Active" },
                { value: "paused", label: "Paused" },
                { value: "finished", label: "Finished" },
              ]}
            />
          </Field>
          <Field label="Start date">
            <Input
              type="date"
              value={form.startDate}
              onChange={(v) => set("startDate", v)}
            />
          </Field>
        </div>
        <Field label="Internal notes" hint="Never shown on the client's progress sheet.">
          <TextArea
            value={form.notes}
            onChange={(v) => set("notes", v)}
            placeholder="Anything worth remembering."
          />
        </Field>
      </section>

      <div className="flex justify-end gap-3 border-t border-line pt-5">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={!form.businessName.trim()}
        >
          {editing ? "Save changes" : "Add client"}
        </Button>
      </div>
    </form>
  );
}
