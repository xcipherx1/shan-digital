"use client";

import { Check } from "lucide-react";
import type { Phase, PhaseStatus } from "@/lib/agency/types";
import { dateLabel } from "@/lib/agency/format";

/**
 * The website bundle's phase list.
 *
 * `tone="light"` is the variant used on the client progress sheet, which sits
 * on a cream surface so it reads well as a screenshot.
 *
 * Clicking a phase cycles it todo → active → done → todo. Progress percentage
 * is derived from this list, so there is nothing else to keep in step.
 */
const NEXT: Record<PhaseStatus, PhaseStatus> = {
  todo: "active",
  active: "done",
  done: "todo",
};

export default function PhaseStepper({
  phases,
  onCycle,
  tone = "dark",
}: {
  phases: Phase[];
  onCycle?: (phaseId: string, status: PhaseStatus) => void;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  const interactive = Boolean(onCycle);

  return (
    <ol className="relative">
      {phases.map((phase, i) => {
        const done = phase.status === "done";
        const active = phase.status === "active";
        const last = i === phases.length - 1;

        const circle = done
          ? light
            ? "border-coal bg-coal text-cream"
            : "border-lime bg-lime text-coal"
          : active
            ? light
              ? "border-coal text-coal"
              : "border-teal text-teal"
            : light
              ? "border-coal/20 text-coal/40"
              : "border-line text-muted";

        const title = done || active
          ? light
            ? "text-coal"
            : "text-mist"
          : light
            ? "text-coal/50"
            : "text-muted";

        const Row = interactive ? "button" : "div";

        return (
          <li key={phase.id} className="relative flex gap-4 pb-5 last:pb-0">
            {/* Connector */}
            {!last ? (
              <span
                aria-hidden
                className={`absolute left-[1.0625rem] top-9 h-[calc(100%-1.5rem)] w-px ${
                  done
                    ? light
                      ? "bg-coal/30"
                      : "bg-lime/30"
                    : light
                      ? "bg-coal/12"
                      : "bg-line"
                }`}
              />
            ) : null}

            <Row
              {...(interactive
                ? {
                    type: "button" as const,
                    onClick: () => onCycle?.(phase.id, NEXT[phase.status]),
                    "aria-label": `${phase.name} — ${phase.status}. Click to advance.`,
                  }
                : {})}
              className={`flex flex-1 items-start gap-4 text-left ${
                interactive ? "group cursor-pointer" : ""
              }`}
            >
              <span
                className={`relative z-10 grid size-[2.125rem] shrink-0 place-items-center rounded-full border-2 font-label text-xs transition-colors ${circle} ${
                  interactive ? "group-hover:scale-105" : ""
                }`}
              >
                {done ? <Check className="size-4" strokeWidth={3} /> : phase.number}
              </span>

              <span className="min-w-0 flex-1 pt-1.5">
                <span
                  className={`block text-sm font-medium leading-snug ${title}`}
                >
                  {phase.name}
                </span>
                {done && phase.completedAt ? (
                  <span
                    className={`font-label mt-0.5 block text-[11px] tracking-wide ${
                      light ? "text-coal/45" : "text-muted"
                    }`}
                  >
                    Completed {dateLabel(phase.completedAt)}
                  </span>
                ) : active ? (
                  <span
                    className={`font-label mt-0.5 block text-[11px] uppercase tracking-[0.14em] ${
                      light ? "text-coal/60" : "text-teal"
                    }`}
                  >
                    In progress
                  </span>
                ) : null}
              </span>
            </Row>
          </li>
        );
      })}
    </ol>
  );
}
