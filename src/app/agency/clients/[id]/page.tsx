"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  Building2,
  CalendarCheck,
  ExternalLink,
  FileImage,
  Globe,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Trash2,
  User,
} from "lucide-react";
import ClientForm from "@/components/agency/ClientForm";
import Modal from "@/components/agency/Modal";
import PageHeader from "@/components/agency/PageHeader";
import PhaseStepper from "@/components/agency/PhaseStepper";
import ProgressRing from "@/components/agency/ProgressRing";
import {
  Button,
  Card,
  EmptyState,
  Label,
  Pill,
  SectionHeading,
} from "@/components/agency/primitives";
import {
  BASE,
  CLIENT_STATUS,
  REVENUE_KIND_LABELS,
  REVENUE_STATUS,
  SERVICE_LABELS,
  VARIANT_LABELS,
  workstream,
} from "@/lib/agency/constants";
import { dateLabel, money, periodLabel } from "@/lib/agency/format";
import {
  clientById,
  clientProgress,
  phasesOf,
  revenueOf,
} from "@/lib/agency/selectors";
import { actions, useAgencyData, useHydrated } from "@/lib/agency/store";

export default function ClientProfilePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const data = useAgencyData();
  const hydrated = useHydrated();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const client = clientById(data, params.id);

  if (!hydrated) {
    return <div className="h-64 animate-pulse rounded-3xl bg-ink-2" />;
  }

  if (!client) {
    return (
      <EmptyState
        icon={Building2}
        title="Client not found"
        body="This client no longer exists, or the link is out of date."
        action={
          <Link href={`${BASE}/clients`}>
            <Button variant="ghost" icon={ArrowLeft}>
              Back to clients
            </Button>
          </Link>
        }
      />
    );
  }

  const phases = phasesOf(data, client.id);
  const progress = clientProgress(data, client.id);
  const revenue = revenueOf(data, client.id);
  const log = data.retainerLog
    .filter((e) => e.clientId === client.id)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 8);
  const status = CLIENT_STATUS[client.status];

  const nap = [
    { icon: MapPin, label: "Address", value: client.address },
    { icon: Phone, label: "Phone", value: client.phone },
    { icon: Globe, label: "Website", value: client.website },
    { icon: User, label: "Contact", value: client.contactName },
    { icon: Mail, label: "Email", value: client.contactEmail },
  ].filter((row) => Boolean(row.value));

  return (
    <>
      <Link
        href={`${BASE}/clients`}
        className="mb-5 inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-lime"
      >
        <ArrowLeft className="size-3.5" />
        All clients
      </Link>

      <PageHeader
        title={client.businessName}
        subtitle={
          client.startDate
            ? `Client since ${dateLabel(client.startDate)}.`
            : undefined
        }
        chips={[
          { label: "Service", value: SERVICE_LABELS[client.serviceType] },
          ...(client.monthlyFee
            ? [{ label: "Monthly", value: money(client.monthlyFee) }]
            : []),
          ...(client.projectFee
            ? [{ label: "Project", value: money(client.projectFee) }]
            : []),
        ]}
        action={
          <div className="flex flex-wrap gap-2">
            <Link href={`${BASE}/progress/${client.id}`}>
              <Button variant="primary" icon={FileImage}>
                Progress sheet
              </Button>
            </Link>
            <Button variant="ghost" icon={Pencil} onClick={() => setEditing(true)}>
              Edit
            </Button>
          </div>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        <Pill tone={status.tone} dot>
          {status.label}
        </Pill>
        {client.websiteVariant ? (
          <Pill>{VARIANT_LABELS[client.websiteVariant]}</Pill>
        ) : null}
        {client.hasAds ? <Pill tone="teal">Google Ads</Pill> : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* ── Left column ──────────────────────────────────────── */}
        <div className="space-y-6 lg:col-span-2">
          {/* Phases */}
          <Card>
            <SectionHeading
              title="Project phases"
              hint={
                phases.length > 0
                  ? "Tap a phase to move it on. Progress is worked out from these."
                  : undefined
              }
              action={
                phases.length > 0 ? (
                  <ProgressRing
                    percent={progress.percent}
                    size={64}
                    stroke={6}
                    sublabel={`${progress.done}/${progress.total}`}
                  />
                ) : null
              }
            />
            {phases.length === 0 ? (
              <p className="text-sm text-muted">
                This is a retainer-only client, so there are no build phases.
                Their work is recorded in the retainer log.
              </p>
            ) : (
              <PhaseStepper
                phases={phases}
                onCycle={(phaseId, next) =>
                  actions.setPhaseStatus(phaseId, next)
                }
              />
            )}
          </Card>

          {/* Revenue history */}
          <Card>
            <SectionHeading
              title="Revenue history"
              hint="Agency money only. Nothing here touches your personal ledger."
            />
            {revenue.length === 0 ? (
              <p className="text-sm text-muted">
                No payments recorded for this client yet.
              </p>
            ) : (
              <ul className="divide-y divide-line">
                {revenue.map((entry) => {
                  const tone = REVENUE_STATUS[entry.status];
                  return (
                    <li
                      key={entry.id}
                      className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-mist">
                          {periodLabel(entry.period)}
                        </p>
                        <p className="font-label text-[11px] tracking-wide text-muted">
                          {REVENUE_KIND_LABELS[entry.kind]}
                          {entry.note ? ` · ${entry.note}` : ""}
                        </p>
                      </div>
                      <Pill tone={tone.tone}>{tone.label}</Pill>
                      <p className="font-display text-sm font-bold text-mist">
                        {money(entry.amount)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          {/* Recent retainer work */}
          <Card>
            <SectionHeading
              title="Recent retainer work"
              action={
                <Link href={`${BASE}/retainer`}>
                  <Button size="sm" variant="ghost" icon={CalendarCheck}>
                    Open log
                  </Button>
                </Link>
              }
            />
            {log.length === 0 ? (
              <p className="text-sm text-muted">
                Nothing logged yet. Silence is fine — an empty log just means
                nothing happened.
              </p>
            ) : (
              <ul className="space-y-3">
                {log.map((entry) => (
                  <li key={entry.id} className="flex gap-3">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-lime" />
                    <div className="min-w-0">
                      <p className="text-sm leading-snug text-mist">
                        {entry.note}
                      </p>
                      <p className="font-label mt-0.5 text-[11px] tracking-wide text-muted">
                        {dateLabel(entry.date)} ·{" "}
                        {workstream(entry.workstream).short}
                        {entry.clientVisible ? " · shown to client" : ""}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        {/* ── Right column ─────────────────────────────────────── */}
        <div className="space-y-6">
          <Card>
            <SectionHeading title="Business details" />
            {nap.length === 0 ? (
              <p className="text-sm text-muted">
                No NAP details added yet. Edit the profile to add them.
              </p>
            ) : (
              <ul className="space-y-3.5">
                {nap.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex gap-3">
                    <Icon className="mt-0.5 size-4 shrink-0 text-muted" />
                    <div className="min-w-0">
                      <Label>{label}</Label>
                      <p className="break-words text-sm text-mist">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {client.website ? (
              <a
                href={
                  client.website.startsWith("http")
                    ? client.website
                    : `https://${client.website}`
                }
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-lime"
              >
                Visit site
                <ExternalLink className="size-3.5" />
              </a>
            ) : null}
          </Card>

          {client.notes ? (
            <Card>
              <SectionHeading title="Internal notes" />
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted">
                {client.notes}
              </p>
              <p className="font-label mt-4 text-[11px] tracking-wide text-muted/70">
                Never appears on the progress sheet.
              </p>
            </Card>
          ) : null}

          <Card>
            <SectionHeading title="Danger zone" />
            <p className="mb-4 text-sm text-muted">
              Removing a client also removes their phases, retainer log and
              revenue history. This cannot be undone.
            </p>
            <Button
              variant="danger"
              icon={Trash2}
              onClick={() => setConfirmDelete(true)}
            >
              Remove client
            </Button>
          </Card>
        </div>
      </div>

      <Modal
        open={editing}
        onClose={() => setEditing(false)}
        title="Edit client"
        wide
      >
        <ClientForm
          client={client}
          onSubmit={(input) => {
            actions.updateClient(client.id, input);
            setEditing(false);
          }}
          onCancel={() => setEditing(false)}
        />
      </Modal>

      <Modal
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title={`Remove ${client.businessName}?`}
        description="Their phases, retainer log and revenue history go with them."
      >
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
            Keep client
          </Button>
          <Button
            variant="danger"
            icon={Trash2}
            onClick={() => {
              actions.removeClient(client.id);
              router.push(`${BASE}/clients`);
            }}
          >
            Remove permanently
          </Button>
        </div>
      </Modal>
    </>
  );
}
