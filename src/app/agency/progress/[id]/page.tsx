"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  Building2,
  ChevronLeft,
  ChevronRight,
  Download,
} from "lucide-react";
import Logo from "@/components/brand/Logo";
import PhaseStepper from "@/components/agency/PhaseStepper";
import ProgressRing from "@/components/agency/ProgressRing";
import { Button, EmptyState, Label } from "@/components/agency/primitives";
import { site } from "@/config/site";
import {
  BASE,
  SERVICE_LABELS,
  VARIANT_LABELS,
  WORKSTREAMS,
} from "@/lib/agency/constants";
import { dateLabel, isoDay, periodLabel, periodOf, shiftPeriod } from "@/lib/agency/format";
import {
  clientById,
  clientProgress,
  clientVisibleWork,
  currentPhase,
  phasesOf,
} from "@/lib/agency/selectors";
import { useAgencyData, useHydrated } from "@/lib/agency/store";

/**
 * The client progress sheet.
 *
 * Built to be screenshotted and sent: fixed comfortable width, brand header,
 * date stamp, and a PNG export. What is deliberately absent matters as much as
 * what is here — no figures, no internal notes, no other clients, and only
 * retainer entries explicitly marked client-visible.
 */
export default function ProgressSheetPage() {
  const params = useParams<{ id: string }>();
  const data = useAgencyData();
  const hydrated = useHydrated();
  const sheetRef = useRef<HTMLDivElement>(null);
  const [period, setPeriod] = useState(() => periodOf());
  const [busy, setBusy] = useState(false);

  const client = clientById(data, params.id);

  if (!hydrated) {
    return <div className="h-96 animate-pulse rounded-3xl bg-ink-2" />;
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
  const phase = currentPhase(data, client.id);
  const visible = clientVisibleWork(data, client.id, period);

  const grouped = WORKSTREAMS.map((w) => ({
    ...w,
    items: visible.filter((e) => e.workstream === w.id),
  })).filter((g) => g.items.length > 0);

  const slug = client.businessName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  async function download() {
    const node = sheetRef.current;
    if (!node) return;

    setBusy(true);
    try {
      // Imported on demand so html-to-image stays out of the main bundle.
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(node, {
        pixelRatio: 2,
        backgroundColor: "#f4f1ea",
        cacheBust: true,
      });

      const link = document.createElement("a");
      link.download = `${slug}-progress-${period}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {/* ── Controls — not part of the screenshot ──────────────── */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          href={`${BASE}/clients/${client.id}`}
          className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-lime"
        >
          <ArrowLeft className="size-3.5" />
          Back to profile
        </Link>

        <div className="flex flex-wrap items-center gap-3">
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

          <Button
            variant="primary"
            icon={Download}
            onClick={download}
            disabled={busy}
          >
            {busy ? "Preparing…" : "Download PNG"}
          </Button>
        </div>
      </div>

      <p className="mb-4 text-sm text-muted">
        This is exactly what the client sees. No figures, no internal notes —
        only retainer work you marked as shown to the client.
      </p>

      {/* ── The sheet ──────────────────────────────────────────── */}
      <div className="-mx-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0">
        <div
          ref={sheetRef}
          className="w-[820px] bg-cream text-coal"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          <div className="px-12 py-11">
            {/* Brand header */}
            <header className="flex items-start justify-between gap-8 border-b border-coal/12 pb-7">
              <Logo variant="lockup" size={40} tone="onLight" />
              <div className="text-right">
                <p className="font-label text-[10px] uppercase tracking-[0.2em] text-coal/50">
                  Progress report
                </p>
                <p className="font-display mt-1 text-sm font-bold text-coal">
                  {periodLabel(period)}
                </p>
                <p className="mt-0.5 text-[11px] text-coal/50">
                  Issued {dateLabel(isoDay())}
                </p>
              </div>
            </header>

            {/* Client */}
            <div className="flex items-start justify-between gap-8 pt-8">
              <div className="min-w-0 flex-1">
                <p className="font-label text-[10px] uppercase tracking-[0.2em] text-coal/50">
                  Prepared for
                </p>
                <h1 className="font-display mt-2 text-[2.1rem] font-extrabold leading-[1.1] tracking-tight text-coal">
                  {client.businessName}
                </h1>
                <p className="mt-2 text-sm text-coal/60">
                  {SERVICE_LABELS[client.serviceType]}
                  {client.websiteVariant
                    ? ` · ${VARIANT_LABELS[client.websiteVariant]}`
                    : ""}
                  {client.hasAds ? " · Google Ads" : ""}
                </p>
              </div>

              {phases.length > 0 ? (
                <div className="shrink-0 text-center">
                  <ProgressRing
                    percent={progress.percent}
                    size={124}
                    stroke={10}
                    tone="ink"
                  />
                  <p className="font-label mt-2 text-[10px] uppercase tracking-[0.16em] text-coal/55">
                    {progress.done} of {progress.total} phases
                  </p>
                </div>
              ) : null}
            </div>

            {/* Website phases */}
            {phases.length > 0 ? (
              <section className="mt-10">
                <h2 className="font-display mb-1 text-lg font-bold text-coal">
                  Website build
                </h2>
                <p className="mb-6 text-sm text-coal/55">
                  {phase
                    ? `Currently working on: ${phase.name}.`
                    : "Every phase is complete."}
                </p>
                <PhaseStepper phases={phases} tone="light" />
              </section>
            ) : null}

            {/* Retainer work */}
            <section
              className={phases.length > 0 ? "mt-11 border-t border-coal/12 pt-9" : "mt-10"}
            >
              <h2 className="font-display mb-1 text-lg font-bold text-coal">
                Work this month
              </h2>
              <p className="mb-6 text-sm text-coal/55">
                {periodLabel(period)} · site management, content and off-page
                foundations.
              </p>

              {grouped.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-coal/20 px-5 py-7 text-center text-sm text-coal/45">
                  No work has been published for {periodLabel(period)} yet.
                </p>
              ) : (
                <div className="space-y-7">
                  {grouped.map((group) => (
                    <div key={group.id}>
                      <div className="mb-3 flex items-baseline gap-3">
                        <span className="font-display grid size-6 shrink-0 place-items-center rounded-full bg-coal text-[11px] font-bold text-cream">
                          {group.id}
                        </span>
                        <h3 className="font-display text-base font-bold text-coal">
                          {group.name}
                        </h3>
                      </div>
                      <ul className="ml-9 space-y-2">
                        {group.items.map((item) => (
                          <li key={item.id} className="flex gap-3 text-sm">
                            <span className="mt-[0.4rem] size-1.5 shrink-0 rounded-full bg-coal/35" />
                            <span className="flex-1 leading-relaxed text-coal/80">
                              {item.note}
                            </span>
                            <span className="shrink-0 text-[11px] text-coal/40">
                              {dateLabel(item.date)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Footer */}
            <footer className="mt-11 flex items-end justify-between gap-6 border-t border-coal/12 pt-6">
              <div>
                <p className="font-display text-sm font-bold text-coal">
                  {site.name}
                </p>
                <p className="mt-0.5 text-[11px] text-coal/50">
                  {site.phone} · {site.email}
                </p>
              </div>
              <p className="font-label text-[10px] uppercase tracking-[0.18em] text-coal/40">
                {site.url.replace(/^https?:\/\//, "")}
              </p>
            </footer>
          </div>
        </div>
      </div>

      <div className="mt-2">
        <Label>
          The sheet is a fixed 820px wide so every screenshot comes out the same
          size.
        </Label>
      </div>
    </>
  );
}
