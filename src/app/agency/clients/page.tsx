"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Building2, ChevronRight, Plus, Search } from "lucide-react";
import ClientForm from "@/components/agency/ClientForm";
import Modal from "@/components/agency/Modal";
import PageHeader from "@/components/agency/PageHeader";
import ProgressRing from "@/components/agency/ProgressRing";
import {
  Button,
  EmptyState,
  Label,
  Pill,
  ViewToggle,
} from "@/components/agency/primitives";
import {
  BASE,
  CLIENT_STATUS,
  SERVICE_LABELS,
  VARIANT_LABELS,
} from "@/lib/agency/constants";
import { money } from "@/lib/agency/format";
import { clientProgress, isRetainerClient } from "@/lib/agency/selectors";
import { actions, useAgencyData, useHydrated } from "@/lib/agency/store";
import type { ClientStatus } from "@/lib/agency/types";

type Filter = "all" | ClientStatus;

export default function ClientsPage() {
  const data = useAgencyData();
  const hydrated = useHydrated();
  const [adding, setAdding] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const clients = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return data.clients
      .filter((c) => (filter === "all" ? true : c.status === filter))
      .filter((c) =>
        needle === ""
          ? true
          : c.businessName.toLowerCase().includes(needle) ||
            (c.contactName ?? "").toLowerCase().includes(needle) ||
            (c.address ?? "").toLowerCase().includes(needle),
      )
      .sort((a, b) => a.businessName.localeCompare(b.businessName));
  }, [data.clients, filter, query]);

  const retainers = data.clients.filter(isRetainerClient).length;
  const active = data.clients.filter((c) => c.status === "active").length;

  return (
    <>
      <PageHeader
        title="Clients"
        subtitle="One profile template for everyone. Business facts only — no credentials are stored anywhere in this dashboard."
        chips={[
          { label: "Total", value: String(data.clients.length) },
          { label: "Active", value: String(active) },
          { label: "On retainer", value: String(retainers) },
        ]}
        action={
          <Button variant="primary" icon={Plus} onClick={() => setAdding(true)}>
            Add client
          </Button>
        }
      />

      {hydrated && data.clients.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No clients yet"
          body="Add the first one and its phases, revenue and retainer log all hang off it. A website build gets phases 0 to 5; a revamp starts at Research."
          action={
            <Button variant="primary" icon={Plus} onClick={() => setAdding(true)}>
              Add your first client
            </Button>
          }
        />
      ) : (
        <>
          {/* Filters */}
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, contact or address"
                className="w-full rounded-full border border-line bg-ink py-2.5 pl-10 pr-4 text-sm text-mist placeholder:text-muted/60 focus:border-lime/50 focus:outline-none"
              />
            </div>
            <ViewToggle
              value={filter}
              onChange={setFilter}
              options={[
                { value: "all", label: "All" },
                { value: "active", label: "Active" },
                { value: "paused", label: "Paused" },
                { value: "finished", label: "Done" },
              ]}
            />
          </div>

          {clients.length === 0 ? (
            <EmptyState
              icon={Search}
              title="Nothing matches"
              body="No client matches that search or filter. Clear it to see everyone again."
              action={
                <Button
                  variant="ghost"
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                  }}
                >
                  Clear filters
                </Button>
              }
            />
          ) : (
            <ul className="space-y-3">
              {clients.map((client) => {
                const progress = clientProgress(data, client.id);
                const status = CLIENT_STATUS[client.status];
                const hasPhases = progress.total > 0;

                return (
                  <li key={client.id}>
                    <Link
                      href={`${BASE}/clients/${client.id}`}
                      className="group flex flex-wrap items-center gap-4 rounded-3xl border border-line bg-ink-2/60 p-4 transition-colors hover:border-lime/30 sm:p-5"
                    >
                      {hasPhases ? (
                        <ProgressRing
                          percent={progress.percent}
                          size={54}
                          stroke={5}
                          sublabel={`${progress.done}/${progress.total}`}
                        />
                      ) : (
                        <span className="grid size-[54px] shrink-0 place-items-center rounded-2xl bg-white/5">
                          <Building2 className="size-5 text-muted" />
                        </span>
                      )}

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-base font-bold text-mist">
                          {client.businessName}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-muted">
                          {SERVICE_LABELS[client.serviceType]}
                          {client.websiteVariant
                            ? ` · ${VARIANT_LABELS[client.websiteVariant]}`
                            : ""}
                          {client.address ? ` · ${client.address}` : ""}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          {client.monthlyFee ? (
                            <>
                              <p className="font-display text-sm font-bold text-mist">
                                {money(client.monthlyFee)}
                              </p>
                              <Label>per month</Label>
                            </>
                          ) : client.projectFee ? (
                            <>
                              <p className="font-display text-sm font-bold text-mist">
                                {money(client.projectFee)}
                              </p>
                              <Label>project</Label>
                            </>
                          ) : (
                            <Label>No figure set</Label>
                          )}
                        </div>

                        <div className="flex flex-col items-end gap-1.5">
                          <Pill tone={status.tone} dot>
                            {status.label}
                          </Pill>
                          {client.hasAds ? <Pill tone="teal">Ads</Pill> : null}
                        </div>

                        <ChevronRight className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-lime" />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}

      <Modal
        open={adding}
        onClose={() => setAdding(false)}
        title="Add a client"
        description="The Universal Client Profile. Only the business name is required."
        wide
      >
        <ClientForm
          onSubmit={(input) => {
            actions.addClient(input);
            setAdding(false);
          }}
          onCancel={() => setAdding(false)}
        />
      </Modal>
    </>
  );
}
