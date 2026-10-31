"use client";

import { useState } from "react";
import {
  ArrowRight,
  Percent,
  Plus,
  Send,
  Trash2,
  Trophy,
} from "lucide-react";
import ClientForm from "@/components/agency/ClientForm";
import Modal from "@/components/agency/Modal";
import PageHeader from "@/components/agency/PageHeader";
import StatCard from "@/components/agency/StatCard";
import {
  Button,
  Card,
  EmptyState,
  Field,
  Input,
  Pill,
  SectionHeading,
  Select,
  TextArea,
  ViewToggle,
} from "@/components/agency/primitives";
import { PROPOSAL_STATUS, SERVICE_LABELS } from "@/lib/agency/constants";
import { dateLabel, isoDay, money, periodOf } from "@/lib/agency/format";
import { proposalStats } from "@/lib/agency/selectors";
import { actions, useAgencyData, useHydrated } from "@/lib/agency/store";
import type { Proposal, ProposalStatus } from "@/lib/agency/types";

type Filter = "all" | ProposalStatus;

export default function ProposalsPage() {
  const data = useAgencyData();
  const hydrated = useHydrated();
  const [adding, setAdding] = useState(false);
  const [converting, setConverting] = useState<Proposal | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  const stats = proposalStats(data, periodOf());

  const proposals = data.proposals
    .filter((p) => (filter === "all" ? true : p.status === filter))
    .sort((a, b) => b.sentOn.localeCompare(a.sentOn));

  return (
    <>
      <PageHeader
        title="Proposals"
        subtitle="Who you pitched, and who said yes. Convert a win into a client in one step."
        chips={[
          { label: "Sent this month", value: String(stats.sentThisMonth) },
          { label: "Awaiting", value: String(stats.outstanding) },
          {
            label: "Conversion",
            value: stats.conversionRate === null ? "—" : `${stats.conversionRate}%`,
          },
        ]}
        action={
          <Button variant="primary" icon={Plus} onClick={() => setAdding(true)}>
            Log a proposal
          </Button>
        }
      />

      {hydrated && data.proposals.length === 0 ? (
        <EmptyState
          icon={Send}
          title="No proposals logged"
          body="Record what you sent, to whom and for how much. When one is accepted, it becomes a client without retyping anything."
          action={
            <Button variant="primary" icon={Plus} onClick={() => setAdding(true)}>
              Log your first proposal
            </Button>
          }
        />
      ) : (
        <div className="space-y-7">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard
              label="In play"
              value={stats.pipelineValue}
              icon={Send}
              delta={null}
              hint={`${stats.outstanding} awaiting a reply`}
              accent
            />
            <StatCard
              label="Won"
              value={stats.wonValue}
              icon={Trophy}
              delta={null}
              hint={`${stats.accepted} accepted`}
            />
            <StatCard
              label="Conversion rate"
              value={stats.conversionRate ?? 0}
              kind="percent"
              icon={Percent}
              delta={null}
              hint={
                stats.conversionRate === null
                  ? "Nothing decided yet"
                  : "Of decided proposals"
              }
            />
          </div>

          <Card>
            <SectionHeading
              title="All proposals"
              action={
                <ViewToggle
                  value={filter}
                  onChange={setFilter}
                  options={[
                    { value: "all", label: "All" },
                    { value: "sent", label: "Sent" },
                    { value: "accepted", label: "Won" },
                    { value: "declined", label: "Lost" },
                  ]}
                />
              }
            />

            {proposals.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted">
                Nothing matches that filter.
              </p>
            ) : (
              <ul className="divide-y divide-line">
                {proposals.map((proposal) => {
                  const status = PROPOSAL_STATUS[proposal.status];
                  const converted = Boolean(proposal.convertedClientId);

                  return (
                    <li
                      key={proposal.id}
                      className="group space-y-3 py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-base font-bold text-mist">
                            {proposal.businessName}
                          </p>
                          <p className="font-label text-[11px] tracking-wide text-muted">
                            {proposal.service} · sent{" "}
                            {dateLabel(proposal.sentOn)}
                            {proposal.contact ? ` · ${proposal.contact}` : ""}
                          </p>
                        </div>
                        <p className="font-display text-sm font-bold text-mist">
                          {money(proposal.amount)}
                        </p>
                        <Pill tone={status.tone} dot>
                          {status.label}
                        </Pill>
                        <button
                          onClick={() => actions.removeProposal(proposal.id)}
                          aria-label="Remove proposal"
                          className="grid size-8 place-items-center rounded-full text-muted opacity-0 transition-all hover:bg-red-500/10 hover:text-red-300 focus-visible:opacity-100 group-hover:opacity-100"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {(
                          [
                            "sent",
                            "accepted",
                            "declined",
                            "no-response",
                          ] as ProposalStatus[]
                        ).map((s) => (
                          <button
                            key={s}
                            onClick={() =>
                              actions.updateProposal(proposal.id, { status: s })
                            }
                            className={`rounded-full border px-2.5 py-1 font-label text-[10px] uppercase tracking-[0.12em] transition-colors ${
                              proposal.status === s
                                ? "border-mist/30 bg-mist text-coal"
                                : "border-line text-muted hover:text-mist"
                            }`}
                          >
                            {PROPOSAL_STATUS[s].label}
                          </button>
                        ))}

                        {proposal.status === "accepted" && !converted ? (
                          <Button
                            size="sm"
                            variant="primary"
                            icon={ArrowRight}
                            onClick={() => setConverting(proposal)}
                            className="ml-auto"
                          >
                            Make them a client
                          </Button>
                        ) : converted ? (
                          <span className="ml-auto font-label text-[10px] uppercase tracking-[0.14em] text-lime">
                            Converted
                          </span>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        </div>
      )}

      <AddProposalModal open={adding} onClose={() => setAdding(false)} />

      {/* Convert — carries the name and figure across */}
      <Modal
        open={converting !== null}
        onClose={() => setConverting(null)}
        title={`Convert ${converting?.businessName ?? ""}`}
        description="Name and figure are carried over. Fill in the rest of the profile."
        wide
      >
        {converting ? (
          <ClientForm
            prefill={{
              businessName: converting.businessName,
              contactName: converting.contact,
              contactEmail: converting.contactEmail,
              projectFee: converting.amount,
            }}
            onSubmit={(input) => {
              const clientId = actions.addClient(input);
              actions.updateProposal(converting.id, {
                status: "accepted",
                convertedClientId: clientId,
              });
              setConverting(null);
            }}
            onCancel={() => setConverting(null)}
          />
        ) : null}
      </Modal>
    </>
  );
}

/* ── Log a proposal ────────────────────────────────────────────── */

function AddProposalModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [businessName, setBusinessName] = useState("");
  const [contact, setContact] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [service, setService] = useState<string>(SERVICE_LABELS.website);
  const [amount, setAmount] = useState("");
  const [sentOn, setSentOn] = useState(() => isoDay());
  const [notes, setNotes] = useState("");

  const value = Number(amount);
  const valid = businessName.trim() !== "" && amount.trim() !== "" && value > 0;

  const submit = () => {
    if (!valid) return;
    actions.addProposal({
      businessName: businessName.trim(),
      contact: contact.trim() || undefined,
      contactEmail: contactEmail.trim() || undefined,
      service,
      amount: value,
      sentOn,
      status: "sent",
      notes: notes.trim() || undefined,
    });
    setBusinessName("");
    setContact("");
    setContactEmail("");
    setAmount("");
    setNotes("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Log a proposal"
      description="What you sent, to whom, and for how much."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="space-y-4"
      >
        <Field label="Business name">
          <Input
            value={businessName}
            onChange={setBusinessName}
            placeholder="Clifton Plumbing"
            required
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Contact">
            <Input value={contact} onChange={setContact} placeholder="Sarah" />
          </Field>
          <Field label="Email">
            <Input
              type="email"
              value={contactEmail}
              onChange={setContactEmail}
              placeholder="sarah@example.co.uk"
            />
          </Field>
        </div>

        <Field label="Service proposed">
          <Select
            value={service}
            onChange={setService}
            options={[
              { value: SERVICE_LABELS.website, label: SERVICE_LABELS.website },
              { value: SERVICE_LABELS.retainer, label: SERVICE_LABELS.retainer },
              { value: SERVICE_LABELS.both, label: SERVICE_LABELS.both },
              { value: "Google Ads", label: "Google Ads" },
            ]}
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
              placeholder="2500"
            />
          </Field>
          <Field label="Date sent">
            <Input type="date" value={sentOn} onChange={setSentOn} />
          </Field>
        </div>

        <Field label="Notes">
          <TextArea value={notes} onChange={setNotes} rows={2} />
        </Field>

        <div className="flex justify-end gap-3 border-t border-line pt-5">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={!valid}>
            Log proposal
          </Button>
        </div>
      </form>
    </Modal>
  );
}
